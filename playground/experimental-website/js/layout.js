(function (root) {
  'use strict';
  var api = root.ExpLab = root.ExpLab || {};
  function clamp(low, value, high) { return Math.max(low, Math.min(value, high)); }
  function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16) / 255; }); }
  function random(seed) { return function () { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
  function hash(text) { var n = 2166136261; for (var i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619); return n >>> 0; }

  api.buildLayout = function (graph, config, size) {
    var w = size.width, h = size.height, wide = w >= 900 && w > h;
    var rect = wide ? { x: w * 0.38, y: h * 0.09, w: w * 0.59, h: h * 0.79 } : { x: w * 0.04, y: h * 0.35, w: w * 0.92, h: h * 0.51 };
    var cx = rect.x + rect.w / 2, cy = rect.y + rect.h / 2;
    var p = clamp(11, 0.033 * Math.min(rect.w, rect.h), 30);
    var people = graph.nodes.filter(function (node) { return node.kind === 'person'; });
    var scale = config.coreScale || {}, coreMap = scale.map || 1, coreGrid = scale.grid || 1, coreRow = scale.discovery || 1;
    function nodeR(node) { return p * (node.core ? coreMap : 1); }
    var inner = graph.nodes.filter(function (node) { return node.kind !== 'collaborator' && node.kind !== 'paper'; });
    var collabs = graph.nodes.filter(function (node) { return node.kind === 'collaborator'; });
    var base = {}, angles = {}, rng = random(27041);
    config.ring.filter(function (id) { return graph.themes.some(function (t) { return t.id === id; }); }).forEach(function (id, i, ring) {
      var a = -Math.PI / 2 + i * Math.PI * 2 / ring.length;
      angles[id] = a;
      base[id] = { x: cx + Math.cos(a) * rect.w * 0.33, y: cy + Math.sin(a) * rect.h * 0.33, r: 2.1 * p };
    });
    inner.filter(function (n) { return n.kind !== 'theme'; }).forEach(function (node) {
      var themes = node.themes.filter(function (id) { return base[id]; });
      var x = cx + (rng() - 0.5) * p * 3, y = cy + (rng() - 0.5) * p * 3;
      if (themes.length === 1) {
        var peers = inner.filter(function (n) { return n.kind === node.kind && n.themes.length === 1 && n.themes[0] === themes[0]; });
        var fan = (peers.indexOf(node) - (peers.length - 1) / 2) * 0.65;
        var angle = angles[themes[0]] + fan;
        var distance = p * (node.kind === 'alumni' ? 6 : 3.7) + nodeR(node) - p;
        x = base[themes[0]].x + Math.cos(angle) * distance;
        y = base[themes[0]].y + Math.sin(angle) * distance;
        // Break collinear boundary pinning without changing the theme anchor.
        x += (rng() - 0.5) * p * 0.8;
        y += (rng() - 0.5) * p * 0.8;
      } else if (themes.length) {
        x = themes.reduce(function (s, id) { return s + base[id].x; }, 0) / themes.length + (rng() - 0.5) * p;
        y = themes.reduce(function (s, id) { return s + base[id].y; }, 0) / themes.length + (rng() - 0.5) * p;
      }
      base[node.id] = { x: x, y: y, r: nodeR(node) };
    });
    function relax(positions, bounds, iterations) {
      for (var iteration = 0; iteration < iterations; iteration++) {
        inner.forEach(function (a, i) {
          inner.slice(i + 1).forEach(function (b) {
            var pa = positions[a.id], pb = positions[b.id], dx = pb.x - pa.x, dy = pb.y - pa.y;
            var distance = Math.sqrt(dx * dx + dy * dy), min = pa.r + pb.r + p * 0.5;
            if (distance >= min || (a.kind === 'theme' && b.kind === 'theme')) return;
            if (distance < 0.001) { dx = 0.01; dy = 0.01; distance = Math.sqrt(0.0002); }
            var move = (min - distance) * 0.52;
            var aw = a.kind === 'theme' ? 0 : (b.kind === 'theme' ? 1 : 0.5), bw = 1 - aw;
            pa.x -= dx / distance * move * aw; pa.y -= dy / distance * move * aw;
            pb.x += dx / distance * move * bw; pb.y += dy / distance * move * bw;
          });
          var pos = positions[a.id];
          pos.x = clamp(bounds.x + pos.r, pos.x, bounds.x + bounds.w - pos.r);
          pos.y = clamp(bounds.y + pos.r, pos.y, bounds.y + bounds.h - pos.r);
        });
      }
    }
    relax(base, rect, 300);
    var expanded = {};
    inner.forEach(function (node) { var pos = base[node.id]; expanded[node.id] = { x: cx + (pos.x - cx) * 0.74, y: cy + (pos.y - cy) * 0.74, r: pos.r }; });
    // Keep the contracted positions legible without shrinking the equal-size discs.
    relax(expanded, { x: cx - rect.w * 0.36, y: cy - rect.h * 0.36, w: rect.w * 0.72, h: rect.h * 0.72 }, 300);
    var outer = collabs.map(function (node) {
      var sx = 0, sy = 0;
      node.themes.forEach(function (id) { sx += Math.cos(angles[id] || 0); sy += Math.sin(angles[id] || 0); });
      var a = Math.atan2(sy, sx);
      return { node: node, angle: a, anchor: a };
    }).sort(function (a, b) { return a.angle - b.angle; });
    var minAngle = Math.max(0.43, (p * 2 + (wide ? 48 : 34)) / (Math.min(rect.w, rect.h) * 0.46));
    for (var iteration = 0; iteration < 200; iteration++) {
      outer.forEach(function (item, index) {
        var next = outer[(index + 1) % outer.length];
        if (!next || next === item) return;
        var delta = next.angle - item.angle + (index === outer.length - 1 ? Math.PI * 2 : 0);
        if (delta < minAngle) { var shift = (minAngle - delta) * 0.5; item.angle -= shift; next.angle += shift; }
      });
    }
    outer.forEach(function (item) { expanded[item.node.id] = { x: cx + Math.cos(item.angle) * rect.w * 0.47, y: cy + Math.sin(item.angle) * rect.h * 0.46, r: p }; });

    var frames = [], steps = [];
    var lastYear = graph.papers.length ? graph.papers[graph.papers.length - 1].year : graph.counts.firstYear;
    var years = {};
    graph.papers.forEach(function (paper) { (years[paper.year] = years[paper.year] || []).push(paper); });
    var maxStack = Math.max.apply(null, Object.keys(years).map(function (year) { return years[year].length; }).concat([1]));
    function yearX(year) { return rect.x + 18 + (year - graph.counts.firstYear) / Math.max(1, lastYear - graph.counts.firstYear) * (rect.w - 36); }
    config.steps.forEach(function (step) {
      var map = ['themes', 'collaborators', 'focus', 'explore'].indexOf(step.kind) !== -1;
      var contracted = ['collaborators', 'focus', 'explore', 'discovery', 'papers'].indexOf(step.kind) !== -1;
      var state = { nodes: {}, links: {} }, source = contracted ? expanded : base;
      var focus = new Set();
      if (step.theme) graph.nodes.forEach(function (node) { if (node.themes.indexOf(step.theme) !== -1) focus.add(node.id); });
      var discovery = step.kind === 'discovery' ? graph.discoveries.find(function (d) { return d.id === step.id; }) : null;
      var row = [], rowPos = {}, rowY = 0;
      if (discovery) {
        // Lab authors are drawn at twice the size of the other circles in the row
        // (radius 2.4 * p against 1.2 * p), shrinking only when the row would not fit.
        var nP = discovery.people.length, nC = discovery.collaborators.length;
        var rT = 1.5 * p, rC = 1.2 * p, rA = rC * coreRow;
        var isCoreId = {}; graph.nodes.forEach(function (n) { if (n.core) isCoreId[n.id] = true; });
        var nCore = discovery.people.filter(function (id) { return isCoreId[id]; }).length, nOther = nP - nCore;
        var gapN = wide ? 22 : 8, groupGap = nC ? (wide ? 30 : 10) : 0;
        var avail = wide ? rect.w - 24 : w - 16;
        var fixed = 2 * rT + (nC + nOther) * 2 * rC + (nP + nC) * gapN + groupGap;
        if (nCore) rA = Math.max(rC, Math.min(rA, (avail - fixed) / (2 * nCore)));
        var total = fixed + nCore * 2 * rA, fit = Math.min(1, avail / total);
        rT *= fit; rC *= fit; rA *= fit; gapN *= fit; groupGap *= fit; total *= fit;
        // On a phone a crowded row alternates its name labels between two lines so they do not collide.
        var stagger = !wide && nP + nC > 3;
        if (!nCore) rA = rC;
        var headH = wide ? 26 : 22, labelH = wide ? 40 : stagger ? 32 : 18, rowBlock = headH + 2 * rA + labelH;
        state.vignetteRect = wide ? { x: rect.x, y: rect.y + 12, w: rect.w, h: Math.min(rect.h * 0.68, rect.h - 12 - rowBlock - 10) } :
          { x: 12, y: h * 0.43, w: w - 24, h: Math.min(h * 0.34, h - 66 - h * 0.43 - rowBlock - 10) };
        var vr = state.vignetteRect;
        row = [step.theme].concat(discovery.people, discovery.collaborators);
        rowY = vr.y + vr.h + 10 + headH + rA;
        var cursor = vr.x + vr.w / 2 - total / 2, firstAuthorLeft = 0, lastAuthorRight = 0, firstCollabLeft = 0, lastCollabRight = 0;
        row.forEach(function (id, ri) {
          var isAuthor = ri >= 1 && ri <= nP, isCollab = ri > nP, rr = ri === 0 ? rT : isAuthor && isCoreId[id] ? rA : rC;
          if (ri > 0) cursor += gapN;
          if (isCollab && ri === nP + 1) cursor += groupGap;
          rowPos[id] = { x: cursor + rr, r: rr, lower: stagger && ri % 2 === 0,
            labelWidth: stagger ? 2 * (2 * rr + gapN) - 8 : Math.max(wide ? 84 : 40, 2 * rr + gapN - 4) };
          if (isAuthor) { if (ri === 1) firstAuthorLeft = cursor; lastAuthorRight = cursor + 2 * rr; }
          if (isCollab) { if (ri === nP + 1) firstCollabLeft = cursor; lastCollabRight = cursor + 2 * rr; }
          cursor += 2 * rr;
        });
        var authorsWidth = lastAuthorRight - firstAuthorLeft, headingWidth = Math.max(wide ? 130 : 115, authorsWidth);
        state.authorGroups = [{ text: config.labels.fromTheLab, x: firstAuthorLeft + (authorsWidth - headingWidth) / 2,
          y: rowY - (nCore ? rA : rC) - headH, w: headingWidth }];
        if (nC) {
          var collabWidth = lastCollabRight - firstCollabLeft, collabHeading = Math.max(40, collabWidth);
          state.authorGroups.push({ text: config.labels.withCollaborators, x: firstCollabLeft + (collabWidth - collabHeading) / 2,
            y: rowY - rC - headH, w: collabHeading });
        }
      }
      if (step.kind === 'papers') {
        var ticks = [graph.counts.firstYear];
        for (var year = Math.ceil((graph.counts.firstYear + 1) / 5) * 5; year < lastYear; year += 5) ticks.push(year);
        if (lastYear !== ticks[0]) ticks.push(lastYear);
        state.timeline = { baseline: rect.y + rect.h * 0.8, ticks: ticks.map(function (year) { return { year: year, x: yearX(year) }; }),
          x1: yearX(graph.counts.firstYear), x2: yearX(lastYear), recentX: yearX(graph.counts.recentYear) };
      }
      graph.nodes.forEach(function (node) {
        var pos = source[node.id] || { x: cx, y: cy, r: p };
        var r = node.kind === 'theme' ? 2.1 * p : node.kind === 'paper' ? 4 : nodeR(node);
        var alpha = map && node.kind !== 'paper' && (node.kind !== 'collaborator' || contracted) ? 1 : 0;
        var label = map && (node.kind === 'theme' || (node.kind === 'collaborator' && wide));
        if (step.kind === 'focus' && node.kind !== 'paper') { alpha = focus.has(node.id) ? 1 : 0.1; label = wide && focus.has(node.id) || node.id === step.theme; }
        if (step.kind === 'people' && node.kind === 'person') {
          // Two alphabetical groups: core members in larger circles on top, students beneath.
          var coreList = people.filter(function (n) { return n.core; }), restList = people.filter(function (n) { return !n.core; });
          var list = node.core ? coreList : restList, labelRoom = wide ? 45 : 32;
          var colsCore = Math.max(1, wide ? Math.min(7, coreList.length) : 4), colsRest = 5;
          var rowsCore = Math.ceil(coreList.length / colsCore), rowsRest = Math.ceil(restList.length / colsRest);
          var unit = rect.h / (rowsCore * coreGrid + rowsRest || 1);
          var columns = node.core ? colsCore : colsRest, k = list.indexOf(node);
          var rowIndex = Math.floor(k / columns), membersInRow = Math.min(columns, list.length - rowIndex * columns);
          var cellW = rect.w / columns, cellH = node.core ? unit * coreGrid : unit;
          var restR = Math.min(1.45 * p, rect.w / colsRest * 0.28, (unit - labelRoom) / 2);
          r = node.core ? Math.min(restR * coreGrid, cellW * 0.4, (cellH - labelRoom) / 2) : restR;
          var rowTop = rect.y + (node.core ? rowIndex * cellH : rowsCore * unit * coreGrid + rowIndex * unit);
          pos = { x: cx + (k % columns - (membersInRow - 1) / 2) * cellW, y: rowTop + (cellH - labelRoom) / 2 + 4 };
          alpha = 1; label = true;
        }
        if (node.id === step.theme && !discovery) r *= 1.2;
        var labelWidth, labelText, labelLower = false;
        if (step.kind === 'papers') {
          if (node.kind === 'paper') {
            r = Math.min(wide ? 6 : 4, (rect.h * 0.44) / (maxStack * 2.6));
            pos = { x: yearX(node.year), y: state.timeline.baseline - r - years[node.year].findIndex(function (paper) { return paper.id === node.id; }) * r * 2.6 };
            alpha = 1; label = false;
          } else if (node.kind === 'theme') {
            var ti = graph.themes.findIndex(function (theme) { return theme.id === node.id; });
            pos = { x: rect.x + (ti + 0.5) * rect.w / graph.themes.length, y: rect.y + p + 2 };
            r = p; alpha = 1; label = true; labelWidth = rect.w / graph.themes.length - 8;
          }
        }
        if (discovery) {
          alpha = 0; label = false;
          var ri = row.indexOf(node.id);
          if (ri !== -1) {
            pos = { x: rowPos[node.id].x, y: rowY };
            r = rowPos[node.id].r;
            alpha = 1; label = node.kind !== 'theme'; labelWidth = rowPos[node.id].labelWidth; labelLower = rowPos[node.id].lower;
            labelText = wide ? node.shortName : node.familyName;
          }
        }
        state.nodes[node.id] = { x: pos.x, y: pos.y, r: r, alpha: alpha, label: label,
          labelWidth: labelWidth, labelText: labelText, labelLower: labelLower,
          color: rgb(node.glow || (node.kind === 'collaborator' ? config.colors.collaborator : config.colors.person)), kind: node.kind };
      });
      graph.links.forEach(function (link) {
        var a = state.nodes[link.a], b = state.nodes[link.b], dx = b.x - a.x, dy = b.y - a.y;
        var bend = (hash(link.id) % 2 ? 1 : -1) * 0.12;
        var alpha = map && (contracted || link.kind.indexOf('collab-') !== 0) ? 0.55 : 0;
        if (link.kind === 'theme-theme' && map) alpha = link.strength === 'strong' ? 0.25 : 0.12;
        if (step.kind === 'focus') alpha = focus.has(link.a) && focus.has(link.b) ? 1 : 0.04;
        if (link.kind === 'person-person') alpha = 0;
        state.links[link.id] = { x1: a.x, y1: a.y, cx: (a.x + b.x) / 2 - dy * bend,
          cy: (a.y + b.y) / 2 + dx * bend, x2: b.x, y2: b.y, alpha: alpha,
          color: rgb(link.theme ? config.glow[link.theme] : link.kind === 'theme-theme' ? config.colors.dim : config.colors.collaborator) };
      });
      steps.push(state);
      var field = step.kind === 'question' ? {
        kind: 'interface', alpha: 1, y: h * (wide ? 0.58 : 0.7), amp: h * 0.06,
        upper: rgb(config.colors.maternal), lower: rgb(config.colors.fetal)
      } : { kind: 'dust', alpha: discovery ? 0.22 : 0.45 };
      if (step.kind === 'question') field.quiet = [wide ?
        { x: w * 0.02, y: h * 0.17, w: w * 0.63, h: h * 0.66 } :
        { x: w * 0.025, y: h * 0.15, w: w * 0.95, h: h * 0.57 }];
      if (discovery) field.quiet = [state.vignetteRect];
      frames.push({ bg: rgb(config.colors.ink), field: field,
        nodes: Object.keys(state.nodes).map(function (id) { return Object.assign({ id: id }, state.nodes[id]); }),
        links: Object.keys(state.links).map(function (id) { return Object.assign({ id: id }, state.links[id]); }) });
    });
    return { frames: frames, steps: steps, rects: { graph: rect, wide: wide, radius: p } };
  };
})(window);
