(function (root) {
  'use strict';
  var api = root.ExpLab = root.ExpLab || {};
  api.ready = false;
  document.addEventListener('DOMContentLoaded', function () {
    var config = root.EXPLAB_CONFIG, graph = api.buildGraph(LAB_DATA, config), labels = config.labels;
    var stage = document.querySelector('.xl-stage'), copy = stage.querySelector('.xl-copy');
    var nodeLayer = stage.querySelector('.xl-nodes'), linkLayer = stage.querySelector('.xl-links'), ui = stage.querySelector('.xl-ui');
    var particleCanvas = stage.querySelector('.xl-particles'), vignette = stage.querySelector('.xl-vignette'), ctx = vignette.getContext('2d');
    var motion = root.matchMedia('(prefers-reduced-motion: reduce)'), reduced = motion.matches;
    var nodes = {}, paths = {}, labelPaths = {}, blocks = [], segments = [], layout, particles = null, width = 0, height = 0;
    var last = config.steps.length - 1, position = 0, holdStep = 0, holdElapsed = 0, transition = null;
    var debugPosition = null, debugTime = null, wanted = !reduced, inView = true, locked = document.documentElement.classList.contains('pg-locked');
    var activeStep = -1, selected = null, neighbours = null, lastTime = 0, raf = 0, resizeTimer = 0;
    var openingStart = null, sceneStart = 0, vignetteKey = '', stillDrawn = false, failedVignettes = new Set();
    var outgoing = null, crossfadeStart = 0;
    var byId = new Map(graph.nodes.map(function (n) { return [n.id, n]; }));
    var themes = new Map(graph.themes.map(function (t) { return [t.id, t]; }));
    function el(tag, className, text, parent) {
      var item = document.createElement(tag);
      if (className) item.className = className;
      if (text !== undefined && text !== null) item.textContent = text;
      if (parent) parent.appendChild(item);
      return item;
    }
    function svg(tag, parent) { var item = document.createElementNS('http://www.w3.org/2000/svg', tag); if (parent) parent.appendChild(item); return item; }
    function clamp(a, x, b) { return Math.max(a, Math.min(x, b)); }
    function smooth(a, b, x) { var t = clamp(0, (x - a) / (b - a), 1); return t * t * (3 - 2 * t); }
    function mix(a, b, t) { return a + (b - a) * t; }
    function color(rgb) { return 'rgb(' + rgb.map(function (c) { return Math.round(c * 255); }).join(',') + ')'; }
    function wording(text) { return (text || '').replace(/\{(\w+)\}/g, function (match, key) { return graph.counts[key] === undefined ? match : graph.counts[key]; }); }
    function safeHref(value) {
      if (typeof value !== 'string' || /[\u0000-\u0020\\]/.test(value)) return '';
      try { var url = new URL(value, location.href); return /^https?:$/.test(url.protocol) ? url.href : ''; } catch (e) { return ''; }
    }
    function link(parent, text, href, external) {
      var a = el('a', '', text, parent), safe = safeHref(href); if (safe) a.href = safe;
      if (external) { a.target = '_blank'; a.rel = 'noopener'; }
      return a;
    }
    function membersFor(theme, kind) { return graph.nodes.filter(function (node) { return node.kind === kind && node.themes.indexOf(theme) !== -1; }); }
    function listLine(dl, title, values) {
      if (!values.length) return;
      var row = el('div', '', null, dl); el('dt', '', title, row); el('dd', '', values.join(', '), row);
    }
    function citations(parent, discovery) {
      discovery.papers.forEach(function (paper) {
        var p = el('p', 'xl-citation', graph.citation(paper) + ' · ', parent);
        link(p, labels.pubmed, paper.url, true);
        if (discovery.notes[paper.pmid]) el('span', 'xl-paper-note', discovery.notes[paper.pmid], p);
      });
    }
    function paperList(parent, records, limit) {
      if (!records.length) return;
      var section = el('div', 'xl-key-papers', null, parent);
      el('h4', '', labels.keyPapers, section);
      var list = el('ul', '', null, section);
      records.slice(0, limit || records.length).forEach(function (p) { link(el('li', '', null, list), graph.citation(p), p.url, true).title = p.title; });
    }
    function stepName(step) { return step.nav || step.title || themes.get(step.theme).title; }
    document.querySelector('.xl-back').textContent = labels.back;
    document.querySelector('.xl-top h1').textContent = config.title;
    document.querySelector('.xl-skip').textContent = labels.textVersion;
    var question = config.steps.find(function (s) { return s.kind === 'question'; });
    var population = el('div', 'xl-question-labels', null, copy);
    el('span', 'xl-population upper', question.labels.upper, population);
    el('span', 'xl-population lower', question.labels.lower, population);
    config.steps.forEach(function (step) {
      var block = el('section', 'xl-copy-block', null, copy);
      block.dataset.kind = step.kind; block.setAttribute('aria-hidden', 'true'); block.inert = true;
      if (step.kind === 'focus' || step.kind === 'discovery') {
        var theme = themes.get(step.theme);
        block.style.setProperty('--theme-color', theme.glow);
        block.tabIndex = 0; block.setAttribute('aria-label', step.title || theme.title);
        if (step.kind === 'focus') {
          el('h2', '', theme.title, block); el('p', 'xl-subtitle', theme.subtitle, block);
          el('p', 'xl-summary', theme.firstSentence, block);
          var dl = el('dl', 'xl-focus-list', null, block);
          listLine(dl, labels.people, membersFor(theme.id, 'person').concat(membersFor(theme.id, 'alumni')).map(function (n) { return n.shortName; }));
          listLine(dl, labels.collaborators, membersFor(theme.id, 'collaborator').map(function (n) { return n.displayName; }));
          listLine(dl, labels.funding, theme.funding);
          paperList(block, theme.keyPaperRecords, 4);
        } else {
          var discovery = graph.discoveries.find(function (d) { return d.id === step.id; });
          el('p', 'xl-theme-line', theme.title, block); el('h2', '', step.title, block);
          el('p', 'xl-finding xl-landscape', step.finding, block); el('p', 'xl-finding xl-portrait', step.short, block);
          citations(block, discovery);
          if (step.link) link(el('p', 'xl-discovery-link', null, block), step.link.label, step.link.href);
        }
      } else {
        el('h2', '', step.headlineFrom === 'lab.tagline' ? LAB_DATA.lab.tagline : wording(step.headline), block);
        el('p', '', wording(step.body), block);
        if (step.links) { var exits = el('nav', 'xl-exits', null, block); step.links.forEach(function (item) { link(exits, item.label, item.href); }); }
      }
      blocks.push(block);
    });
    graph.nodes.forEach(function (node) {
      var button = node.kind === 'paper' ? link(nodeLayer, '', node.url, true) : el('button', 'xl-node', null, nodeLayer);
      button.className = 'xl-node'; if (node.kind !== 'paper') button.type = 'button';
      button.dataset.kind = node.kind; button.dataset.node = node.id;
      var description = node.kind === 'paper' ? graph.citation(node) + ' · ' + node.title : node.name + (node.role ? ', ' + node.role : '');
      button.setAttribute('aria-label', description); button.title = description;
      button.style.setProperty('--node-color', node.glow || config.colors.person);
      var disc = el('span', 'xl-disc', null, button);
      if (node.photo) {
        var img = el('img', '', null, disc); img.alt = ''; img.decoding = 'async';
        img.src = safeHref(/^[a-z]+:/i.test(node.photo) ? node.photo : '../../' + node.photo);
        img.addEventListener('error', function () { disc.textContent = node.initials; });
        // Decode while hidden so a newly revealed scene has no empty portraits.
        if (img.decode) img.decode().catch(function () { /* The image error handler supplies initials. */ });
      } else disc.textContent = node.initials || '';
      var name = el('span', 'xl-node-label', node.shortName, button); name.setAttribute('aria-hidden', 'true');
      if (node.kind !== 'paper') {
        button.addEventListener('pointerenter', function (event) { if (event.pointerType !== 'touch' && layout.rects.wide && config.steps[activeStep].kind === 'explore') selectNode(node.id); });
        button.addEventListener('focus', function () { if (config.steps[activeStep].kind === 'explore') selectNode(node.id); });
        button.addEventListener('click', function (event) { event.stopPropagation(); if (config.steps[activeStep].kind === 'explore') selectNode(node.id); });
      }
      nodes[node.id] = { button: button, label: name };
      var leader = svg('path', linkLayer); leader.setAttribute('stroke', node.glow || config.colors.dim); labelPaths[node.id] = leader;
    });
    graph.links.forEach(function (item) { paths[item.id] = svg('path', linkLayer); });
    var annotations = el('div', 'xl-annotations', null, ui);
    var player = el('div', 'xl-player', null, ui);
    var progress = el('nav', 'xl-progress', null, player); progress.setAttribute('aria-label', config.title);
    config.steps.forEach(function (step, i) {
      var button = el('button', step.kind === 'focus' ? 'xl-segment xl-chapter' : 'xl-segment', null, progress);
      button.type = 'button'; button.setAttribute('aria-label', stepName(step)); button.title = stepName(step);
      button.style.setProperty('--segment-color', step.theme ? config.glow[step.theme] : config.colors.text);
      el('span', '', null, button); button.addEventListener('click', function () { api.goTo(i); }); segments.push(button);
    });
    var controls = el('nav', 'xl-controls', null, player);
    function control(className, symbol, label, parent) {
      var b = el('button', className, symbol, parent); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); return b;
    }
    var previous = control('xl-previous', '←', labels.previous, controls);
    var playButton = control('xl-play', '', labels.pause, controls);
    var next = control('xl-next', '→', labels.next, controls);
    var currentName = el('span', 'xl-scene-name', '', controls);
    var skip = control('xl-skip-film', '×', labels.skip, ui);
    function targetStep() { return transition ? transition.to : Math.round(position); }
    previous.addEventListener('click', function () { api.goTo(targetStep() - 1); });
    next.addEventListener('click', function () { api.goTo(targetStep() + 1); });
    playButton.addEventListener('click', function () { if (position === last || !wanted) api.play(); else api.pause(); });
    skip.addEventListener('click', function () { api.pause(); api.goTo(last); });
    var legend = el('div', 'xl-legend', null, player), paperLegend;
    [['person', labels.legendPerson], ['alumni', labels.legendAlumni], ['collaborator', labels.legendCollaborator], ['theme', labels.legendTheme], ['paper', labels.legendPaper]].forEach(function (item) {
      var entry = el('span', '', null, legend); entry.title = item[1]; entry.setAttribute('aria-label', item[1]);
      el('i', item[0], null, entry); entry.appendChild(document.createTextNode(item[1])); if (item[0] === 'paper') paperLegend = entry;
    });
    var card = el('aside', 'xl-selection', null, ui); card.hidden = true; card.setAttribute('aria-live', 'polite');
    var clear = control('xl-clear', '×', labels.clear, card);
    var cardName = el('h3', '', null, card), cardRole = el('p', '', null, card), cardDetail = el('p', '', null, card);
    var cardNear = el('p', 'xl-near', null, card), cardPapers = el('div', '', null, card), cardLink = link(card, '', '../../people.html');
    clear.addEventListener('click', function (event) { event.stopPropagation(); selectNode(null); });
    function selectNode(id) {
      if (selected === id) return;
      selected = id; stage.dataset.selected = String(Boolean(id));
      if (!id) { neighbours = null; card.hidden = true; syncSelectionParticles(); return; }
      var node = byId.get(id); neighbours = new Set([id]);
      graph.links.forEach(function (edge) { if (edge.a === id) neighbours.add(edge.b); if (edge.b === id) neighbours.add(edge.a); });
      cardName.textContent = node.name; cardRole.textContent = node.role; cardDetail.textContent = node.detail;
      cardRole.hidden = !node.role; cardDetail.hidden = !node.detail || node.detail === node.role;
      var near = graph.nodes.filter(function (n) { return n.id !== id && neighbours.has(n.id); }).map(function (n) { return n.displayName; });
      cardNear.textContent = near.length ? labels.connected + ': ' + near.join(', ') : ''; cardNear.hidden = !near.length;
      cardPapers.textContent = ''; if (node.kind === 'theme') paperList(cardPapers, themes.get(node.id).keyPaperRecords, 5);
      cardLink.textContent = node.kind === 'theme' ? labels.researchPage : labels.peoplePage;
      cardLink.href = safeHref(node.href); card.hidden = false; syncSelectionParticles();
    }
    function syncSelectionParticles() {
      if (!layout || !particles || !particles.supported) return;
      var frames = layout.frames;
      if (selected) {
        frames = frames.slice();
        frames[last] = Object.assign({}, frames[last], {
          nodes: frames[last].nodes.map(function (n) { return Object.assign({}, n, { alpha: n.kind === 'paper' ? 0 : neighbours.has(n.id) ? 1 : 0.12 }); }),
          links: frames[last].links.map(function (line) {
            var edge = graph.links.find(function (e) { return e.id === line.id; }), connected = edge.a === selected || edge.b === selected;
            return Object.assign({}, line, { alpha: edge.kind === 'person-person' ? (connected ? 0.8 : 0) : connected ? 0.9 : 0.05 });
          })
        });
      }
      try { particles.setFrames(frames, width, height, Math.min(root.devicePixelRatio || 1, 2)); } catch (e) { particles = null; }
    }
    stage.addEventListener('click', function (event) { if (!event.target.closest('button, a, .xl-selection, .xl-copy-block')) selectNode(null); });

    var textVersion = document.querySelector('#text-version');
    el('h2', '', labels.textVersion, textVersion); el('p', '', labels.textVersionIntro, textVersion);
    function textList(parent, heading, values) {
      if (!values.length) return;
      el('h4', '', heading, parent); var ul = el('ul', '', null, parent); values.forEach(function (value) { el('li', '', value, ul); });
    }
    graph.themes.forEach(function (theme) {
      var section = el('section', '', null, textVersion), title = el('h3', '', theme.title, section); title.style.color = theme.glow;
      el('p', '', theme.subtitle, section); el('p', '', theme.firstSentence, section);
      textList(section, labels.people, membersFor(theme.id, 'person').map(function (n) { return n.name + (n.role ? ', ' + n.role : ''); }));
      textList(section, labels.alumni, membersFor(theme.id, 'alumni').map(function (n) { return n.name + (n.role ? ', ' + n.role : ''); }));
      textList(section, labels.collaborators, membersFor(theme.id, 'collaborator').map(function (n) { return n.name + ', ' + n.role; }));
      textList(section, labels.funding, theme.funding); el('h4', '', labels.findings, section);
      graph.discoveries.filter(function (d) { return d.theme === theme.id; }).forEach(function (d) {
        var article = el('article', 'xl-text-finding', null, section);
        el('h5', '', d.title, article); el('p', '', d.finding, article); citations(article, d);
        textList(article, labels.fromTheLab, d.people.map(function (id) { return byId.get(id).name; }));
        textList(article, labels.withCollaborators, d.collaborators.map(function (id) { return byId.get(id).name; }));
        if (d.link) link(article, d.link.label, d.link.href);
      });
      paperList(section, theme.keyPaperRecords);
    });
    el('h3', '', labels.people, textVersion);
    var directory = el('ul', 'xl-directory', null, textVersion);
    graph.nodes.filter(function (n) { return n.kind === 'person'; }).forEach(function (node) {
      var li = el('li', '', null, directory); el('strong', '', node.name, li); el('p', '', node.role, li);
      if (node.themes.length) el('p', '', labels.themes + ': ' + node.themes.map(function (id) { return themes.get(id).title; }).join('; '), li);
      var partners = graph.links.filter(function (edge) { return edge.kind === 'person-person' && (edge.a === node.id || edge.b === node.id); }).map(function (edge) { return byId.get(edge.a === node.id ? edge.b : edge.a).name; });
      if (partners.length) el('p', '', labels.mentoring + ': ' + partners.join(', '), li);
    });
    el('h3', '', labels.allPapers, textVersion);
    var publications = el('ol', 'xl-publications', null, textVersion);
    graph.papers.slice().reverse().forEach(function (paper) {
      var li = el('li', '', null, publications); el('strong', '', paper.title, li);
      el('p', '', paper.authors, li); var p = el('p', '', paper.journal + '. ' + paper.year + ' · ', li); link(p, labels.pubmed, paper.url, true);
    });
    link(textVersion, labels.peoplePage, '../../people.html'); textVersion.appendChild(document.createTextNode(' · ')); link(textVersion, labels.researchPage, '../../research.html');

    // Labels are laid out independently of the particle field and measured in CSS pixels.
    function placeLabels() {
      layout.steps.forEach(function (state, index) {
        var kind = config.steps[index].kind, occupied = [];
        var ordered = graph.nodes.filter(function (n) { return n.kind !== 'paper'; }).sort(function (a, b) {
          return (a.kind === 'theme' ? 0 : a.kind === 'collaborator' ? 1 : 2) - (b.kind === 'theme' ? 0 : b.kind === 'collaborator' ? 1 : 2);
        });
        ordered.forEach(function (node) {
          var n = state.nodes[node.id]; if (!n.label || !n.alpha) return;
          var labelW = n.labelWidth || (node.kind === 'theme' ? (layout.rects.wide ? 148 : 104) : layout.rects.wide ? 118 : 82);
          var text = n.labelText || (kind === 'people' && !layout.rects.wide ? node.familyName : node.shortName);
          var font = layout.rects.wide ? (node.kind === 'theme' || kind === 'people' ? 14 : 12) : kind === 'discovery' ? 11 : 12;
          if (kind === 'papers' && !layout.rects.wide) font = 10;
          var label = nodes[node.id].label;
          label.textContent = text; label.style.width = labelW + 'px'; label.style.fontSize = font + 'px';
          n.labelWidth = labelW; n.labelText = text; n.labelFont = font;
          var labelH = label.offsetHeight;
          if (['people', 'papers', 'discovery'].indexOf(kind) !== -1) { n.labelX = -labelW / 2; n.labelY = n.r + (layout.rects.wide ? 8 : 5) + (n.labelLower ? 13 : 0); return; }
          var candidates = [];
          [7, 22, 40, 64, 88].forEach(function (distance) {
            [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (d) { candidates.push([d[0], d[1], distance]); });
          });
          var best, bestScore = Infinity;
          candidates.forEach(function (direction) {
            var x = n.x - labelW / 2 + direction[0] * (n.r + labelW / 2 + direction[2]);
            var y = n.y - labelH / 2 + direction[1] * (n.r + labelH / 2 + direction[2]);
            x = clamp(layout.rects.wide ? width * 0.38 : 8, x, width - labelW - (layout.rects.wide ? 35 : 8));
            y = clamp(layout.rects.graph.y - 4, y, height - labelH - 85);
            var candidate = { x: x, y: y, w: labelW, h: labelH }, score = Math.hypot(x + labelW / 2 - n.x, y + labelH / 2 - n.y);
            function overlap(b) { return Math.max(0, Math.min(x + labelW, b.x + b.w) - Math.max(x, b.x)) * Math.max(0, Math.min(y + labelH, b.y + b.h) - Math.max(y, b.y)); }
            ordered.forEach(function (other) { var d = state.nodes[other.id]; if (d.alpha > 0.2) score += overlap({ x: d.x - d.r - 4, y: d.y - d.r - 4, w: d.r * 2 + 8, h: d.r * 2 + 8 }) * 1000; });
            occupied.forEach(function (b) { score += overlap(b) * 2000; });
            if (score < bestScore) { best = candidate; bestScore = score; }
          });
          occupied.push(best); n.labelX = best.x - n.x; n.labelY = best.y - n.y;
          n.leaderX = clamp(best.x, n.x, best.x + best.w); n.leaderY = clamp(best.y, n.y, best.y + best.h);
        });
      });
    }
    function drawAnnotations(index) {
      annotations.textContent = '';
      var state = layout.steps[index];
      if (state.timeline) {
        var chart = state.timeline;
        var baseline = el('div', 'xl-timeline-baseline', null, annotations);
        baseline.style.left = chart.x1 + 'px'; baseline.style.top = chart.baseline + 10 + 'px'; baseline.style.width = chart.x2 - chart.x1 + 'px';
        var stagger = chart.ticks.length > 1 && chart.ticks[chart.ticks.length - 1].x - chart.ticks[chart.ticks.length - 2].x < 34;
        chart.ticks.forEach(function (tick, i) {
          var text = el('span', 'xl-year', tick.year, annotations); text.style.left = tick.x + 'px';
          text.style.top = chart.baseline + 19 + (stagger && i === chart.ticks.length - 1 ? 15 : 0) + 'px';
        });
        var bracket = el('div', 'xl-recent', graph.counts.recentPapers + ' ' + (labels.recentBracket || 'since') + ' ' + graph.counts.recentYear, annotations);
        bracket.style.left = chart.recentX + 'px'; bracket.style.top = chart.baseline + (stagger ? 59 : 46) + 'px'; bracket.style.width = chart.x2 - chart.recentX + 'px';
      }
      (state.authorGroups || []).forEach(function (group) {
        var label = el('span', 'xl-author-group', group.text, annotations);
        label.style.left = group.x + 'px'; label.style.top = group.y + 'px'; label.style.width = group.w + 'px';
      });
    }
    function initParticles() {
      if (particles && typeof particles.destroy === 'function') { try { particles.destroy(); } catch (e) { /* Optional renderer. */ } }
      particles = null;
      if (typeof api.createParticles === 'function') {
        try { particles = api.createParticles(particleCanvas, { count: width >= 900 ? 14000 : 4500, reducedMotion: reduced }); } catch (e) { particles = null; }
      }
    }
    function rebuild() {
      width = stage.clientWidth; height = stage.clientHeight;
      layout = api.buildLayout(graph, config, { width: width, height: height });
      linkLayer.setAttribute('viewBox', '0 0 ' + width + ' ' + height); placeLabels();
      if (!particles) initParticles(); syncSelectionParticles();
      if (activeStep >= 0) drawAnnotations(activeStep);
      vignetteKey = ''; stillDrawn = false;
      api.ready = true; draw(performance.now());
    }
    function allowed() { return !locked && !document.hidden && inView; }
    api.position = function () { return position; };
    api.playing = function () { return wanted && allowed() && debugPosition === null && position < last; };
    api.pause = function () { wanted = false; updateControls(); };
    api.play = function () {
      debugPosition = null;
      if (position >= last) api.goTo(0);
      wanted = true; lastTime = performance.now(); updateControls();
    };
    api.debugSetPosition = function (value) {
      wanted = false; transition = null; removeOutgoing();
      debugPosition = value === null ? null : clamp(0, Number(value) || 0, last);
      if (debugPosition !== null) { position = debugPosition; holdStep = Math.round(position); holdElapsed = 0; }
      draw(performance.now());
    };
    api.debugSetTime = function (value) { debugTime = value === null ? null : Math.max(0, Number(value) || 0); stillDrawn = false; draw(performance.now()); };
    function removeOutgoing() { if (outgoing) { outgoing.remove(); outgoing = null; } }
    function snapshot(now) {
      removeOutgoing(); outgoing = el('div', 'xl-motion-previous', null, stage); outgoing.inert = true; outgoing.setAttribute('aria-hidden', 'true');
      [linkLayer, vignette, nodeLayer, copy, annotations].forEach(function (layer) {
        var clone = layer.cloneNode(true); outgoing.appendChild(clone);
        if (layer === vignette && ctx) { var context = clone.getContext('2d'); if (context) context.drawImage(vignette, 0, 0); }
      });
      crossfadeStart = now;
    }
    function finishAt(n) {
      position = n; holdStep = n; holdElapsed = 0; transition = null;
      if (n === last) wanted = false;
    }
    api.goTo = function (n, options) {
      options = options || {}; n = clamp(0, Math.round(Number(n) || 0), last);
      debugPosition = null; holdElapsed = 0; removeOutgoing();
      if (!options.preserveHash) history.replaceState(null, '', '#step-' + n);
      if (options.instant) finishAt(n);
      else if (reduced) { snapshot(performance.now()); finishAt(n); }
      else transition = { from: position, to: n, elapsed: 0, duration: 0.7, manual: true };
      if (n === last) wanted = false;
      lastTime = performance.now(); draw(lastTime);
    };
    function updateControls() {
      var end = position === last && !transition;
      var label = end ? labels.replay : wanted ? labels.pause : labels.play;
      playButton.textContent = end ? '↺' : wanted ? 'Ⅱ' : '▶'; playButton.title = label; playButton.setAttribute('aria-label', label);
      previous.disabled = targetStep() === 0; next.disabled = targetStep() === last;
      stage.dataset.playing = String(api.playing());
    }
    function renderVignette(now, index, fade) {
      var step = config.steps[index], distance = Math.abs(position - index);
      if (step.kind !== 'discovery' || distance >= 0.5 || !ctx) { vignette.style.opacity = '0'; return; }
      var rect = layout.steps[index].vignetteRect, dpr = Math.min(root.devicePixelRatio || 1, 2);
      var drawFunction = api.vignettes && api.vignettes[step.vignette];
      var key = step.id + ':' + rect.w + ':' + rect.h + ':' + dpr;
      if (vignetteKey !== key) {
        vignetteKey = key; stillDrawn = false;
        vignette.width = Math.round(rect.w * dpr); vignette.height = Math.round(rect.h * dpr);
        vignette.style.left = rect.x + 'px'; vignette.style.top = rect.y + 'px'; vignette.style.width = rect.w + 'px'; vignette.style.height = rect.h + 'px';
        vignette.style.borderColor = config.glow[step.theme] + '40';
      }
      vignette.style.opacity = (1 - smooth(0.15, 0.5, distance)) * fade;
      if (typeof drawFunction !== 'function' || failedVignettes.has(step.vignette)) { ctx.clearRect(0, 0, vignette.width, vignette.height); return; }
      if (reduced && stillDrawn) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.w, rect.h); ctx.save();
      try {
        var t = debugTime !== null ? debugTime : reduced ? (Number(drawFunction.still) || 0) : (now - sceneStart) / 1000;
        drawFunction(ctx, rect.w, rect.h, t, { labels: step.labels, theme: config.glow[step.theme],
          colors: Object.assign({}, config.colors, { glow: config.glow }), font: 'Geist, system-ui, sans-serif', reducedMotion: reduced });
        stillDrawn = true;
      } catch (e) { failedVignettes.add(step.vignette); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.w, rect.h); }
      finally { ctx.restore(); }
    }
    function draw(now) {
      if (!layout) return;
      var index = Math.floor(position), end = Math.min(last, index + 1), t = position - index;
      var a = layout.steps[index], b = layout.steps[end], nearest = Math.round(position), step = config.steps[nearest];
      if (activeStep !== nearest) {
        activeStep = nearest; stage.dataset.step = nearest; stage.dataset.kind = step.kind; sceneStart = now; stillDrawn = false;
        if (step.kind !== 'explore') selectNode(null);
        segments.forEach(function (dot, i) { if (i === nearest) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current'); });
        currentName.textContent = stepName(step); currentName.title = stepName(step); drawAnnotations(nearest);
      }
      var fade = 1;
      if (outgoing) { fade = clamp(0, (now - crossfadeStart) / 200, 1); outgoing.style.opacity = 1 - fade; if (fade === 1) removeOutgoing(); }
      if (openingStart === null && allowed()) openingStart = now;
      var opening = reduced || debugPosition !== null || position > 0 || openingStart === null ? (openingStart === null && !reduced && debugPosition === null ? 0 : 1) : smooth(0, 1200, now - openingStart);
      var supported = particles && particles.supported;
      particleCanvas.style.visibility = supported ? 'visible' : 'hidden'; particleCanvas.style.opacity = opening;
      nodeLayer.style.opacity = linkLayer.style.opacity = fade;
      var interactive = step.kind === 'explore' && Math.abs(position - nearest) < 0.05;
      var papersActive = step.kind === 'papers' && Math.abs(position - nearest) < 0.05;
      nodeLayer.inert = !interactive && !papersActive; nodeLayer.setAttribute('aria-hidden', String(!interactive && !papersActive));
      blocks.forEach(function (block, i) {
        var alpha = (1 - smooth(0.2, 0.5, Math.abs(position - i))) * fade * (config.steps[i].kind === 'question' ? opening : 1);
        block.style.opacity = alpha; block.classList.toggle('is-visible', alpha > 0.01);
        block.setAttribute('aria-hidden', String(alpha < 0.5)); block.inert = alpha < 0.5;
      });
      var questionAlpha = step.kind === 'question' ? 1 - smooth(0.2, 0.5, Math.abs(position - nearest)) : 0;
      population.style.opacity = questionAlpha * opening; population.setAttribute('aria-hidden', String(questionAlpha < 0.5));
      legend.hidden = ['question', 'discovery'].indexOf(step.kind) !== -1; paperLegend.hidden = step.kind !== 'papers';
      annotations.style.opacity = (1 - smooth(0.2, 0.5, Math.abs(position - nearest))) * fade;
      segments.forEach(function (segment, i) {
        var fill = i < position ? 1 : i === holdStep && !transition ? clamp(0, holdElapsed / (config.timing[step.kind] || 1), 1) : 0;
        if (position === last) fill = 1;
        segment.style.setProperty('--fill', fill); segment.classList.toggle('is-current', i === nearest);
      });
      graph.nodes.forEach(function (node) {
        var from = a.nodes[node.id], to = b.nodes[node.id], x = mix(from.x, to.x, t), y = mix(from.y, to.y, t);
        var r = mix(from.r, to.r, t), alpha = mix(from.alpha, to.alpha, t), item = nodes[node.id];
        if (selected && !neighbours.has(node.id)) alpha *= 0.12;
        item.button.style.transform = 'translate3d(' + (x - r).toFixed(2) + 'px,' + (y - r).toFixed(2) + 'px,0)';
        item.button.style.width = item.button.style.height = (r * 2).toFixed(2) + 'px'; item.button.style.opacity = alpha;
        var enabled = node.kind === 'paper' ? papersActive : interactive;
        item.button.tabIndex = enabled ? 0 : -1; item.button.style.pointerEvents = enabled ? 'auto' : 'none'; item.button.setAttribute('aria-hidden', String(!enabled));
        if (node.kind !== 'paper') item.button.setAttribute('aria-pressed', String(selected === node.id));
        var state = layout.steps[nearest].nodes[node.id], showLabel = state.label && (!selected || neighbours.has(node.id));
        item.label.textContent = state.labelText || node.shortName;
        item.label.style.opacity = showLabel ? '1' : '0'; item.label.style.width = (state.labelWidth || 100) + 'px'; item.label.style.fontSize = (state.labelFont || 12) + 'px';
        item.label.style.left = r + (state.labelX || 0) + 'px'; item.label.style.top = r + (state.labelY || 0) + 'px';
        var leader = labelPaths[node.id], lx = state.leaderX, ly = state.leaderY;
        var distance = lx === undefined ? 0 : Math.hypot(lx - state.x, ly - state.y);
        if (showLabel && distance > state.r + 18) {
          leader.setAttribute('d', 'M' + (x + (lx - state.x) * r / distance) + ',' + (y + (ly - state.y) * r / distance) + ' L' + (x + lx - state.x) + ',' + (y + ly - state.y));
          leader.setAttribute('stroke-opacity', alpha * 0.4);
        } else leader.setAttribute('stroke-opacity', '0');
      });
      graph.links.forEach(function (edge) {
        var from = a.links[edge.id], to = b.links[edge.id], path = paths[edge.id], alpha = mix(from.alpha, to.alpha, t);
        if (selected) { var connected = edge.a === selected || edge.b === selected; alpha = edge.kind === 'person-person' ? (connected ? 0.8 : 0) : connected ? 0.9 : 0.05; }
        path.setAttribute('d', 'M' + mix(from.x1, to.x1, t) + ',' + mix(from.y1, to.y1, t) + ' Q' + mix(from.cx, to.cx, t) + ',' + mix(from.cy, to.cy, t) + ' ' + mix(from.x2, to.x2, t) + ',' + mix(from.y2, to.y2, t));
        path.setAttribute('stroke', color(from.color)); path.setAttribute('stroke-opacity', alpha * (supported ? 0.65 : 0.9));
      });
      renderVignette(now, nearest, fade);
      if (supported) { try { particles.render(position, reduced ? 0 : now / 1000); } catch (e) { particles = null; } }
      updateControls();
    }
    function advance(dt) {
      if (debugPosition !== null || !allowed()) return;
      if (transition) {
        if (!transition.manual && !wanted) return;
        transition.elapsed += dt;
        var fraction = clamp(0, transition.elapsed / transition.duration, 1);
        position = mix(transition.from, transition.to, smooth(0, 1, fraction));
        if (fraction === 1) finishAt(transition.to);
      } else if (wanted && holdStep < last) {
        holdElapsed += dt;
        if (holdElapsed >= config.timing[config.steps[holdStep].kind]) {
          if (reduced) { snapshot(performance.now()); finishAt(holdStep + 1); }
          else transition = { from: holdStep, to: holdStep + 1, elapsed: 0, duration: config.timing.transition, manual: false };
        }
      }
    }
    function tick(now) {
      raf = 0; if (document.hidden) return;
      var dt = lastTime ? Math.max(0, (now - lastTime) / 1000) : 0; lastTime = now;
      advance(dt); if (allowed() || debugPosition !== null) draw(now);
      raf = requestAnimationFrame(tick);
    }
    document.addEventListener('visibilitychange', function () {
      lastTime = 0;
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) raf = requestAnimationFrame(tick);
    });
    new MutationObserver(function () {
      locked = document.documentElement.classList.contains('pg-locked'); lastTime = 0; updateControls();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    if (root.IntersectionObserver) new IntersectionObserver(function (entries) {
      inView = entries[0].intersectionRatio >= 0.5; lastTime = 0; updateControls();
    }, { threshold: [0, 0.5, 1] }).observe(stage);
    document.addEventListener('keydown', function (event) {
      if (locked || document.querySelector('.pg-warning') || event.altKey || event.ctrlKey || event.metaKey || !inView) return;
      var target = event.target;
      if (target.closest('input, textarea, select, a, [contenteditable="true"], #text-version')) return;
      if (event.key === 'Escape' && selected) { event.preventDefault(); selectNode(null); return; }
      if (target.closest('button')) return;
      var n = targetStep();
      if (['ArrowRight', 'ArrowDown', 'PageDown'].indexOf(event.key) !== -1) api.goTo(n + 1);
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].indexOf(event.key) !== -1) api.goTo(n - 1);
      else if (event.key === ' ' || event.key === 'Spacebar') { if (wanted && position !== last) api.pause(); else api.play(); }
      else if (event.key === 'Home') { api.goTo(0); api.play(); }
      else if (['End', 'x', 'X', 'Escape'].indexOf(event.key) !== -1) { api.pause(); api.goTo(last); }
      else return;
      event.preventDefault();
    });
    function scheduleResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(rebuild, 100); }
    root.addEventListener('resize', scheduleResize); root.addEventListener('orientationchange', scheduleResize);
    var banner = document.querySelector('.pg-banner');
    function measureBanner() {
      var h = banner ? banner.getBoundingClientRect().height : 0;
      if (document.documentElement.style.getPropertyValue('--xl-banner') !== h + 'px') {
        document.documentElement.style.setProperty('--xl-banner', h + 'px'); scheduleResize();
      }
    }
    if (banner && root.ResizeObserver) new ResizeObserver(measureBanner).observe(banner);
    measureBanner(); rebuild();
    function readHash() {
      var match = /^#step-(\d+)$/.exec(location.hash);
      if (match || location.hash === '#end') { api.pause(); api.goTo(match ? Number(match[1]) : last, { instant: true, preserveHash: true }); }
      if (location.hash === '#text-version') textVersion.scrollIntoView();
    }
    readHash(); root.addEventListener('hashchange', readHash);
    motion.addEventListener('change', function (event) { reduced = event.matches; if (reduced) { wanted = false; finishAt(Math.round(position)); } initParticles(); rebuild(); });
    if (document.fonts) document.fonts.ready.then(function () { placeLabels(); stillDrawn = false; draw(performance.now()); });
    raf = requestAnimationFrame(tick);
  });
})(window);
