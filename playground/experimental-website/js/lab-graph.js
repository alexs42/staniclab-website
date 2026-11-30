(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else (root.ExpLab = root.ExpLab || {}).buildGraph = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  function shortName(name) { return (name || '').replace(/^Dr\.\s+/, ''); }
  function family(name) { return shortName(name).split(/\s+/).pop(); }
  function slug(name) { return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function firstSentence(text) {
    var value = text || '';
    var end = /\.(?=\s+[A-ZÀ-ÖØ-Þ]|$)/.exec(value);
    return end ? value.slice(0, end.index + 1) : value;
  }
  function mentions(text, name) {
    var escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Unicode letters preserve accented names; a hyphen remains part of a word.
    return new RegExp('(^|[^\\p{L}\\p{N}_-])' + escaped + '(?=$|[^\\p{L}\\p{N}_-])', 'u').test(text || '');
  }
  function safeUrl(url) {
    if (typeof url !== 'string' || !url || /[\s\\\u0000-\u001f]/.test(url)) return '';
    return /^(https?:\/\/|(?!(?:[a-z][a-z0-9+.-]*:|\/\/)))/i.test(url) ? url : '';
  }
  function initials(name) { var parts = shortName(name).split(/\s+/); return parts[0][0] + parts[parts.length - 1][0]; }
  function citation(paper) {
    var authors = (paper.authors || '').split(/,\s*/).filter(Boolean);
    return (authors[0] || '') + (authors.length > 1 ? ', et al.' : '.') + ' ' +
      (paper.journal || '').replace(/\.$/, '') + '. ' + paper.year;
  }

  return function buildGraph(data, config) {
    var links = [], nodes = [], linkIds = new Set();
    var themes = (data.themes || []).map(function (theme) {
      return Object.assign({}, theme, {
        glow: config.glow[theme.id] || config.colors.text,
        firstSentence: firstSentence(theme.summary),
        funding: (theme.grants || []).map(function (number) {
          var grant = (data.grants || []).find(function (item) { return item.number === number; });
          return number + (grant && grant.institute ? ' · ' + grant.institute : '');
        })
      });
    });
    var themeIds = new Set(themes.map(function (theme) { return theme.id; }));
    function addLink(a, b, kind, theme, strength) {
      var id = kind + ':' + [a, b].sort().join(':');
      if (linkIds.has(id) || a === b) return;
      linkIds.add(id);
      links.push({ id: id, a: a, b: b, kind: kind, theme: theme || '', strength: strength || 'strong' });
    }
    var records = data.pi ? [data.pi] : [];
    ['senior', 'graduate', 'specialist', 'undergraduate'].forEach(function (group) {
      records = records.concat((data.team || {})[group] || []);
    });
    // Core members (config.coreTiers) are drawn larger than students, former members and collaborators.
    var coreNames = new Set();
    (config.coreTiers || []).forEach(function (tier) {
      if (tier === 'pi') { if (data.pi) coreNames.add(data.pi.name); return; }
      ((data.team || {})[tier] || []).forEach(function (record) { coreNames.add(record.name); });
    });
    function person(record, kind) {
      var isPI = record === data.pi;
      var role = kind === 'alumni' ? record.formerRole : (record.role || record.project || record.focus || (isPI ? record.title : ''));
      var now = kind === 'alumni' ? record.currentPosition : record.roleNow;
      if (now) role = (role ? role + ', ' : '') + 'now ' + now;
      var mapping = kind === 'person' ? config.memberThemes : config.alumniThemes;
      var ids = Array.from(new Set((mapping[record.name] || []).filter(function (id) { return themeIds.has(id); })));
      return {
        id: kind + '-' + slug(shortName(record.name)), kind: kind, name: record.name, core: kind === 'person' && coreNames.has(record.name),
        displayName: shortName(record.name), shortName: isPI && record.shortName ? record.shortName : shortName(record.name),
        familyName: isPI ? 'Stanic Kostic' : family(record.name), sortKey: isPI ? 'Stanic' : family(record.name),
        initials: record.initials || initials(record.name), photo: safeUrl(record.photo), role: role || '',
        detail: record.focus || '', themes: ids, href: '../../people.html', bio: record.bio || ''
      };
    }
    function sortPeople(a, b) { return a.sortKey.localeCompare(b.sortKey, 'en') || a.displayName.localeCompare(b.displayName, 'en'); }
    var people = records.map(function (record) { return person(record, 'person'); }).sort(sortPeople);
    var alumni = (data.alumni || []).map(function (record) { return person(record, 'alumni'); }).sort(sortPeople);
    var members = people.concat(alumni);
    nodes = nodes.concat(members);
    members.forEach(function (member) {
      member.themes.forEach(function (id) { addLink(member.id, id, member.kind + '-theme', id); });
      // Targets must be current members and must occur by their full name.
      people.forEach(function (other) {
        if (mentions(member.bio, other.displayName)) addLink(member.id, other.id, 'person-person');
      });
    });
    // Pairs stated in a theme text rather than a biography (config.extraPeerLinks).
    function byName(name) { return members.find(function (member) { return member.name === name; }); }
    (config.extraPeerLinks || []).forEach(function (pair) {
      var a = byName(pair[0]), b = byName(pair[1]);
      if (a && b) addLink(a.id, b.id, 'person-person');
    });
    themes.forEach(function (theme) {
      nodes.push({ id: theme.id, kind: 'theme', name: theme.title, displayName: theme.title,
        shortName: theme.title, initials: '', photo: safeUrl(theme.image), role: theme.subtitle,
        detail: theme.subtitle, themes: [theme.id], href: '../../research.html', glow: theme.glow });
    });
    var collaborators = [];
    (data.collaborators || []).forEach(function (record) {
      var id = 'collaborator-' + slug(shortName(record.name));
      // The text-matching rule, adjusted by the three override lists in config.js.
      var addedThemes = (config.extraCollaboratorThemes || {})[record.name] || [];
      var removedThemes = (config.excludeCollaboratorThemes || {})[record.name] || [];
      var addedPeople = (config.extraCollaboratorPeople || {})[record.name] || [];
      var direct = themes.filter(function (theme) {
        if (removedThemes.indexOf(theme.id) !== -1) return false;
        return addedThemes.indexOf(theme.id) !== -1 || mentions(theme.summary + ' ' + theme.detail, family(record.name));
      });
      var contacts = members.filter(function (member) {
        return addedPeople.indexOf(member.name) !== -1 || mentions(member.bio, family(record.name));
      });
      if (!direct.length && !contacts.length) return;
      direct.forEach(function (theme) { addLink(id, theme.id, 'collab-theme', theme.id); });
      contacts.forEach(function (member) { addLink(id, member.id, 'collab-person'); });
      var inferred = Array.from(new Set([].concat.apply([], contacts.map(function (member) { return member.themes; }))));
      collaborators.push({ id: id, kind: 'collaborator', name: record.name, displayName: shortName(record.name),
        shortName: shortName(record.name), familyName: family(record.name), initials: initials(record.name), photo: '',
        role: record.affiliation || '', detail: firstSentence(record.area), href: '../../people.html',
        themes: direct.length ? direct.map(function (theme) { return theme.id; }) : inferred,
        directThemes: direct.map(function (theme) { return theme.id; }) });
    });
    collaborators.sort(function (a, b) { return a.familyName.localeCompare(b.familyName, 'en'); });
    nodes = nodes.concat(collaborators);
    (data.themeConnections || []).forEach(function (link) {
      if (themeIds.has(link.from) && themeIds.has(link.to)) addLink(link.from, link.to, 'theme-theme', '', link.strength);
    });
    var papers = (data.publications || []).map(function (paper) {
      var pmid = String(paper.pmid);
      return { id: 'paper-' + pmid, pmid: pmid, year: Number(paper.year), title: paper.title,
        authors: paper.authors, journal: paper.journal, theme: paper.theme, doi: paper.doi || '',
        url: 'https://pubmed.ncbi.nlm.nih.gov/' + pmid + '/' };
    }).sort(function (a, b) { return a.year - b.year || a.pmid.localeCompare(b.pmid, 'en', { numeric: true }); });
    function resolvePapers(ids) { return (ids || []).map(function (id) { return papers.find(function (p) { return p.pmid === String(id); }); }).filter(Boolean); }
    themes.forEach(function (theme) { theme.keyPaperRecords = resolvePapers(theme.keyPapers); });
    var discoveries = config.steps.filter(function (step) { return step.kind === 'discovery'; }).map(function (step) {
      var notes = {};
      (step.pmids || []).forEach(function (pmid) {
        var theme = themes.find(function (t) { return t.keyPaperNotes && t.keyPaperNotes[pmid]; });
        if (theme) notes[pmid] = theme.keyPaperNotes[pmid];
      });
      function resolveNames(names, records) {
        return (names || []).map(function (name) { return records.find(function (n) { return n.name === name; }); }).filter(Boolean).map(function (n) { return n.id; });
      }
      return Object.assign({}, step, { people: resolveNames(step.people, members),
        collaborators: resolveNames(step.collaborators, collaborators), papers: resolvePapers(step.pmids), notes: notes });
    });
    papers.forEach(function (paper) {
      nodes.push(Object.assign({}, paper, { kind: 'paper', name: paper.title, displayName: paper.title,
        shortName: '', themes: [paper.theme], glow: config.glow[paper.theme] || config.colors.dim }));
    });
    return { nodes: nodes, links: links, themes: themes, papers: papers, discoveries: discoveries, citation: citation,
      counts: { people: people.length, multi: people.filter(function (p) { return p.themes.length >= 2; }).length,
        alumni: alumni.length, collaborators: collaborators.length, papers: papers.length,
        firstYear: papers.length ? papers[0].year : 0, recentPapers: papers.filter(function (p) { return p.year >= config.recentSince; }).length,
        recentYear: config.recentSince } };
  };
});
