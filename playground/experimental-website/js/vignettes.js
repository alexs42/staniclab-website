/*
 * Experimental Stanic Lab Website: animated scientific schematics (vignettes).
 *
 * Eleven Canvas 2D schematic animations, one for each discovery step in
 * EXPLAB_CONFIG.steps. Classic script, vanilla ES2019, deterministic, zero
 * external dependencies, zero invented words (draws only strings from
 * env.labels).
 */
(function (root) {
  'use strict';

  var api = root.ExpLab = root.ExpLab || {};

  var PERIOD = 14;
  var STILL = 10;
  var TAU = Math.PI * 2;

  function clamp(a, x, b) {
    return x < a ? a : (x > b ? b : x);
  }

  function mix(a, b, t) {
    return a + (b - a) * t;
  }

  function smooth(a, b, x) {
    if (b <= a) return x >= b ? 1 : 0;
    var t = clamp(0, (x - a) / (b - a), 1);
    return t * t * (3 - 2 * t);
  }

  function makeRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var rgbCache = {};
  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return [243, 238, 230];
    if (rgbCache[hex]) return rgbCache[hex];
    var h = hex.replace('#', '').trim();
    if (h.length === 3) {
      h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    }
    var n = parseInt(h, 16);
    if (isNaN(n)) return [243, 238, 230];
    var out = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache[hex] = out;
    return out;
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    var a = clamp(0, alpha, 1);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')';
  }

  function toHex2(n) {
    var s = clamp(0, Math.round(n), 255).toString(16);
    return s.length < 2 ? '0' + s : s;
  }

  function mixHex(hexA, hexB, t) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var u = clamp(0, t, 1);
    var r = a[0] + (b[0] - a[0]) * u;
    var g = a[1] + (b[1] - a[1]) * u;
    var bl = a[2] + (b[2] - a[2]) * u;
    return '#' + toHex2(r) + toHex2(g) + toHex2(bl);
  }

  function mixRgba(hexA, hexB, t, alpha) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var u = clamp(0, t, 1);
    var r = Math.round(a[0] + (b[0] - a[0]) * u);
    var g = Math.round(a[1] + (b[1] - a[1]) * u);
    var bl = Math.round(a[2] + (b[2] - a[2]) * u);
    return 'rgba(' + r + ',' + g + ',' + bl + ',' + clamp(0, alpha, 1).toFixed(3) + ')';
  }

  function resolvePalette(env) {
    var colors = (env && env.colors) || {};
    var glow = colors.glow || {};
    return {
      ink: colors.ink || '#0A0714',
      surface: colors.surface || '#15102A',
      text: colors.text || '#F3EEE6',
      dim: colors.dim || '#A79FB8',
      maternal: colors.maternal || '#FF8FA3',
      fetal: colors.fetal || '#7CC6FF',
      theme: (env && env.theme) || glow.mfi || '#5BE49B',
      mfi: glow.mfi || '#5BE49B',
      pcos: glow.pcos || '#FFB547',
      pe: glow.pe || '#FF6B6B',
      tissue: glow.tissue || '#4CC9F0',
      platforms: glow.platforms || '#B69CFF',
      font: (env && env.font) || 'Geist, system-ui, sans-serif'
    };
  }

  /*
   * Luminous fluorescence-microscopy cell primitive:
   * soft outer cytoplasm halo, crisp membrane stroke, brighter nucleus.
   */
  function drawCell(ctx, x, y, r, colorHex, alpha, opts) {
    if (alpha <= 0.01 || r <= 0.3) return;
    var nucColor = (opts && opts.nucleusColor) || colorHex;
    var nucAlpha = (opts && opts.nucleusAlpha !== undefined) ? opts.nucleusAlpha : 0.92;
    var bodyAlpha = (opts && opts.bodyAlpha !== undefined) ? opts.bodyAlpha : 0.28;
    var haloAlpha = (opts && opts.haloAlpha !== undefined) ? opts.haloAlpha : 0.12;
    var rimAlpha = (opts && opts.rimAlpha !== undefined) ? opts.rimAlpha : 0.72;
    var nucOffset = (opts && opts.nucOffset) || 0.16;
    var nucAngle = (opts && opts.nucAngle) || 0.6;

    if (r >= 4 && haloAlpha > 0) {
      ctx.beginPath();
      ctx.arc(x, y, r * 1.38, 0, TAU);
      ctx.fillStyle = rgba(colorHex, alpha * haloAlpha);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = rgba(colorHex, alpha * bodyAlpha);
    ctx.fill();

    if (r >= 2.2 && rimAlpha > 0) {
      ctx.lineWidth = (opts && opts.rimWidth) || (r > 7 ? 1.25 : 0.9);
      ctx.strokeStyle = rgba((opts && opts.rimColor) || colorHex, alpha * rimAlpha);
      ctx.stroke();
    }

    var nr = Math.max(1.1, r * ((opts && opts.nucleusScale) || 0.42));
    var nx = x + Math.cos(nucAngle) * r * nucOffset;
    var ny = y + Math.sin(nucAngle) * r * nucOffset;
    ctx.beginPath();
    ctx.arc(nx, ny, nr, 0, TAU);
    ctx.fillStyle = rgba(nucColor, alpha * nucAlpha);
    ctx.fill();
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  /*
   * Smart label manager:
   * - enforces 4% inner margin
   * - omits non-essential labels when w < 420
   * - omits missing keys
   * - wraps and shrinks text so it never clips or overlaps
   */
  function createLabeler(ctx, w, h, env, pal, masterAlpha) {
    var padX = Math.max(8, Math.ceil(w * 0.04));
    var padY = Math.max(8, Math.ceil(h * 0.04));
    var isSmall = w < 420;
    var baseSize = clamp(11, Math.round(Math.min(w, h * 1.42) * 0.025), 15);
    var placed = [];
    if (ctx.__vignettePlacedLabels) {
      ctx.__vignettePlacedLabels.length = 0;
    }

    function wrapLines(text, maxWidth) {
      var words = text.split(/\s+/);
      if (words.length <= 1) return [text];
      var lines = [];
      var cur = words[0];
      for (var i = 1; i < words.length; i++) {
        var test = cur + ' ' + words[i];
        if (ctx.measureText(test).width <= maxWidth) {
          cur = test;
        } else {
          lines.push(cur);
          cur = words[i];
        }
      }
      lines.push(cur);
      return lines;
    }

    function boxesOverlap(a, b, gap) {
      return !(a.x1 + gap <= b.x0 || a.x0 - gap >= b.x1 || a.y1 + gap <= b.y0 || a.y0 - gap >= b.y1);
    }

    function draw(key, x, y, opts) {
      opts = opts || {};
      var essential = !!opts.essential;
      if (isSmall && !essential) return null;
      var labels = (env && env.labels) || {};
      var raw = labels[key];
      if (typeof raw !== 'string' || !raw.length) return null;
      var alpha = (opts.alpha !== undefined ? opts.alpha : 1) * masterAlpha;
      if (alpha <= 0.02) return null;

      var isPrimary = opts.primary !== false;
      var size = opts.size || (isPrimary ? baseSize : Math.max(10, baseSize - 1));
      var maxW = Math.min(opts.maxWidth || (w - padX * 2), w - padX * 2);
      maxW = Math.max(60, maxW);

      ctx.font = '500 ' + size + 'px ' + pal.font;
      var lines = wrapLines(raw, maxW);

      while (size > 9.5) {
        var widest = 0;
        for (var i = 0; i < lines.length; i++) {
          var lw = ctx.measureText(lines[i]).width;
          if (lw > widest) widest = lw;
        }
        if (widest <= maxW + 1 && lines.length <= (opts.maxLines || 3)) break;
        size -= 0.75;
        ctx.font = '500 ' + size + 'px ' + pal.font;
        lines = wrapLines(raw, maxW);
      }

      var lineH = Math.round(size * 1.26);
      var blockW = 0;
      for (var j = 0; j < lines.length; j++) {
        var wj = ctx.measureText(lines[j]).width;
        if (wj > blockW) blockW = wj;
      }
      var blockH = lines.length * lineH;

      var align = opts.align || 'left';
      var valign = opts.valign || 'top';

      function computeBox(cx, cy) {
        var x0 = cx;
        if (align === 'center') x0 = cx - blockW * 0.5;
        else if (align === 'right') x0 = cx - blockW;
        var y0 = cy;
        if (valign === 'middle') y0 = cy - blockH * 0.5;
        else if (valign === 'bottom') y0 = cy - blockH;

        if (x0 < padX) x0 = padX;
        if (x0 + blockW > w - padX) x0 = Math.max(padX, w - padX - blockW);
        if (y0 < padY) y0 = padY;
        if (y0 + blockH > h - padY) y0 = Math.max(padY, h - padY - blockH);

        return { x0: x0, y0: y0, x1: x0 + blockW, y1: y0 + blockH, w: blockW, h: blockH };
      }

      var box = computeBox(x, y);
      var gap = 5;
      var shifts = [
        [0, 0], [0, 14], [0, -14], [0, 26], [0, -26],
        [18, 0], [-18, 0], [0, 38], [0, -38],
        [28, 16], [-28, 16], [28, -16], [-28, -16],
        [0, 52], [0, -52]
      ];
      for (var s = 0; s < shifts.length; s++) {
        var cand = computeBox(x + shifts[s][0], y + shifts[s][1]);
        var hit = false;
        for (var p = 0; p < placed.length; p++) {
          if (boxesOverlap(cand, placed[p], gap)) {
            hit = true;
            break;
          }
        }
        if (!hit) {
          box = cand;
          break;
        }
      }

      placed.push(box);
      if (ctx.__vignettePlacedLabels) {
        ctx.__vignettePlacedLabels.push({
          key: key,
          text: raw,
          x0: box.x0,
          y0: box.y0,
          x1: box.x1,
          y1: box.y1
        });
      }

      if (opts.pill !== false) {
        var px = 4;
        var py = 2;
        var bx = clamp(padX - 2, box.x0 - px, w - padX);
        var by = clamp(padY - 2, box.y0 - py, h - padY);
        var bw = Math.min(w - padX + 2 - bx, box.w + px * 2);
        var bh = Math.min(h - padY + 2 - by, box.h + py * 2);
        drawRoundedRect(ctx, bx, by, bw, bh, 4);
        ctx.fillStyle = rgba(pal.ink, 0.72 * alpha);
        ctx.fill();
      }

      ctx.font = '500 ' + size + 'px ' + pal.font;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      var fillHex = opts.color || (isPrimary ? pal.text : pal.dim);
      ctx.fillStyle = rgba(fillHex, alpha);

      for (var k = 0; k < lines.length; k++) {
        var lw2 = ctx.measureText(lines[k]).width;
        var lx = box.x0;
        if (align === 'center') lx = box.x0 + (box.w - lw2) * 0.5;
        else if (align === 'right') lx = box.x0 + (box.w - lw2);
        ctx.fillText(lines[k], lx, box.y0 + k * lineH + 1);
      }

      return box;
    }

    return {
      draw: draw,
      padX: padX,
      padY: padY,
      isSmall: isSmall,
      baseSize: baseSize
    };
  }

  /* ==========================================================================
   * 1. ILC: Dimensionality-reduction map of ~220 decidual ILCs
   * ========================================================================== */
  var ilcData = null;
  function getIlcData() {
    if (ilcData) return ilcData;
    var rng = makeRng(32038619);
    var clusters = [
      { cx: 0.23, cy: 0.36, rx: 0.09, ry: 0.10, count: 38, group: 0 },
      { cx: 0.20, cy: 0.66, rx: 0.10, ry: 0.09, count: 40, group: 0 },
      { cx: 0.43, cy: 0.72, rx: 0.09, ry: 0.08, count: 36, group: 0 },
      { cx: 0.42, cy: 0.34, rx: 0.07, ry: 0.08, count: 26, group: 0 },
      { cx: 0.63, cy: 0.43, rx: 0.08, ry: 0.08, count: 40, group: 1 },
      { cx: 0.70, cy: 0.54, rx: 0.08, ry: 0.08, count: 40, group: 2 }
    ];
    var cells = [];
    for (var c = 0; c < clusters.length; c++) {
      var cl = clusters[c];
      for (var i = 0; i < cl.count; i++) {
        var a = rng() * TAU;
        var rad = Math.sqrt(rng());
        var u = (rng() + rng() - 1) * 0.35;
        var x = cl.cx + (Math.cos(a) * rad + u * 0.3) * cl.rx;
        var y = cl.cy + (Math.sin(a) * rad + u * 0.3) * cl.ry;
        var secMode = 0;
        if (cl.group > 0) {
          var rSec = rng();
          if (rSec < 0.38) secMode = 3; // emits both out1 and out2
          else if (rSec < 0.66) secMode = 1; // out1
          else if (rSec < 0.90) secMode = 2; // out2
        }
        cells.push({
          x: x,
          y: y,
          group: cl.group,
          size: 0.8 + rng() * 0.55,
          phase: rng() * TAU,
          secMode: secMode,
          secAngle: rng() * TAU
        });
      }
    }
    ilcData = cells;
    return ilcData;
  }

  function renderIlc(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var cells = getIlcData();
    var pAppear = smooth(0, 1.4, t);
    var pBright = smooth(1.6, 4.4, t);
    var pSecret = smooth(4.5, 7.2, t);
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var plotX = L.padX + w * 0.02;
    var plotY = L.padY + h * 0.10;
    var plotW = w - L.padX * 2 - w * 0.04;
    var plotH = h - L.padY * 2 - h * 0.16;

    // Subtle dimensionality-reduction manifold contour lines
    ctx.save();
    ctx.strokeStyle = rgba(pal.dim, 0.11 * masterAlpha * pAppear);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(plotX, plotY + plotH);
    ctx.lineTo(plotX, plotY + plotH * 0.82);
    ctx.moveTo(plotX, plotY + plotH);
    ctx.lineTo(plotX + plotW * 0.14, plotY + plotH);
    ctx.stroke();
    ctx.restore();

    var stride = L.isSmall ? 2 : 1;
    var baseR = clamp(2.4, Math.min(w, h) * 0.0085, 4.5);

    var c1Color = pal.theme;     // #5BE49B
    var c2Color = pal.fetal;     // #7CC6FF
    var out1Color = pal.pcos;    // #FFB547 (IFN-g)
    var out2Color = pal.maternal;// #FF8FA3 (VEGF)

    // Draw enclosing contour around the two novel CD56-bright populations
    if (pBright > 0.05) {
      var sepX1 = -0.025 * pBright;
      var sepY1 = -0.045 * pBright;
      var sepX2 = 0.038 * pBright;
      var sepY2 = 0.048 * pBright;

      var g1x = plotX + (0.63 + sepX1) * plotW;
      var g1y = plotY + (0.43 + sepY1) * plotH;
      var g2x = plotX + (0.70 + sepX2) * plotW;
      var g2y = plotY + (0.54 + sepY2) * plotH;

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = rgba(c1Color, 0.35 * pBright * masterAlpha);
      ctx.beginPath();
      ctx.ellipse(g1x, g1y, plotW * 0.105, plotH * 0.125, -0.25, 0, TAU);
      ctx.stroke();

      ctx.strokeStyle = rgba(c2Color, 0.35 * pBright * masterAlpha);
      ctx.beginPath();
      ctx.ellipse(g2x, g2y, plotW * 0.105, plotH * 0.125, 0.25, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    for (var i = 0; i < cells.length; i += stride) {
      var cell = cells[i];
      var dx = 0;
      var dy = 0;
      if (cell.group === 1) {
        dx = -0.025 * pBright;
        dy = -0.045 * pBright;
      } else if (cell.group === 2) {
        dx = 0.038 * pBright;
        dy = 0.048 * pBright;
      }
      var driftX = Math.cos(t * 0.8 + cell.phase) * 0.0035 * motion;
      var driftY = Math.sin(t * 0.7 + cell.phase) * 0.0035 * motion;
      var cx = plotX + (cell.x + dx + driftX) * plotW;
      var cy = plotY + (cell.y + dy + driftY) * plotH;
      var r = baseR * cell.size;

      if (cell.group === 0) {
        var dimAlpha = mix(0.62, 0.38, pBright) * pAppear * masterAlpha;
        drawCell(ctx, cx, cy, r * 0.92, pal.dim, dimAlpha, {
          haloAlpha: 0,
          bodyAlpha: 0.30,
          rimAlpha: 0.55,
          nucleusAlpha: 0.75
        });
      } else {
        var targetHex = cell.group === 1 ? c1Color : c2Color;
        var col = pBright < 0.99 ? mixHex(pal.dim, targetHex, pBright) : targetHex;
        var cAlpha = mix(0.62, 0.96, pBright) * pAppear * masterAlpha;
        var rScale = mix(0.95, 1.18, pBright);
        drawCell(ctx, cx, cy, r * rScale, col, cAlpha, {
          haloAlpha: 0.16 * pBright,
          bodyAlpha: mix(0.30, 0.42, pBright),
          rimAlpha: mix(0.55, 0.88, pBright),
          nucleusAlpha: 0.95
        });

        // Secretion of drifting dots (out1, out2, or both)
        if (pSecret > 0.02 && cell.secMode > 0) {
          var cyc = ((t * 0.55 + cell.phase / TAU) % 1);
          if (!motion) cyc = (0.35 + (i % 5) * 0.12) % 0.95;
          var dist1 = (r * 1.4) + cyc * (baseR * 5.2) * pSecret;
          var dotAlpha = Math.sin(clamp(0, cyc, 1) * Math.PI) * pSecret * masterAlpha * 0.95;
          var dotR = Math.max(1.4, baseR * 0.42);

          if (cell.secMode === 1 || cell.secMode === 3) {
            var a1 = cell.secAngle + t * 0.25 * motion;
            var sx1 = cx + Math.cos(a1) * dist1;
            var sy1 = cy + Math.sin(a1) * dist1;
            ctx.beginPath();
            ctx.arc(sx1, sy1, dotR, 0, TAU);
            ctx.fillStyle = rgba(out1Color, dotAlpha);
            ctx.fill();
          }
          if (cell.secMode === 2 || cell.secMode === 3) {
            var cyc2 = ((t * 0.55 + (cell.phase + 2.2) / TAU) % 1);
            if (!motion) cyc2 = (0.55 + (i % 4) * 0.1) % 0.95;
            var dist2 = (r * 1.4) + cyc2 * (baseR * 5.2) * pSecret;
            var dotAlpha2 = Math.sin(clamp(0, cyc2, 1) * Math.PI) * pSecret * masterAlpha * 0.95;
            var a2 = cell.secAngle + 2.3 + t * 0.22 * motion;
            var sx2 = cx + Math.cos(a2) * dist2;
            var sy2 = cy + Math.sin(a2) * dist2;
            ctx.beginPath();
            ctx.arc(sx2, sy2, dotR, 0, TAU);
            ctx.fillStyle = rgba(out2Color, dotAlpha2);
            ctx.fill();
          }
        }
      }
    }

    // Labels
    L.draw('cloud', L.padX + 4, L.padY + 2, {
      essential: true,
      primary: pBright < 0.5,
      maxWidth: w * 0.46
    });

    if (pBright > 0.1) {
      var foundBox = L.draw('found', w - L.padX - 4, L.padY + 2, {
        essential: true,
        primary: true,
        align: 'right',
        color: pal.theme,
        alpha: pBright,
        maxWidth: w * 0.48
      });
      var differY = foundBox ? (foundBox.y1 + 6) : (L.padY + 24);
      L.draw('differ', w - L.padX - 4, differY, {
        essential: false,
        primary: false,
        align: 'right',
        alpha: pBright,
        maxWidth: w * 0.46
      });
    }

    // Two-entry legend for out1 and out2 at bottom-right
    if (pSecret > 0.1) {
      var legY1 = h - L.padY - (L.isSmall ? 40 : 48);
      var legY2 = h - L.padY - (L.isSmall ? 18 : 22);
      var legX = w - L.padX - (L.isSmall ? 58 : 74);

      var bOut1 = L.draw('out1', legX, legY1, {
        essential: true,
        primary: true,
        alpha: pSecret,
        maxWidth: w * 0.3
      });
      if (bOut1) {
        ctx.beginPath();
        ctx.arc(bOut1.x0 - 10, bOut1.y0 + bOut1.h * 0.5, 3.8, 0, TAU);
        ctx.fillStyle = rgba(out1Color, pSecret * masterAlpha);
        ctx.fill();
      }

      var bOut2 = L.draw('out2', legX, legY2, {
        essential: true,
        primary: true,
        alpha: pSecret,
        maxWidth: w * 0.3
      });
      if (bOut2) {
        ctx.beginPath();
        ctx.arc(bOut2.x0 - 10, bOut2.y0 + bOut2.h * 0.5, 3.8, 0, TAU);
        ctx.fillStyle = rgba(out2Color, pSecret * masterAlpha);
        ctx.fill();
      }
    }
  }

  /* ==========================================================================
   * 2. TCELL: Maternal blood (diverse) vs Decidua (restricted + brakes + checkpoints)
   * ========================================================================== */
  var tcellData = null;
  function getTcellData() {
    if (tcellData) return tcellData;
    var rng = makeRng(37195197);
    var leftCells = [];
    // Golden-angle spiral with jitter for 60 well-spaced cells on the left
    for (var i = 0; i < 60; i++) {
      var rad = Math.sqrt((i + 0.5) / 60) * 0.41;
      var ang = i * 2.3999632 + (rng() - 0.5) * 0.25;
      leftCells.push({
        x: 0.5 + Math.cos(ang) * rad * 1.05,
        y: 0.52 + Math.sin(ang) * rad * 0.95,
        hueIdx: i,
        u1: rng(),
        u2: rng(),
        phase: rng() * TAU
      });
    }

    // Right panel: 4 spatial clonal groups, 15 cells each = 60 cells
    var centers = [
      { cx: 0.29, cy: 0.34, cluster: 0 },
      { cx: 0.71, cy: 0.34, cluster: 1 },
      { cx: 0.29, cy: 0.68, cluster: 2 },
      { cx: 0.71, cy: 0.68, cluster: 3 } // cluster 3 gains checkpoints marker
    ];
    var rightCells = [];
    for (var c = 0; c < 4; c++) {
      var ctr = centers[c];
      for (var j = 0; j < 15; j++) {
        var r2 = Math.sqrt((j + 0.4) / 15) * 0.165;
        var a2 = j * 2.3999632 + c * 0.8;
        rightCells.push({
          x: ctr.cx + Math.cos(a2) * r2 * 1.08,
          y: ctr.cy + Math.sin(a2) * r2 * 0.95,
          cluster: c,
          phase: rng() * TAU
        });
      }
    }
    tcellData = { left: leftCells, right: rightCells };
    return tcellData;
  }

  function renderTcell(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var data = getTcellData();
    var pCells = smooth(0, 1.8, t);
    var pBrakes = smooth(2.6, 4.6, t);
    var pCheck = smooth(4.8, 6.8, t);
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var midX = w * 0.5;
    var topY = L.padY + (L.isSmall ? 34 : 46);
    var botY = h - L.padY - (L.isSmall ? 26 : 52);
    var panelH = Math.max(90, botY - topY);
    var panelW = (w - L.padX * 2 - 18) * 0.5;
    var leftX = L.padX;
    var rightX = midX + 9;

    // Subtle panel divider
    ctx.strokeStyle = rgba(pal.dim, 0.22 * masterAlpha);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(midX, topY - 12);
    ctx.lineTo(midX, botY + 12);
    ctx.stroke();

    // Panel titles & subtitles
    var leftBox = L.draw('left', leftX + panelW * 0.5, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      maxWidth: panelW
    });
    L.draw('diverse', leftX + panelW * 0.5, (leftBox ? leftBox.y1 + 3 : L.padY + 20), {
      essential: false,
      primary: false,
      align: 'center',
      maxWidth: panelW
    });

    var rightBox = L.draw('right', rightX + panelW * 0.5, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.theme,
      maxWidth: panelW
    });
    L.draw('restricted', rightX + panelW * 0.5, (rightBox ? rightBox.y1 + 3 : L.padY + 20), {
      essential: true,
      primary: false,
      align: 'center',
      maxWidth: panelW
    });

    var stride = L.isSmall ? 2 : 1;
    var cellR = clamp(3.6, Math.min(panelW, panelH) * 0.038, 7.2);

    // Base palette anchors for clonotype hue blends
    var anchors = [pal.theme, pal.fetal, pal.maternal, pal.pcos, pal.platforms, pal.pe];

    // Draw Left Panel: ~60 T cells, nearly every one a different hue
    for (var i = 0; i < data.left.length; i += stride) {
      var lc = data.left[i];
      var aIdx = i % anchors.length;
      var bIdx = (i * 3 + 1) % anchors.length;
      var cellHex = mixHex(anchors[aIdx], anchors[bIdx], 0.15 + (i % 7) * 0.12);
      var dx = Math.cos(t * 0.9 + lc.phase) * 1.4 * motion;
      var dy = Math.sin(t * 0.8 + lc.phase) * 1.4 * motion;
      var cx = leftX + lc.x * panelW + dx;
      var cy = topY + lc.y * panelH + dy;
      drawCell(ctx, cx, cy, cellR, cellHex, pCells * masterAlpha, {
        haloAlpha: 0.10,
        bodyAlpha: 0.36,
        rimAlpha: 0.80
      });
    }

    // Draw Right Panel: 4 large clonal groups sharing one hue each
    var clusterColors = [pal.theme, pal.fetal, pal.platforms, pal.maternal];
    var checkCenterX = rightX + 0.71 * panelW;
    var checkCenterY = topY + 0.68 * panelH;

    for (var j = 0; j < data.right.length; j += stride) {
      var rc = data.right[j];
      var cHex = clusterColors[rc.cluster];
      var rdx = Math.cos(t * 0.75 + rc.phase) * 1.1 * motion;
      var rdy = Math.sin(t * 0.75 + rc.phase) * 1.1 * motion;
      var rcx = rightX + rc.x * panelW + rdx;
      var rcy = topY + rc.y * panelH + rdy;

      drawCell(ctx, rcx, rcy, cellR, cHex, pCells * masterAlpha, {
        haloAlpha: 0.12,
        bodyAlpha: 0.34,
        rimAlpha: 0.76
      });

      // Thin calm outer ring on right-hand cells (`brakes`)
      if (pBrakes > 0.02) {
        ctx.beginPath();
        ctx.arc(rcx, rcy, cellR + 2.4, 0, TAU);
        ctx.lineWidth = 1.05;
        ctx.strokeStyle = rgba(pal.text, 0.68 * pBrakes * masterAlpha);
        ctx.stroke();
      }

      // Second marker on one cluster (`checkpoints`, cluster 3)
      if (pCheck > 0.02 && rc.cluster === 3) {
        var mAng = -0.75;
        var mx = rcx + Math.cos(mAng) * (cellR + 2.4);
        var my = rcy + Math.sin(mAng) * (cellR + 2.4);
        ctx.beginPath();
        ctx.arc(mx, my, Math.max(2.0, cellR * 0.36) * pCheck, 0, TAU);
        ctx.fillStyle = rgba(pal.pcos, 0.96 * pCheck * masterAlpha);
        ctx.fill();
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = rgba(pal.ink, 0.9 * pCheck * masterAlpha);
        ctx.stroke();
      }
    }

    // Callout labels for brakes and checkpoints on right panel (desktop/tablet)
    if (!L.isSmall && pBrakes > 0.1) {
      var bBox = L.draw('brakes', rightX + 4, h - L.padY - 38, {
        essential: false,
        primary: false,
        color: pal.text,
        alpha: pBrakes,
        maxWidth: panelW * 0.56
      });
      if (bBox) {
        ctx.beginPath();
        ctx.moveTo(bBox.x0 + bBox.w * 0.35, bBox.y0 - 2);
        ctx.lineTo(rightX + 0.29 * panelW, topY + 0.82 * panelH);
        ctx.strokeStyle = rgba(pal.text, 0.38 * pBrakes * masterAlpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    if (!L.isSmall && pCheck > 0.1) {
      var cBox = L.draw('checkpoints', w - L.padX - 4, h - L.padY - 18, {
        essential: false,
        primary: false,
        align: 'right',
        color: pal.pcos,
        alpha: pCheck,
        maxWidth: panelW * 0.64
      });
      if (cBox) {
        ctx.beginPath();
        ctx.moveTo(cBox.x1 - cBox.w * 0.25, cBox.y0 - 2);
        ctx.lineTo(checkCenterX, checkCenterY + panelH * 0.15);
        ctx.strokeStyle = rgba(pal.pcos, 0.55 * pCheck * masterAlpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  /* ==========================================================================
   * 3. SIVS: Serial intravascular staining across blood vessel & decidua
   * ========================================================================== */
  var sivsData = null;
  function getSivsData() {
    if (sivsData) return sivsData;
    var rng = makeRng(38268922);
    // 10 resident grey cells already in tissue
    var residents = [];
    for (var i = 0; i < 10; i++) {
      residents.push({
        x: 0.10 + (i / 9) * 0.80 + (rng() - 0.5) * 0.04,
        y: 0.58 + (i % 3) * 0.11 + (rng() - 0.5) * 0.04,
        phase: rng() * TAU
      });
    }
    // 8 recent immigrants: start in vessel, get colour A, then cross into tissue
    var migrants = [];
    for (var j = 0; j < 8; j++) {
      var vx = 0.14 + (j / 7) * 0.72;
      migrants.push({
        vx: vx,
        vy: 0.27 + (j % 2 === 0 ? -0.025 : 0.03),
        tx: vx + 0.03 + (rng() - 0.5) * 0.03,
        ty: 0.49 + (j % 3) * 0.085 + (rng() - 0.5) * 0.02,
        delay: (j / 8) * 0.45,
        phase: rng() * TAU
      });
    }
    // 9 intravascular cells: flow in vessel, present for second wave (colour B)
    var vesselCells = [];
    for (var k = 0; k < 9; k++) {
      vesselCells.push({
        baseX: (k / 9),
        y: 0.24 + (k % 3 - 1) * 0.038,
        speed: 0.028,
        phase: rng() * TAU
      });
    }
    sivsData = { residents: residents, migrants: migrants, vesselCells: vesselCells };
    return sivsData;
  }

  function renderSivs(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var data = getSivsData();
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var colorRes = pal.dim;      // grey resident cells
    var colorA = pal.theme;      // First label (#5BE49B)
    var colorB = pal.pcos;       // Second label (#FFB547)

    var leftX = L.padX + 6;
    var rightX = w - L.padX - 6;
    var spanW = rightX - leftX;

    var vesselTop = L.padY + (L.isSmall ? 30 : 36);
    var vesselH = Math.max(40, h * 0.17);
    var vesselBot = vesselTop + vesselH;
    var tissueBot = h - L.padY - (L.isSmall ? 18 : 78);

    // Phase progressions
    var wave1Front = clamp(0, (t - 0.7) / 1.9, 1.15); // sweeps 0.7s -> 2.6s (mid-sweep at t=2!)
    var pMig = smooth(2.5, 4.4, t);                   // migration into tissue
    var wave2Front = clamp(0, (t - 4.2) / 1.6, 1.15); // sweeps 4.2s -> 5.8s (mid-sweep at t=5!)
    var pLegend = smooth(5.8, 7.4, t);

    // Draw vessel lumen & endothelial walls
    ctx.save();
    ctx.fillStyle = rgba(pal.maternal, 0.06 * masterAlpha);
    ctx.fillRect(leftX, vesselTop, spanW, vesselH);

    // Wave 1 wash inside vessel
    if (wave1Front > 0 && wave1Front <= 1.12) {
      var w1x = leftX + clamp(0, wave1Front, 1) * spanW;
      var w1fade = 1 - smooth(0.92, 1.14, wave1Front);
      ctx.fillStyle = rgba(colorA, 0.14 * w1fade * masterAlpha);
      ctx.fillRect(leftX, vesselTop, w1x - leftX, vesselH);
      if (wave1Front < 1.02) {
        ctx.beginPath();
        ctx.moveTo(w1x, vesselTop - 4);
        ctx.lineTo(w1x, vesselBot + 4);
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = rgba(colorA, 0.9 * masterAlpha);
        ctx.stroke();
      }
    }

    // Wave 2 wash inside vessel
    if (wave2Front > 0 && wave2Front <= 1.12) {
      var w2x = leftX + clamp(0, wave2Front, 1) * spanW;
      var w2fade = 1 - smooth(0.92, 1.14, wave2Front);
      ctx.fillStyle = rgba(colorB, 0.16 * w2fade * masterAlpha);
      ctx.fillRect(leftX, vesselTop, w2x - leftX, vesselH);
      if (wave2Front < 1.02) {
        ctx.beginPath();
        ctx.moveTo(w2x, vesselTop - 4);
        ctx.lineTo(w2x, vesselBot + 4);
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = rgba(colorB, 0.95 * masterAlpha);
        ctx.stroke();
      }
    }

    // Upper vessel wall (solid) and lower vessel wall (fenestrated/porous endothelium)
    ctx.strokeStyle = rgba(pal.maternal, 0.55 * masterAlpha);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftX, vesselTop);
    ctx.lineTo(rightX, vesselTop);
    ctx.stroke();

    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(leftX, vesselBot);
    ctx.lineTo(rightX, vesselBot);
    ctx.stroke();
    ctx.restore();

    var cellR = clamp(4.2, Math.min(w, h) * 0.016, 7.6);
    var stride = L.isSmall ? 2 : 1;

    // 1. Resident grey cells in tissue
    for (var i = 0; i < data.residents.length; i += stride) {
      var res = data.residents[i];
      var rx = leftX + res.x * spanW + Math.cos(t * 0.6 + res.phase) * 1.2 * motion;
      var ry = mix(vesselBot + 18, tissueBot - 10, (res.y - 0.45) / 0.40) + Math.sin(t * 0.6 + res.phase) * 1.2 * motion;
      drawCell(ctx, rx, ry, cellR, colorRes, 0.85 * masterAlpha, {
        haloAlpha: 0.06,
        bodyAlpha: 0.28,
        rimAlpha: 0.65
      });
    }

    // 2. Recent immigrant cells: coloured by Wave 1 (Colour A), then cross into tissue
    for (var j = 0; j < data.migrants.length; j += stride) {
      var mig = data.migrants[j];
      var localMig = clamp(0, (pMig - mig.delay * 0.5) / 0.65, 1);
      var easeMig = localMig * localMig * (3 - 2 * localMig);

      var startX = leftX + mig.vx * spanW;
      var startY = vesselTop + ((mig.vy - 0.18) / 0.18) * vesselH;
      var endX = leftX + mig.tx * spanW;
      var endY = mix(vesselBot + 16, tissueBot - 12, (mig.ty - 0.45) / 0.35);

      var mx = mix(startX, endX, easeMig) + Math.cos(t * 0.7 + mig.phase) * 1.1 * motion;
      var my = mix(startY, endY, easeMig) + Math.sin(t * 0.7 + mig.phase) * 1.1 * motion;

      // Migration trail across vessel wall
      if (easeMig > 0.05 && easeMig < 0.98) {
        ctx.save();
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = rgba(colorA, 0.45 * (1 - easeMig * 0.4) * masterAlpha);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(startX, vesselBot - 2);
        ctx.lineTo(mx, my);
        ctx.stroke();
        ctx.restore();
      }

      var hitA = smooth(mig.vx - 0.06, mig.vx + 0.06, wave1Front);
      var mCol = hitA > 0.01 ? mixHex(colorRes, colorA, hitA) : colorRes;
      drawCell(ctx, mx, my, cellR, mCol, 0.94 * masterAlpha, {
        haloAlpha: 0.16 * hitA,
        bodyAlpha: 0.38,
        rimAlpha: 0.88
      });
    }

    // 3. Intravascular cells: inside vessel, coloured by Wave 1 then marked by Wave 2 (Colour B)
    for (var k = 0; k < data.vesselCells.length; k += stride) {
      var vc = data.vesselCells[k];
      var fracX = (vc.baseX + t * vc.speed * motion) % 1;
      var vx = leftX + (0.05 + fracX * 0.90) * spanW;
      var vy = vesselTop + ((vc.y - 0.18) / 0.14) * vesselH + Math.sin(t * 1.1 + vc.phase) * 1.2 * motion;

      var hit1 = smooth(fracX - 0.05, fracX + 0.05, wave1Front);
      var hit2 = smooth(fracX - 0.05, fracX + 0.05, wave2Front);

      var vCol = colorRes;
      if (hit1 > 0) vCol = mixHex(colorRes, colorA, hit1);
      if (hit2 > 0) vCol = mixHex(vCol, colorB, hit2);

      drawCell(ctx, vx, vy, cellR, vCol, 0.95 * masterAlpha, {
        haloAlpha: 0.18 * Math.max(hit1, hit2),
        bodyAlpha: 0.40,
        rimAlpha: 0.92
      });
    }

    // Compartment labels (`vessel`*, `tissue`*)
    L.draw('vessel', leftX, L.padY + 2, {
      essential: true,
      primary: true,
      color: pal.maternal,
      maxWidth: w * 0.34
    });

    L.draw('tissue', leftX, vesselBot + 8, {
      essential: true,
      primary: true,
      maxWidth: w * 0.34
    });

    // Wave labels (`first`*, `second`*)
    if (wave1Front > 0.05) {
      L.draw('first', rightX, L.padY + 2, {
        essential: true,
        primary: true,
        align: 'right',
        color: colorA,
        alpha: smooth(0.05, 0.25, wave1Front),
        maxWidth: w * 0.58
      });
      if (wave2Front > 0.05) {
        L.draw('second', rightX, vesselBot + 6, {
          essential: true,
          primary: true,
          align: 'right',
          color: colorB,
          alpha: smooth(0.05, 0.25, wave2Front),
          maxWidth: w * 0.58
        });
      }
    }

    // Three-row final legend (`resident`, `recent`, `intravascular`)
    if (!L.isSmall && pLegend > 0.05) {
      var legBaseY = h - L.padY - 66;
      var rows = [
        { key: 'resident', col: colorRes, y: legBaseY },
        { key: 'recent', col: colorA, y: legBaseY + 23 },
        { key: 'intravascular', col: colorB, y: legBaseY + 46 }
      ];
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var rBox = L.draw(row.key, leftX + 20, row.y, {
          essential: false,
          primary: false,
          color: row.col === colorRes ? pal.dim : row.col,
          alpha: pLegend,
          maxWidth: w - L.padX * 2 - 28
        });
        if (rBox) {
          drawCell(ctx, rBox.x0 - 11, rBox.y0 + rBox.h * 0.5, 4.5, row.col, pLegend * masterAlpha, {
            haloAlpha: 0.1,
            bodyAlpha: 0.4,
            rimAlpha: 0.9
          });
        }
      }
    }
  }

  /* ==========================================================================
   * 4. DNK: T-bet fate-mapping across gestation + 3-segment stacked bar
   * ========================================================================== */
  var dnkData = null;
  function getDnkData() {
    if (dnkData) return dnkData;
    var rng = makeRng(41782473);
    var cells = [];
    // 40 cells in 4 rows x 10 cols with organic offset
    for (var i = 0; i < 40; i++) {
      var col = i % 10;
      var row = Math.floor(i / 10);
      cells.push({
        x: 0.08 + (col / 9) * 0.84 + (row % 2 === 0 ? -0.015 : 0.015) + (rng() - 0.5) * 0.025,
        y: 0.14 + (row / 3) * 0.72 + (rng() - 0.5) * 0.06,
        fadeThreshold: 0.15 + rng() * 0.75,
        phase: rng() * TAU
      });
    }
    dnkData = cells;
    return dnkData;
  }

  function renderDnk(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var cells = getDnkData();
    var motion = (env && env.reducedMotion) ? 0 : 1;

    // Cursor progression from Mid (p=0) to Late (p=1) between t=1.4 and t=7.2
    var pGest = smooth(1.4, 7.2, t);
    var pAppear = smooth(0, 1.0, t);

    var redMark = pal.pe;      // #FF6B6B permanent red outer mark
    var greenTbet = pal.theme; // #5BE49B inner T-bet glow

    // Top legend/headers for history* and tbet*
    var histX = L.padX + 18;
    var histY = L.padY + 2;
    ctx.beginPath();
    ctx.arc(L.padX + 7, histY + 8, 5, 0, TAU);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = rgba(redMark, 0.95 * masterAlpha);
    ctx.stroke();
    var histBox = L.draw('history', histX, histY, {
      essential: true,
      primary: true,
      color: pal.text,
      maxWidth: w * 0.58
    });

    var tbetX = w - L.padX - 4;
    var tbetBox = L.draw('tbet', tbetX, histY, {
      essential: true,
      primary: true,
      align: 'right',
      color: greenTbet,
      maxWidth: w * 0.34
    });
    if (tbetBox) {
      ctx.beginPath();
      ctx.arc(tbetBox.x0 - 9, tbetBox.y0 + 8, 4.5, 0, TAU);
      ctx.fillStyle = rgba(greenTbet, mix(0.95, 0.25, pGest) * masterAlpha);
      ctx.fill();
    }

    // Cell field zone
    var fieldTop = (histBox ? histBox.y1 : L.padY + 20) + 8;
    var axisY = h * (L.isSmall ? 0.62 : 0.57);
    var fieldH = Math.max(60, axisY - fieldTop - 22);
    var fieldX = L.padX + 10;
    var fieldW = w - L.padX * 2 - 20;

    var stride = L.isSmall ? 2 : 1;
    var cellR = clamp(4.5, Math.min(fieldW * 0.022, fieldH * 0.085), 8.2);

    for (var i = 0; i < cells.length; i += stride) {
      var c = cells[i];
      var cx = fieldX + c.x * fieldW + Math.cos(t * 0.7 + c.phase) * 1.0 * motion;
      var cy = fieldTop + c.y * fieldH + Math.sin(t * 0.7 + c.phase) * 1.0 * motion;

      // Inner T-bet glow fades as cursor advances
      var localFade = smooth(c.fadeThreshold - 0.22, c.fadeThreshold + 0.25, pGest);
      var innerGlow = mix(0.92, 0.09, localFade);

      // Soft inner green glow
      ctx.beginPath();
      ctx.arc(cx, cy, cellR * 0.88, 0, TAU);
      ctx.fillStyle = rgba(greenTbet, innerGlow * 0.48 * pAppear * masterAlpha);
      ctx.fill();

      // Inner T-bet nucleus
      ctx.beginPath();
      ctx.arc(cx, cy, cellR * 0.42, 0, TAU);
      ctx.fillStyle = rgba(greenTbet, innerGlow * 0.95 * pAppear * masterAlpha);
      ctx.fill();

      // Permanent red outer mark (never fades!)
      ctx.beginPath();
      ctx.arc(cx, cy, cellR, 0, TAU);
      ctx.lineWidth = cellR > 6 ? 1.8 : 1.4;
      ctx.strokeStyle = rgba(redMark, 0.92 * pAppear * masterAlpha);
      ctx.stroke();
    }

    // Horizontal gestation axis with Mid* and Late* ticks + moving cursor
    var barLeft = L.padX + (L.isSmall ? 18 : 34);
    var barRight = w - L.padX - (L.isSmall ? 18 : 34);
    var barW = barRight - barLeft;
    var midTickX = barLeft + barW * 0.14;
    var lateTickX = barLeft + barW * 0.86;
    var cursorX = mix(midTickX, lateTickX, pGest);

    ctx.strokeStyle = rgba(pal.dim, 0.55 * masterAlpha);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(barLeft, axisY);
    ctx.lineTo(barRight, axisY);
    // Ticks
    ctx.moveTo(midTickX, axisY - 5);
    ctx.lineTo(midTickX, axisY + 5);
    ctx.moveTo(lateTickX, axisY - 5);
    ctx.lineTo(lateTickX, axisY + 5);
    ctx.stroke();

    // Moving cursor on axis
    ctx.beginPath();
    ctx.arc(cursorX, axisY, 5.2, 0, TAU);
    ctx.fillStyle = rgba(pal.text, 0.96 * masterAlpha);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cursorX, axisY, 9.0, 0, TAU);
    ctx.strokeStyle = rgba(pal.theme, 0.65 * masterAlpha);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Axis labels: mid*, late*, axis
    L.draw('mid', midTickX, axisY + 8, {
      essential: true,
      primary: true,
      align: 'center',
      maxWidth: 80
    });
    L.draw('late', lateTickX, axisY + 8, {
      essential: true,
      primary: true,
      align: 'center',
      maxWidth: 80
    });
    L.draw('axis', (midTickX + lateTickX) * 0.5, axisY - 22, {
      essential: false,
      primary: false,
      align: 'center',
      maxWidth: 140
    });

    // Stacked horizontal bar below the axis (s1 shrinks, s2 & s3 grow)
    var stackY = axisY + (L.isSmall ? 34 : 36);
    var stackH = clamp(14, h * 0.042, 22);
    var frac1 = mix(0.62, 0.20, pGest);
    var frac2 = mix(0.20, 0.43, pGest);
    var frac3 = 1 - frac1 - frac2;

    var w1 = barW * frac1;
    var w2 = barW * frac2;
    var w3 = barW * frac3;

    var col1 = pal.theme;     // s1: Cytotoxic tissue-resident
    var col2 = pal.fetal;     // s2: Regulatory
    var col3 = pal.platforms; // s3: Conventional

    ctx.fillStyle = rgba(col1, 0.78 * masterAlpha);
    ctx.fillRect(barLeft, stackY, Math.max(0, w1 - 2), stackH);

    ctx.fillStyle = rgba(col2, 0.78 * masterAlpha);
    ctx.fillRect(barLeft + w1, stackY, Math.max(0, w2 - 2), stackH);

    ctx.fillStyle = rgba(col3, 0.78 * masterAlpha);
    ctx.fillRect(barLeft + w1 + w2, stackY, Math.max(0, w3), stackH);

    // Segment labels s1, s2, s3 below the bar
    if (!L.isSmall) {
      var lblY = stackY + stackH + 8;
      L.draw('s1', barLeft, lblY, {
        essential: false,
        primary: false,
        align: 'left',
        color: col1,
        maxWidth: barW * 0.36
      });
      L.draw('s2', barLeft + w1 + w2 * 0.5, lblY, {
        essential: false,
        primary: false,
        align: 'center',
        color: col2,
        maxWidth: barW * 0.30
      });
      L.draw('s3', barRight, lblY, {
        essential: false,
        primary: false,
        align: 'right',
        color: col3,
        maxWidth: barW * 0.30
      });
    }
  }

  /* ==========================================================================
   * 5. COMPARTMENTS: Plasma vs Follicular fluid -> Control vs PCOS monocytes
   * ========================================================================== */
  var compData = null;
  function getCompData() {
    if (compData) return compData;
    var rng = makeRng(40861442);
    var plasmaDots = [];
    for (var i = 0; i < 42; i++) {
      plasmaDots.push({
        x: 0.14 + rng() * 0.72,
        y: 0.12 + rng() * 0.76,
        phase: rng() * TAU,
        r: 1.8 + rng() * 1.2
      });
    }
    var follDots = [];
    for (var j = 0; j < 36; j++) {
      var a = rng() * TAU;
      var d = Math.sqrt(rng()) * 0.80;
      follDots.push({
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d,
        phase: rng() * TAU,
        r: 1.8 + rng() * 1.2
      });
    }
    // Classical monocytes in Control (2) vs PCOS (11)
    var ctrlMono = [
      { dx: -0.28, dy: 0.18, phase: 0.4 },
      { dx: 0.25, dy: -0.22, phase: 2.1 }
    ];
    var pcosMono = [];
    for (var k = 0; k < 11; k++) {
      var rad = k === 0 ? 0.05 : (k < 5 ? 0.32 : 0.60);
      var ang = k * 2.1 + 0.3;
      pcosMono.push({
        dx: Math.cos(ang) * rad,
        dy: Math.sin(ang) * rad,
        phase: rng() * TAU
      });
    }
    compData = {
      plasmaDots: plasmaDots,
      follDots: follDots,
      ctrlMono: ctrlMono,
      pcosMono: pcosMono
    };
    return compData;
  }

  function renderCompartments(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var data = getCompData();
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var pSplit = smooth(2.8, 5.0, t);
    var pMono = smooth(4.4, 6.8, t);

    var leftX = L.padX + 4;
    var leftW = Math.round((w - L.padX * 2) * 0.33);
    var rightX = leftX + leftW + Math.round(w * 0.04);
    var rightW = w - L.padX - rightX;

    var cytoCol = pal.maternal; // #FF8FA3 cytokines in plasma
    var angioCol = pal.theme;   // #FFB547 angiogenic factors in follicular fluid
    var monoCol = pal.tissue;   // #4CC9F0 classical monocytes

    // 1. Left compartment: Plasma at oocyte retrieval (`blood`*)
    var bloodBox = L.draw('blood', leftX + leftW * 0.5, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      color: cytoCol,
      maxWidth: leftW + 10
    });

    var topY = Math.max(L.padY + (L.isSmall ? 32 : 38), bloodBox ? (bloodBox.y1 + 8) : 0);
    var botY = h - L.padY - (L.isSmall ? 26 : 44);
    var boxH = Math.max(80, botY - topY);

    drawRoundedRect(ctx, leftX, topY, leftW, boxH, 14);
    ctx.fillStyle = rgba(cytoCol, 0.06 * masterAlpha);
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = rgba(cytoCol, 0.52 * masterAlpha);
    ctx.stroke();

    var dotStride = L.isSmall ? 2 : 1;
    for (var i = 0; i < data.plasmaDots.length; i += dotStride) {
      var pd = data.plasmaDots[i];
      var px = leftX + pd.x * leftW + Math.cos(t * 0.9 + pd.phase) * 3.0 * motion;
      var py = topY + pd.y * boxH + Math.sin(t * 0.8 + pd.phase) * 3.0 * motion;
      ctx.beginPath();
      ctx.arc(px, py, pd.r, 0, TAU);
      ctx.fillStyle = rgba(cytoCol, 0.86 * masterAlpha);
      ctx.fill();
    }

    L.draw('cytokines', leftX + leftW * 0.5, botY + 6, {
      essential: false,
      primary: false,
      align: 'center',
      color: cytoCol,
      maxWidth: leftW + 12
    });

    // 2. Right compartment: Follicular fluid (`follicle`*)
    var follHeader = L.draw('follicle', rightX + rightW * 0.5, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      color: angioCol,
      maxWidth: rightW
    });
    if (!L.isSmall) {
      L.draw('angiogenic', rightX + rightW * 0.5, (follHeader ? follHeader.y1 + 2 : L.padY + 20), {
        essential: false,
        primary: false,
        align: 'center',
        color: angioCol,
        maxWidth: rightW
      });
    }

    // Follicle circle(s): starts as 1 circle at center of right panel, splits into 2 side-by-side circles (Control, PCOS)
    var centerRightX = rightX + rightW * 0.5;
    var centerRightY = topY + boxH * 0.52;
    var singleR = Math.min(rightW * 0.33, boxH * 0.39);
    var pairR = Math.min(rightW * 0.22, boxH * 0.32);
    var curR = mix(singleR, pairR, pSplit);

    var c1x = mix(centerRightX, rightX + rightW * 0.25, pSplit);
    var c2x = mix(centerRightX, rightX + rightW * 0.75, pSplit);

    function drawFollicleCircle(cx, cy, r, borderCol, alphaScale) {
      if (alphaScale <= 0.01) return;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, TAU);
      ctx.fillStyle = rgba(angioCol, 0.07 * alphaScale * masterAlpha);
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = rgba(borderCol, 0.75 * alphaScale * masterAlpha);
      ctx.stroke();

      // Inner granulosa rim
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.91, 0, TAU);
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = rgba(borderCol, 0.30 * alphaScale * masterAlpha);
      ctx.stroke();

      // Angiogenic drifting dots inside follicular fluid
      for (var j = 0; j < data.follDots.length; j += dotStride) {
        var fd = data.follDots[j];
        var fx = cx + fd.dx * (r * 0.84) + Math.cos(t * 0.8 + fd.phase) * 2.2 * motion;
        var fy = cy + fd.dy * (r * 0.84) + Math.sin(t * 0.8 + fd.phase) * 2.2 * motion;
        ctx.beginPath();
        ctx.arc(fx, fy, fd.r, 0, TAU);
        ctx.fillStyle = rgba(angioCol, 0.82 * alphaScale * masterAlpha);
        ctx.fill();
      }
    }

    drawFollicleCircle(c1x, centerRightY, curR, angioCol, 1);
    if (pSplit > 0.02) {
      drawFollicleCircle(c2x, centerRightY, curR, pal.pe, pSplit);
    }

    // Large round classical monocytes inside Control (few: 2) and PCOS (many: 11)
    if (pMono > 0.02) {
      var monoR = clamp(5.5, curR * 0.17, 10.5);
      for (var m1 = 0; m1 < data.ctrlMono.length; m1++) {
        var cm = data.ctrlMono[m1];
        var mx1 = c1x + cm.dx * curR + Math.cos(t * 0.6 + cm.phase) * 1.4 * motion;
        var my1 = centerRightY + cm.dy * curR + Math.sin(t * 0.6 + cm.phase) * 1.4 * motion;
        drawCell(ctx, mx1, my1, monoR, monoCol, pMono * masterAlpha, {
          haloAlpha: 0.18,
          bodyAlpha: 0.42,
          rimAlpha: 0.92,
          nucleusScale: 0.48
        });
      }
      var pcosCount = L.isSmall ? 8 : data.pcosMono.length;
      for (var m2 = 0; m2 < pcosCount; m2++) {
        var pm = data.pcosMono[m2];
        var mx2 = c2x + pm.dx * curR + Math.cos(t * 0.6 + pm.phase) * 1.4 * motion;
        var my2 = centerRightY + pm.dy * curR + Math.sin(t * 0.6 + pm.phase) * 1.4 * motion;
        drawCell(ctx, mx2, my2, monoR, monoCol, pMono * masterAlpha, {
          haloAlpha: 0.18,
          bodyAlpha: 0.44,
          rimAlpha: 0.94,
          nucleusScale: 0.48
        });
      }
    }

    // Control*, PCOS* and monocytes* labels
    if (pSplit > 0.25) {
      var subY = centerRightY - curR - 20;
      L.draw('control', c1x, subY, {
        essential: true,
        primary: true,
        align: 'center',
        alpha: pSplit,
        maxWidth: rightW * 0.46
      });
      L.draw('pcos', c2x, subY, {
        essential: true,
        primary: true,
        align: 'center',
        color: pal.pe,
        alpha: pSplit,
        maxWidth: rightW * 0.46
      });
    }

    if (pMono > 0.15) {
      var monoBox = L.draw('monocytes', centerRightX + 10, botY + 6, {
        essential: true,
        primary: true,
        align: 'center',
        color: monoCol,
        alpha: pMono,
        maxWidth: rightW * 0.9
      });
      if (monoBox) {
        drawCell(ctx, monoBox.x0 - 10, monoBox.y0 + 8, 5.2, monoCol, pMono * masterAlpha, {
          haloAlpha: 0.15,
          bodyAlpha: 0.45,
          rimAlpha: 0.9
        });
      }
    }
  }

  /* ==========================================================================
   * 6. SIGNALLING: Control vs PCOS follicle 12-cell ring relay vs missing links
   * ========================================================================== */
  function renderSignalling(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var pForm = smooth(0, 1.4, t);
    var pPcosState = smooth(2.2, 4.8, t);

    var leftCX = w * 0.26;
    var rightCX = w * 0.74;
    var cy = h * 0.48;
    var ringR = Math.min(w * 0.165, h * 0.265);
    var cellR = clamp(5.5, ringR * 0.175, 11.5);
    var N = 12;

    // Titles
    L.draw('control', leftCX, L.padY + 4, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.mfi,
      maxWidth: w * 0.44
    });
    L.draw('pcos', rightCX, L.padY + 4, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.theme,
      maxWidth: w * 0.44
    });

    // Pulse position around the 12-cell control ring (2 waves opposite each other so relay is always clear)
    var relayPos = (env && env.reducedMotion) ? 2.35 : ((t * 1.65) % N);

    function circularDist(a, b, n) {
      var d = Math.abs(a - b) % n;
      return d > n * 0.5 ? n - d : d;
    }

    // 1. Control follicle ring (orderly cell-to-cell relay)
    for (var i = 0; i < N; i++) {
      var j = (i + 1) % N;
      var a1 = (i / N) * TAU - Math.PI * 0.5;
      var a2 = (j / N) * TAU - Math.PI * 0.5;
      var x1 = leftCX + Math.cos(a1) * ringR;
      var y1 = cy + Math.sin(a1) * ringR;
      var x2 = leftCX + Math.cos(a2) * ringR;
      var y2 = cy + Math.sin(a2) * ringR;

      var segMid = (i + 0.5) % N;
      var dPulse = Math.min(circularDist(segMid, relayPos, N), circularDist(segMid, (relayPos + N * 0.5) % N, N));
      var segGlow = Math.exp(-dPulse * dPulse * 1.2);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = mix(1.4, 3.2, segGlow);
      ctx.strokeStyle = mixRgba(pal.dim, pal.mfi, Math.max(0.35, segGlow), mix(0.45, 0.98, segGlow) * pForm * masterAlpha);
      ctx.stroke();

      // Travelling signal packet dot on active links
      if (segGlow > 0.35) {
        var xm = (x1 + x2) * 0.5;
        var ym = (y1 + y2) * 0.5;
        ctx.beginPath();
        ctx.arc(xm, ym, 3.2 * segGlow + 1.2, 0, TAU);
        ctx.fillStyle = rgba(pal.text, 0.95 * segGlow * pForm * masterAlpha);
        ctx.fill();
      }
    }

    for (var k = 0; k < N; k++) {
      var ak = (k / N) * TAU - Math.PI * 0.5;
      var cx1 = leftCX + Math.cos(ak) * ringR;
      var cy1 = cy + Math.sin(ak) * ringR;
      var dCell = Math.min(circularDist(k, relayPos, N), circularDist(k, (relayPos + N * 0.5) % N, N));
      var cellGlow = Math.exp(-dCell * dCell * 1.1);

      var cCol = mixHex(pal.fetal, pal.mfi, cellGlow);
      drawCell(ctx, cx1, cy1, cellR * mix(0.95, 1.22, cellGlow), cCol, pForm * masterAlpha, {
        haloAlpha: mix(0.08, 0.34, cellGlow),
        bodyAlpha: mix(0.28, 0.58, cellGlow),
        rimAlpha: mix(0.65, 1.0, cellGlow),
        nucleusColor: cellGlow > 0.45 ? pal.text : cCol
      });
    }

    // 2. PCOS follicle ring (several connections absent as faint dashed gaps; steady dim chronic glow)
    var missingLinks = { 0: true, 2: true, 4: true, 6: true, 8: true, 10: true };
    var gapMidX = 0;
    var gapMidY = 0;

    for (var m = 0; m < N; m++) {
      var n = (m + 1) % N;
      var b1 = (m / N) * TAU - Math.PI * 0.5;
      var b2 = (n / N) * TAU - Math.PI * 0.5;
      var px1 = rightCX + Math.cos(b1) * ringR;
      var py1 = cy + Math.sin(b1) * ringR;
      var px2 = rightCX + Math.cos(b2) * ringR;
      var py2 = cy + Math.sin(b2) * ringR;

      if (missingLinks[m]) {
        ctx.save();
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px2, py2);
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = rgba(pal.dim, mix(0.45, 0.24, pPcosState) * pForm * masterAlpha);
        ctx.stroke();
        ctx.restore();
        if (m === 2) {
          gapMidX = (px1 + px2) * 0.5;
          gapMidY = (py1 + py2) * 0.5;
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px2, py2);
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = rgba(pal.dim, 0.35 * pForm * masterAlpha);
        ctx.stroke();
      }
    }

    // Steady dim chronic low-grade inflammation haze on every PCOS cell
    var chronicCol = mixHex(pal.theme, pal.pe, 0.45);
    for (var q = 0; q < N; q++) {
      var bq = (q / N) * TAU - Math.PI * 0.5;
      var pcx = rightCX + Math.cos(bq) * ringR;
      var pcy = cy + Math.sin(bq) * ringR;

      drawCell(ctx, pcx, pcy, cellR, chronicCol, mix(0.75, 0.62, pPcosState) * pForm * masterAlpha, {
        haloAlpha: 0.22,
        bodyAlpha: 0.32,
        rimAlpha: 0.58,
        nucleusAlpha: 0.65
      });
    }

    // Bottom & callout labels
    var botLabelY = cy + ringR + cellR + (L.isSmall ? 14 : 22);
    L.draw('ordered', leftCX, botLabelY, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.mfi,
      maxWidth: w * 0.44
    });

    L.draw('chronic', rightCX, botLabelY, {
      essential: true,
      primary: true,
      align: 'center',
      color: chronicCol,
      alpha: Math.max(0.4, pPcosState),
      maxWidth: w * 0.44
    });

    if (!L.isSmall && pPcosState > 0.15) {
      var missBox = L.draw('missing', w - L.padX - 4, cy - ringR - cellR - 24, {
        essential: false,
        primary: false,
        align: 'right',
        color: pal.dim,
        alpha: pPcosState,
        maxWidth: w * 0.40
      });
      if (missBox && gapMidX > 0) {
        ctx.beginPath();
        ctx.moveTo(missBox.x1 - missBox.w * 0.25, missBox.y1 + 2);
        ctx.lineTo(gapMidX, gapMidY);
        ctx.strokeStyle = rgba(pal.dim, 0.45 * pPcosState * masterAlpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  /* ==========================================================================
   * 7. CALCIUM: 3 endothelial strips + ATP pulse + mononuclear cells + traces
   * ========================================================================== */
  function renderCalcium(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);

    // ATP pulses fire regularly and peak near t=2, t=5, t=9, and t=10 (STILL)
    // Using a periodic pulse wave with period 3.0s peaking at t = 2.0, 5.0, 8.0, 11.0
    // plus sustained visibility at t >= 8.5 so t=9 and t=10 both show clear flash & trace!
    var pulsePhase = ((t - 1.25) % 3.0 + 3.0) % 3.0; // 0..3, peak around 0.75 (i.e. t=2.0, 5.0, 8.0, 11.0)
    var waveSweep = clamp(0, pulsePhase / 1.1, 1);
    var pulseEnv = Math.exp(-Math.pow((pulsePhase - 0.75) / 0.55, 2));
    if (t >= 8.4) {
      pulseEnv = Math.max(pulseEnv, 0.85);
      waveSweep = 0.65;
    }

    var topHeaderY = L.padY + 2;
    var stripAreaTop = L.padY + (L.isSmall ? 20 : 38);
    var stripAreaBot = h - L.padY - 10;
    var rowH = (stripAreaBot - stripAreaTop) / 3;

    var stripX = L.padX + (L.isSmall ? 12 : Math.round(w * 0.25));
    var traceW = Math.round(w * (L.isSmall ? 0.24 : 0.21));
    var traceX = w - L.padX - traceW;
    var stripW = Math.max(90, traceX - stripX - (L.isSmall ? 14 : 24));

    // Column headers (desktop/tablet)
    if (!L.isSmall) {
      L.draw('atp', L.padX + 6, topHeaderY, {
        essential: false,
        primary: true,
        color: pal.pcos,
        maxWidth: w * 0.16
      });
      L.draw('endothelium', stripX + stripW * 0.5, topHeaderY, {
        essential: false,
        primary: false,
        align: 'center',
        maxWidth: stripW
      });
      L.draw('signal', traceX + traceW * 0.5, topHeaderY, {
        essential: false,
        primary: false,
        align: 'center',
        color: pal.tissue,
        maxWidth: traceW + 20
      });
    }

    var rows = [
      { key: 'alone', amp: 1.0, hasCells: false, blocked: false },
      { key: 'withCells', amp: 0.22, hasCells: true, blocked: false },
      { key: 'blocked', amp: 0.90, hasCells: true, blocked: true }
    ];

    var numCobble = L.isSmall ? 6 : 8;
    var cellW = stripW / numCobble;
    var cellH = Math.min(rowH * 0.38, 28);

    // ATP vertical pulse bar sweeping across all three strips
    var pulseBarX = stripX + waveSweep * stripW;
    ctx.save();
    ctx.strokeStyle = rgba(pal.pcos, 0.55 * pulseEnv * masterAlpha);
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pulseBarX, stripAreaTop + 6);
    ctx.lineTo(pulseBarX, stripAreaBot - 6);
    ctx.stroke();
    ctx.restore();

    for (var r = 0; r < 3; r++) {
      var row = rows[r];
      var rowTop = stripAreaTop + r * rowH;
      var cy = rowTop + rowH * (L.isSmall ? 0.62 : 0.54);

      // Row caption
      if (L.isSmall) {
        L.draw(row.key, stripX, rowTop + 2, {
          essential: true,
          primary: true,
          maxWidth: w - L.padX * 2
        });
      } else {
        L.draw(row.key, L.padX + 4, cy, {
          essential: true,
          primary: true,
          valign: 'middle',
          maxWidth: stripX - L.padX - 12
        });
      }

      var flash = pulseEnv * row.amp;

      // Draw 8 cobblestone endothelial cells
      for (var c = 0; c < numCobble; c++) {
        var cx = stripX + c * cellW;
        var localWave = Math.exp(-Math.pow((c / (numCobble - 1)) - waveSweep, 2) * 4.5);
        var cellFlash = clamp(0, flash * (0.65 + 0.35 * localWave), 1);

        var pad = 1.5;
        var rx = cx + pad;
        var ry = cy - cellH * 0.5;
        var rw = cellW - pad * 2;
        var rh = cellH;

        // Cobblestone polygon (hexagonal/rounded endothelial morphology)
        drawRoundedRect(ctx, rx, ry, rw, rh, 6);
        var fillCol = mixHex(pal.surface, pal.tissue, cellFlash * 0.85);
        ctx.fillStyle = rgba(fillCol, mix(0.55, 0.92, cellFlash) * masterAlpha);
        ctx.fill();

        ctx.lineWidth = mix(1.0, 1.8, cellFlash);
        var strokeCol = mixHex(pal.pe, pal.text, cellFlash * 0.75);
        ctx.strokeStyle = rgba(strokeCol, mix(0.48, 0.96, cellFlash) * masterAlpha);
        ctx.stroke();

        // Bright flash halo & nucleus inside endothelial cell
        var nCol = mixHex(pal.pe, pal.text, cellFlash);
        ctx.beginPath();
        ctx.ellipse(cx + cellW * 0.5, cy, rw * 0.22, rh * 0.22, 0, 0, TAU);
        ctx.fillStyle = rgba(nCol, mix(0.45, 0.98, cellFlash) * masterAlpha);
        ctx.fill();
      }

      // Mononuclear cells resting on endothelial strip (rows 2 & 3)
      if (row.hasCells) {
        var monoIndices = L.isSmall ? [1, 2.5, 4, 5] : [1, 2.4, 3.8, 5.2, 6.6];
        var mR = clamp(4.5, cellH * 0.27, 7.2);
        for (var m = 0; m < monoIndices.length; m++) {
          var mx = stripX + (monoIndices[m] + 0.5) * cellW;
          var my = cy - cellH * 0.55;

          if (!row.blocked) {
            // Active mononuclear cells releasing dampening factors
            drawCell(ctx, mx, my, mR, pal.pe, 0.95 * masterAlpha, {
              haloAlpha: 0.22,
              bodyAlpha: 0.48,
              rimAlpha: 0.95
            });
          } else {
            // Muted mononuclear cells with a thin sealed outline
            drawCell(ctx, mx, my, mR * 0.92, pal.dim, 0.55 * masterAlpha, {
              haloAlpha: 0,
              bodyAlpha: 0.22,
              rimAlpha: 0.50
            });
            ctx.beginPath();
            ctx.arc(mx, my, mR + 2.4, 0, TAU);
            ctx.lineWidth = 1.25;
            ctx.strokeStyle = rgba(pal.text, 0.82 * masterAlpha);
            ctx.stroke();
          }
        }
      }

      // Right-hand Calcium signal amplitude trace beside each strip
      var tBaseY = cy + cellH * 0.42;
      var tPeakH = cellH * 1.15 * row.amp;

      // Baseline reference
      ctx.beginPath();
      ctx.moveTo(traceX, tBaseY);
      ctx.lineTo(traceX + traceW, tBaseY);
      ctx.strokeStyle = rgba(pal.dim, 0.28 * masterAlpha);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Calcium transient waveform curve
      ctx.beginPath();
      var steps = 28;
      for (var s = 0; s <= steps; s++) {
        var u = s / steps;
        var tx = traceX + u * traceW;
        // Asymmetric fast-rise, exponential-decay calcium transient shape
        var transient = 0;
        if (u > 0.18 && u < 0.88) {
          var xNorm = (u - 0.18) / 0.70;
          transient = Math.pow(xNorm * 3.2, 2) * Math.exp(-xNorm * 4.5) * 2.1;
        }
        var ty = tBaseY - transient * tPeakH * (0.45 + 0.55 * pulseEnv);
        if (s === 0) ctx.moveTo(tx, ty);
        else ctx.lineTo(tx, ty);
      }
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = rgba(row.amp > 0.5 ? pal.tissue : pal.dim, 0.95 * masterAlpha);
      ctx.stroke();
    }
  }

  /* ==========================================================================
   * 8. SUBTYPES: Sheet of ~70 endothelial cells -> 5 subtypes -> cytokine wave
   * ========================================================================== */
  var subtypesData = null;
  function getSubtypesData() {
    if (subtypesData) return subtypesData;
    var rng = makeRng(41001725);
    // 70 cells (10 cols x 7 rows in unified cobblestone sheet), assigned to 5 subtype groups (14 each)
    var groupCenters = [
      { gx: 0.19, gy: 0.36 },
      { gx: 0.50, gy: 0.31 },
      { gx: 0.81, gy: 0.36 },
      { gx: 0.33, gy: 0.70 },
      { gx: 0.67, gy: 0.70 }
    ];
    var cells = [];
    var counts = [0, 0, 0, 0, 0];
    for (var i = 0; i < 70; i++) {
      var col = i % 10;
      var row = Math.floor(i / 10);
      var sx = 0.14 + (col / 9) * 0.72 + (row % 2 === 0 ? -0.016 : 0.016);
      var sy = 0.24 + (row / 6) * 0.54;

      var g = i % 5;
      var idxInG = counts[g]++;
      var rad = Math.sqrt((idxInG + 0.4) / 14) * 0.115;
      var ang = idxInG * 2.3999632 + g * 1.1;
      var tx = groupCenters[g].gx + Math.cos(ang) * rad * 1.05;
      var ty = groupCenters[g].gy + Math.sin(ang) * rad * 0.95;

      cells.push({
        sx: sx,
        sy: sy,
        tx: tx,
        ty: ty,
        group: g,
        phase: rng() * TAU
      });
    }
    subtypesData = { cells: cells, centers: groupCenters };
    return subtypesData;
  }

  function renderSubtypes(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var data = getSubtypesData();
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var pSort = smooth(2.2, 4.6, t);
    var wavePos = clamp(0, (t - 4.7) / 2.6, 1.2); // sweeps across sheet from 4.7s to 7.3s
    var pResp = smooth(5.2, 7.4, t);

    var hues = [pal.pe, pal.tissue, pal.mfi, pal.pcos, pal.platforms];
    // Differential brightness response to TNF, IL-1B:
    // Group 0 (brighter), Group 1 (dimmer), Group 2 (brighter), Group 3 (unchanged), Group 4 (dimmer)
    var targetBrightness = [1.45, 0.34, 1.38, 0.85, 0.38];
    var targetRadiusScale = [1.22, 0.82, 1.18, 1.0, 0.84];

    var padL = L.padX + 10;
    var padT = L.padY + 28;
    var areaW = w - L.padX * 2 - 20;
    var areaH = h - L.padY * 2 - 54;

    var stride = L.isSmall ? 2 : 1;
    var baseR = clamp(4.2, Math.min(areaW, areaH) * 0.024, 7.6);

    for (var i = 0; i < data.cells.length; i += stride) {
      var c = data.cells[i];
      var nx = mix(c.sx, c.tx, pSort);
      var ny = mix(c.sy, c.ty, pSort);
      var cx = padL + nx * areaW + Math.cos(t * 0.7 + c.phase) * 1.1 * motion;
      var cy = padT + ny * areaH + Math.sin(t * 0.7 + c.phase) * 1.1 * motion;

      var col = mixHex(pal.pe, hues[c.group], pSort);
      var hitWave = smooth(nx - 0.12, nx + 0.08, wavePos);
      var bMult = mix(0.85, targetBrightness[c.group], hitWave);
      var rMult = mix(1.0, targetRadiusScale[c.group], hitWave);

      drawCell(ctx, cx, cy, baseR * rMult, col, clamp(0.18, 0.85 * bMult, 1) * masterAlpha, {
        haloAlpha: bMult > 1.1 ? 0.28 : 0.06,
        bodyAlpha: clamp(0.16, 0.36 * bMult, 0.65),
        rimAlpha: clamp(0.32, 0.78 * bMult, 1.0),
        nucleusColor: bMult > 1.15 ? pal.text : col
      });
    }

    // Wave of small cytokine dots (`cytokines`*: TNF, IL-1B) passing over the sheet
    if (wavePos > 0.02) {
      var numDots = L.isSmall ? 18 : 34;
      for (var d = 0; d < numDots; d++) {
        var bandOffset = ((d * 0.618034) % 1);
        var wy = padT + (0.12 + (d / numDots) * 0.78) * areaH + Math.sin(t * 1.6 + d) * 4 * motion;
        var frontX = wavePos <= 1.02
          ? mix(0.06, 0.94, clamp(0, wavePos - (bandOffset - 0.5) * 0.18, 1))
          : (0.12 + ((bandOffset + t * 0.06 * motion) % 0.78));
        var wx = padL + frontX * areaW;

        ctx.beginPath();
        ctx.arc(wx, wy, 2.2, 0, TAU);
        ctx.fillStyle = rgba(pal.text, 0.85 * Math.min(1, wavePos * 3) * masterAlpha);
        ctx.fill();
      }
    }

    // Labels: before*, after*, cytokines*, response
    L.draw('before', L.padX + 4, L.padY + 2, {
      essential: true,
      primary: pSort < 0.5,
      maxWidth: w * 0.48
    });

    if (pSort > 0.15) {
      var afterBox = L.draw('after', w - L.padX - 4, L.padY + 2, {
        essential: true,
        primary: true,
        align: 'right',
        color: pal.tissue,
        alpha: pSort,
        maxWidth: w * 0.44
      });
      if (wavePos > 0.05) {
        var cytoY = afterBox ? (afterBox.y1 + 4) : (L.padY + 22);
        L.draw('cytokines', w - L.padX - 4, cytoY, {
          essential: true,
          primary: true,
          align: 'right',
          color: pal.text,
          alpha: Math.min(1, wavePos * 2.5),
          maxWidth: w * 0.44
        });
      }
    }

    if (!L.isSmall && pResp > 0.1) {
      L.draw('response', w * 0.5, h - L.padY - 18, {
        essential: false,
        primary: false,
        align: 'center',
        color: pal.text,
        alpha: pResp,
        maxWidth: w * 0.8
      });
    }
  }

  /* ==========================================================================
   * Shared Placental Disc Lobule Geometry (12 organic Voronoi cotyledons)
   * Used by 9 (`cotyledons`) and 11 (`longitudinal`)
   * ========================================================================== */
  var placentaDiscData = null;
  function getPlacentaDiscData() {
    if (placentaDiscData) return placentaDiscData;
    // 12 well-distributed cotyledon seed points inside unit circle (radius 1)
    var seeds = [
      { x: -0.28, y: -0.24, perf: [0.55, 0.72, 0.88], mineral: false }, // 0
      { x:  0.26, y: -0.22, perf: [0.22, 0.20, 0.18], mineral: true  }, // 1 (low perf, mineralized; injured in longitudinal)
      { x: -0.24, y:  0.26, perf: [0.60, 0.75, 0.92], mineral: false }, // 2
      { x:  0.26, y:  0.25, perf: [0.48, 0.64, 0.80], mineral: false }, // 3
      { x:  0.00, y: -0.72, perf: [0.52, 0.68, 0.84], mineral: false }, // 4
      { x:  0.64, y: -0.45, perf: [0.58, 0.70, 0.85], mineral: false }, // 5
      { x:  0.74, y:  0.14, perf: [0.18, 0.16, 0.14], mineral: true  }, // 6 (low perf, mineralized)
      { x:  0.46, y:  0.66, perf: [0.16, 0.15, 0.12], mineral: true  }, // 7 (low perf, mineralized)
      { x: -0.14, y:  0.74, perf: [0.64, 0.78, 0.94], mineral: false }, // 8
      { x: -0.68, y:  0.44, perf: [0.50, 0.66, 0.82], mineral: false }, // 9
      { x: -0.74, y: -0.16, perf: [0.56, 0.74, 0.90], mineral: false }, // 10
      { x: -0.52, y: -0.62, perf: [0.46, 0.62, 0.78], mineral: false }  // 11
    ];

    // Clip Voronoi cell of each seed against all other seeds and against a 28-sided disc boundary
    function clipPoly(poly, nx, ny, c) {
      var out = [];
      var len = poly.length;
      for (var i = 0; i < len; i++) {
        var a = poly[i];
        var b = poly[(i + 1) % len];
        var da = a[0] * nx + a[1] * ny - c;
        var db = b[0] * nx + b[1] * ny - c;
        if (da <= 0) out.push(a);
        if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
          var u = da / (da - db);
          out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
        }
      }
      return out;
    }

    var baseCircle = [];
    var sides = 28;
    for (var s = 0; s < sides; s++) {
      var ang = (s / sides) * TAU;
      var r = 0.96 + Math.sin(ang * 3) * 0.025;
      baseCircle.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }

    var lobules = [];
    for (var i = 0; i < seeds.length; i++) {
      var poly = baseCircle.slice();
      var si = seeds[i];
      for (var j = 0; j < seeds.length; j++) {
        if (i === j) continue;
        var sj = seeds[j];
        var dx = sj.x - si.x;
        var dy = sj.y - si.y;
        var len = Math.sqrt(dx * dx + dy * dy);
        var nx = dx / len;
        var ny = dy / len;
        // Leave a narrow inter-cotyledonary septum gap (0.032)
        var midX = (si.x + sj.x) * 0.5 - nx * 0.032;
        var midY = (si.y + sj.y) * 0.5 - ny * 0.032;
        var c = midX * nx + midY * ny;
        poly = clipPoly(poly, nx, ny, c);
      }
      // Compute centroid
      var cx = 0;
      var cy = 0;
      for (var k = 0; k < poly.length; k++) {
        cx += poly[k][0];
        cy += poly[k][1];
      }
      cx /= Math.max(1, poly.length);
      cy /= Math.max(1, poly.length);
      lobules.push({
        poly: poly,
        cx: cx,
        cy: cy,
        perf: si.perf,
        mineral: si.mineral
      });
    }
    placentaDiscData = lobules;
    return placentaDiscData;
  }

  function traceRoundedLobule(ctx, cx, cy, R, poly) {
    var n = poly.length;
    if (n < 3) return;
    ctx.beginPath();
    for (var i = 0; i < n; i++) {
      var prev = poly[(i - 1 + n) % n];
      var curr = poly[i];
      var next = poly[(i + 1) % n];
      var x0 = cx + mix(curr[0], prev[0], 0.25) * R;
      var y0 = cy + mix(curr[1], prev[1], 0.25) * R;
      var xc = cx + curr[0] * R;
      var yc = cy + curr[1] * R;
      var x1 = cx + mix(curr[0], next[0], 0.25) * R;
      var y1 = cy + mix(curr[1], next[1], 0.25) * R;
      if (i === 0) ctx.moveTo(x0, y0);
      else ctx.lineTo(x0, y0);
      ctx.quadraticCurveTo(xc, yc, x1, y1);
    }
    ctx.closePath();
  }

  /* ==========================================================================
   * 9. COTYLEDONS: MRI perfusion disc (3 beats) matched to 12 histology tiles
   * ========================================================================== */
  function renderCotyledons(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var lobules = getPlacentaDiscData();

    // Three successive beats of MRI perfusion: beat 0 (t=0.5..2.0), beat 1 (t=2.0..3.6), beat 2 (t>=3.6)
    var b1 = smooth(0.4, 1.4, t);
    var b2 = smooth(2.0, 3.1, t);
    var b3 = smooth(3.6, 4.7, t);
    var pLines = smooth(4.4, 6.6, t);

    var discCX = w * 0.26;
    var discCY = h * 0.48;
    var discR = Math.min(w * 0.18, h * 0.28);

    // Titles
    L.draw('mri', discCX, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.theme,
      maxWidth: w * 0.45
    });

    var gridX = w * 0.54;
    var gridW = w - L.padX - gridX - 4;
    L.draw('histology', gridX + gridW * 0.5, L.padY + 2, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.maternal,
      maxWidth: gridW + 10
    });

    // Two-ended perfusion colour helper: low = deep dark slate, high = luminous cyan -> warm amber
    var lowHex = '#1B253B';
    var midHex = pal.theme; // #4CC9F0
    var highHex = pal.pcos; // #FFB547
    function perfColor(v) {
      if (v < 0.5) return mixHex(lowHex, midHex, v * 2);
      return mixHex(midHex, highHex, (v - 0.5) * 2);
    }

    // Draw placental disc outline
    ctx.beginPath();
    ctx.arc(discCX, discCY, discR * 1.04, 0, TAU);
    ctx.strokeStyle = rgba(pal.dim, 0.32 * masterAlpha);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Draw 12 lobules on left
    for (var i = 0; i < lobules.length; i++) {
      var lob = lobules[i];
      var pVal = lob.perf[0] * b1;
      if (b2 > 0) pVal = mix(pVal, lob.perf[1], b2);
      if (b3 > 0) pVal = mix(pVal, lob.perf[2], b3);

      var lCol = perfColor(pVal);
      traceRoundedLobule(ctx, discCX, discCY, discR, lob.poly);
      ctx.fillStyle = rgba(lCol, mix(0.65, 0.88, pVal) * masterAlpha);
      ctx.fill();
      ctx.lineWidth = lob.mineral ? 1.4 : 1.0;
      ctx.strokeStyle = rgba(lob.mineral ? pal.text : pal.theme, (lob.mineral ? 0.65 : 0.45) * masterAlpha);
      ctx.stroke();
    }

    // Three beat indicator dots next to the disc
    for (var bt = 0; bt < 3; bt++) {
      var btActive = bt === 0 ? b1 : (bt === 1 ? b2 : b3);
      ctx.beginPath();
      ctx.arc(discCX - 14 + bt * 14, discCY - discR - 14, 3.2, 0, TAU);
      ctx.fillStyle = rgba(pal.theme, mix(0.22, 0.95, btActive) * masterAlpha);
      ctx.fill();
    }

    // Two-ended perfusion scale below left disc (`low`, `high`)
    var scaleY = discCY + discR + (L.isSmall ? 16 : 22);
    var scaleW = discR * 1.5;
    var scaleX = discCX - scaleW * 0.5;
    var scaleSteps = 16;
    for (var sc = 0; sc < scaleSteps; sc++) {
      var sv = sc / (scaleSteps - 1);
      ctx.fillStyle = rgba(perfColor(sv), 0.85 * masterAlpha);
      ctx.fillRect(scaleX + sc * (scaleW / scaleSteps), scaleY, (scaleW / scaleSteps) + 0.5, 6);
    }
    if (!L.isSmall) {
      L.draw('low', scaleX, scaleY + 10, {
        essential: false,
        primary: false,
        align: 'left',
        maxWidth: 95
      });
      L.draw('high', scaleX + scaleW, scaleY + 10, {
        essential: false,
        primary: false,
        align: 'right',
        maxWidth: 95
      });
    }

    // Right side: 12 matching histology tiles (4 cols x 3 rows) with pink-violet H&E texture
    var cols = 4;
    var rows = 3;
    var gridH = Math.min(discR * 1.75, h * 0.50);
    var gridTop = discCY - gridH * 0.5;
    var gap = L.isSmall ? 5 : 8;
    var tileW = (gridW - gap * (cols - 1)) / cols;
    var tileH = (gridH - gap * (rows - 1)) / rows;

    var mineralTileX = 0;
    var mineralTileY = 0;

    for (var k = 0; k < lobules.length; k++) {
      var lb = lobules[k];
      var tc = k % cols;
      var tr = Math.floor(k / cols);
      var tx = gridX + tc * (tileW + gap);
      var ty = gridTop + tr * (tileH + gap);

      // Thin line joining each lobule to its histology tile
      if (pLines > 0.02) {
        var lx0 = discCX + lb.cx * discR;
        var ly0 = discCY + lb.cy * discR;
        var lx1 = tx + tileW * 0.5;
        var ly1 = ty + tileH * 0.5;
        var curX = mix(lx0, lx1, pLines);
        var curY = mix(ly0, ly1, pLines);

        ctx.beginPath();
        ctx.moveTo(lx0, ly0);
        ctx.quadraticCurveTo((lx0 + lx1) * 0.5, ly0 - (lb.mineral ? 14 : 6), curX, curY);
        ctx.lineWidth = lb.mineral ? 1.3 : 0.75;
        ctx.strokeStyle = rgba(lb.mineral ? pal.text : pal.dim, (lb.mineral ? 0.62 : 0.20) * pLines * masterAlpha);
        ctx.stroke();
      }

      // Histology tile (pink-violet H&E tissue texture)
      drawRoundedRect(ctx, tx, ty, tileW, tileH, 5);
      var hCol = mixHex(pal.maternal, pal.platforms, 0.45 + (k % 3) * 0.12);
      ctx.fillStyle = rgba(hCol, 0.30 * masterAlpha);
      ctx.fill();
      ctx.lineWidth = lb.mineral ? 1.35 : 0.9;
      ctx.strokeStyle = rgba(lb.mineral ? pal.text : pal.maternal, (lb.mineral ? 0.85 : 0.48) * masterAlpha);
      ctx.stroke();

      // Internal H&E villous stroma texture whorls
      ctx.beginPath();
      ctx.arc(tx + tileW * 0.38, ty + tileH * 0.48, Math.min(tileW, tileH) * 0.24, 0, TAU);
      ctx.arc(tx + tileW * 0.68, ty + tileH * 0.56, Math.min(tileW, tileH) * 0.18, 0, TAU);
      ctx.fillStyle = rgba(pal.maternal, 0.22 * masterAlpha);
      ctx.fill();

      // Bright white stromal mineralization specks in the low-perfusion tiles!
      if (lb.mineral) {
        if (k === 7) {
          mineralTileX = tx + tileW * 0.5;
          mineralTileY = ty + tileH;
        }
        var specks = [
          [0.24, 0.30], [0.45, 0.26], [0.68, 0.34], [0.32, 0.55],
          [0.54, 0.52], [0.76, 0.62], [0.28, 0.76], [0.58, 0.75], [0.42, 0.42]
        ];
        for (var sp = 0; sp < specks.length; sp++) {
          var sx = tx + specks[sp][0] * tileW;
          var sy = ty + specks[sp][1] * tileH;
          ctx.beginPath();
          ctx.arc(sx, sy, L.isSmall ? 1.4 : 1.9, 0, TAU);
          ctx.fillStyle = rgba(pal.text, 0.98 * masterAlpha);
          ctx.fill();
        }
      }
    }

    // Stromal mineralization label (`mineral`*) pointing to mineralized tile
    var minBox = L.draw('mineral', gridX + gridW * 0.5, gridTop + gridH + (L.isSmall ? 12 : 18), {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.text,
      maxWidth: gridW + 16
    });
    if (minBox && mineralTileX > 0) {
      ctx.beginPath();
      ctx.moveTo(minBox.x0 + minBox.w * 0.5, minBox.y0 - 2);
      ctx.lineTo(mineralTileX, mineralTileY + 2);
      ctx.strokeStyle = rgba(pal.text, 0.65 * masterAlpha);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
  }

  /* ==========================================================================
   * 10. MCP1: Two placental villus cross-sections (Saline vs MCP-1 treated)
   * ========================================================================== */
  var mcp1Data = null;
  function getMcp1Data() {
    if (mcp1Data) return mcp1Data;
    var rng = makeRng(40738045);
    // 22 mineral specks in the villous stroma
    var specks = [];
    for (var i = 0; i < 22; i++) {
      var a = i * 2.3999632 + (rng() - 0.5) * 0.2;
      var r = Math.sqrt((i + 0.5) / 22) * 0.68;
      specks.push({
        dx: Math.cos(a) * r,
        dy: Math.sin(a) * r,
        fadeOrder: rng(),
        size: 1.8 + rng() * 1.3
      });
    }
    // 15 leukocytes in Treated villus that gather into 3 focal clusters
    var clusterTargets = [
      { cx: -0.26, cy: -0.18 },
      { cx:  0.28, cy: -0.12 },
      { cx:  0.02, cy:  0.30 }
    ];
    var leukocytes = [];
    for (var j = 0; j < 15; j++) {
      var cIdx = j % 3;
      var sa = (j / 15) * TAU;
      var sr = 0.58 + (rng() - 0.5) * 0.14;
      var ta = (j * 2.1);
      var tr = 0.06 + (j % 5) * 0.032;
      leukocytes.push({
        sx: Math.cos(sa) * sr,
        sy: Math.sin(sa) * sr,
        tx: clusterTargets[cIdx].cx + Math.cos(ta) * tr,
        ty: clusterTargets[cIdx].cy + Math.sin(ta) * tr,
        phase: rng() * TAU
      });
    }
    // 24 chemokine dots diffusing inward
    var chemokines = [];
    for (var k = 0; k < 24; k++) {
      var ca = (k / 24) * TAU + rng() * 0.2;
      chemokines.push({
        angle: ca,
        rOuter: 0.92 + rng() * 0.24,
        rInner: 0.14 + rng() * 0.52,
        phase: rng() * TAU
      });
    }
    mcp1Data = { specks: specks, leukocytes: leukocytes, chemokines: chemokines };
    return mcp1Data;
  }

  function traceVillusContour(ctx, cx, cy, R) {
    var pts = 48;
    ctx.beginPath();
    for (var i = 0; i <= pts; i++) {
      var a = (i / pts) * TAU;
      var r = R * (1 + 0.055 * Math.sin(a * 5 + 0.6) + 0.03 * Math.cos(a * 3));
      var x = cx + Math.cos(a) * r;
      var y = cy + Math.sin(a) * r * 0.92;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function renderMcp1(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var data = getMcp1Data();
    var motion = (env && env.reducedMotion) ? 0 : 1;

    var pChem = smooth(0.8, 3.0, t);
    var pGather = smooth(2.6, 5.4, t);
    var pClear = smooth(4.0, 7.2, t);

    var leftCX = w * 0.26;
    var rightCX = w * 0.74;
    var cy = h * 0.49;
    var vR = Math.min(w * 0.175, h * 0.275);

    // Headers: saline*, treated*
    L.draw('saline', leftCX, L.padY + 4, {
      essential: true,
      primary: true,
      align: 'center',
      maxWidth: w * 0.42
    });
    L.draw('treated', rightCX, L.padY + 4, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.theme,
      maxWidth: w * 0.42
    });

    function drawVillusBase(cx) {
      // Syncytiotrophoblast outer double-layer outline + villous stroma inside
      traceVillusContour(ctx, cx, cy, vR);
      ctx.fillStyle = rgba(pal.maternal, 0.08 * masterAlpha);
      ctx.fill();
      ctx.lineWidth = 2.0;
      ctx.strokeStyle = rgba(pal.maternal, 0.62 * masterAlpha);
      ctx.stroke();

      traceVillusContour(ctx, cx, cy, vR * 0.91);
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = rgba(pal.maternal, 0.30 * masterAlpha);
      ctx.stroke();
    }

    drawVillusBase(leftCX);
    drawVillusBase(rightCX);

    // 1. Left villus (`saline`*): scattered bright mineral specks in the stroma
    for (var i = 0; i < data.specks.length; i++) {
      var sp = data.specks[i];
      var sx1 = leftCX + sp.dx * vR;
      var sy1 = cy + sp.dy * vR * 0.92;
      ctx.beginPath();
      ctx.arc(sx1, sy1, sp.size, 0, TAU);
      ctx.fillStyle = rgba(pal.text, 0.95 * masterAlpha);
      ctx.fill();

      // 2. Right villus (`treated`*): mineral specks fade until few remain
      var keepSpeck = i % 4 === 0;
      var fadeProgress = keepSpeck ? 0 : smooth(sp.fadeOrder * 0.45, sp.fadeOrder * 0.45 + 0.50, pClear);
      var spAlpha = 0.95 * (1 - fadeProgress);
      if (spAlpha > 0.03) {
        var sx2 = rightCX + sp.dx * vR;
        var sy2 = cy + sp.dy * vR * 0.92;
        ctx.beginPath();
        ctx.arc(sx2, sy2, sp.size * (1 - fadeProgress * 0.4), 0, TAU);
        ctx.fillStyle = rgba(pal.text, spAlpha * masterAlpha);
        ctx.fill();
      }
    }

    // Chemokine dots (`chemokine`) diffusing into right villus
    if (pChem > 0.02) {
      var chemStride = L.isSmall ? 2 : 1;
      for (var k = 0; k < data.chemokines.length; k += chemStride) {
        var ck = data.chemokines[k];
        var curRad = mix(ck.rOuter, ck.rInner, pChem) * vR;
        var ca = ck.angle + Math.sin(t * 0.8 + ck.phase) * 0.05 * motion;
        var kx = rightCX + Math.cos(ca) * curRad;
        var ky = cy + Math.sin(ca) * curRad * 0.92;
        ctx.beginPath();
        ctx.arc(kx, ky, 2.0, 0, TAU);
        ctx.fillStyle = rgba(pal.pcos, 0.84 * pChem * masterAlpha);
        ctx.fill();
      }
    }

    // Leukocytes gathering into clusters (`leukocytes`*) inside right villus
    var leukR = clamp(4.2, vR * 0.085, 7.2);
    var leukCount = L.isSmall ? 10 : data.leukocytes.length;
    for (var j = 0; j < leukCount; j++) {
      var lk = data.leukocytes[j];
      var lx = rightCX + mix(lk.sx, lk.tx, pGather) * vR + Math.cos(t * 0.7 + lk.phase) * 1.0 * motion;
      var ly = cy + mix(lk.sy, lk.ty, pGather) * vR * 0.92 + Math.sin(t * 0.7 + lk.phase) * 1.0 * motion;
      drawCell(ctx, lx, ly, leukR, pal.theme, mix(0.45, 0.96, pGather) * masterAlpha, {
        haloAlpha: 0.20 * pGather,
        bodyAlpha: 0.44,
        rimAlpha: 0.92
      });
    }

    // Labels: mineral*, leukocytes*, villus, chemokine
    var botY = cy + vR + (L.isSmall ? 12 : 18);
    L.draw('mineral', leftCX, botY, {
      essential: true,
      primary: true,
      align: 'center',
      color: pal.text,
      maxWidth: w * 0.42
    });

    if (pGather > 0.15) {
      L.draw('leukocytes', rightCX, botY, {
        essential: true,
        primary: true,
        align: 'center',
        color: pal.theme,
        alpha: pGather,
        maxWidth: w * 0.42
      });
    }

    if (!L.isSmall) {
      var vBox = L.draw('villus', leftCX - vR * 0.5, cy - vR - 22, {
        essential: false,
        primary: false,
        align: 'center',
        color: pal.maternal,
        maxWidth: w * 0.32
      });
      if (vBox) {
        ctx.beginPath();
        ctx.moveTo(vBox.x0 + vBox.w * 0.5, vBox.y1 + 2);
        ctx.lineTo(leftCX - vR * 0.45, cy - vR * 0.86);
        ctx.strokeStyle = rgba(pal.maternal, 0.45 * masterAlpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (pChem > 0.15) {
        L.draw('chemokine', rightCX + vR * 0.55, cy - vR - 22, {
          essential: false,
          primary: false,
          align: 'center',
          color: pal.pcos,
          alpha: pChem,
          maxWidth: w * 0.30
        });
      }
    }
  }

  /* ==========================================================================
   * 11. LONGITUDINAL: Three placental discs (t1, t2, t3) + injection + injured lobule
   * ========================================================================== */
  function renderLongitudinal(ctx, w, h, t, env, pal, masterAlpha) {
    var L = createLabeler(ctx, w, h, env, pal, masterAlpha);
    var lobules = getPlacentaDiscData();

    var pD1 = smooth(0.2, 1.6, t);
    var pInj = smooth(1.0, 2.1, t);
    var pD2 = smooth(2.6, 4.6, t);
    var pD3 = smooth(4.8, 6.8, t);

    var discR = Math.min(w * 0.125, h * 0.21);
    var cy = h * 0.47;
    var cxs = [w * 0.19, w * 0.50, w * 0.81];
    var tKeys = ['t1', 't2', 't3'];
    var pDiscs = [pD1, pD2, pD3];
    var injuredIdx = 1; // upper-right lobule struck by fibrin sealant injection

    // Contrast perfusion colour scale (`flow`)
    var lowFlowHex = '#1A1330';
    var midFlowHex = pal.theme;  // #B69CFF
    var hiFlowHex = pal.tissue;  // #4CC9F0
    function flowCol(v) {
      if (v < 0.55) return mixHex(lowFlowHex, midFlowHex, v / 0.55);
      return mixHex(midFlowHex, hiFlowHex, (v - 0.55) / 0.45);
    }

    // Draw the three placental discs (t1*, t2*, t3*)
    for (var d = 0; d < 3; d++) {
      var dcx = cxs[d];
      var pFill = pDiscs[d];

      L.draw(tKeys[d], dcx, cy - discR - (L.isSmall ? 24 : 30), {
        essential: true,
        primary: true,
        align: 'center',
        maxWidth: w * 0.28
      });

      ctx.beginPath();
      ctx.arc(dcx, cy, discR * 1.04, 0, TAU);
      ctx.strokeStyle = rgba(pal.dim, 0.30 * masterAlpha);
      ctx.lineWidth = 1.1;
      ctx.stroke();

      for (var i = 0; i < lobules.length; i++) {
        var lob = lobules[i];
        var isTarget = (i === injuredIdx);
        // Baseline contrast perfusion at Day 100 is healthy for all lobules (including target)
        var baseFlow = 0.62 + ((i * 3) % 5) * 0.07;
        if (d > 0 && isTarget) {
          // After injection on day 101, the injured lobule has markedly altered/reduced perfusion in t2 and t3
          baseFlow = d === 1 ? 0.12 : 0.08;
        } else if (d > 0) {
          baseFlow = Math.min(0.95, baseFlow + d * 0.06);
        }

        var curFlow = baseFlow * pFill;
        var fCol = (d > 0 && isTarget) ? mixHex(lowFlowHex, pal.pe, 0.28) : flowCol(curFlow);

        traceRoundedLobule(ctx, dcx, cy, discR, lob.poly);
        ctx.fillStyle = rgba(fCol, mix(0.35, 0.88, pFill) * masterAlpha);
        ctx.fill();

        ctx.lineWidth = (d > 0 && isTarget) ? 1.7 : 0.9;
        var rimHex = (d > 0 && isTarget) ? pal.pe : pal.theme;
        ctx.strokeStyle = rgba(rimHex, ((d > 0 && isTarget) ? 0.95 : 0.48) * masterAlpha);
        ctx.stroke();
      }
    }

    // Thin longitudinal tracking lines connecting the same lobules across t1 -> t2 -> t3 (drawn over discs)
    var trackedIndices = [injuredIdx, 4, 8];
    for (var tr = 0; tr < trackedIndices.length; tr++) {
      var idx = trackedIndices[tr];
      var lb = lobules[idx];
      var isInj = idx === injuredIdx;

      if (pD2 > 0.1) {
        var x1 = cxs[0] + lb.cx * discR;
        var y1 = cy + lb.cy * discR;
        var x2 = cxs[1] + lb.cx * discR;
        var y2 = cy + lb.cy * discR;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo((x1 + x2) * 0.5, y1 + (isInj ? -16 : 12), mix(x1, x2, pD2), mix(y1, y2, pD2));
        ctx.lineWidth = isInj ? 1.6 : 1.0;
        ctx.strokeStyle = rgba(isInj ? pal.pe : pal.text, (isInj ? 0.88 : 0.42) * pD2 * masterAlpha);
        ctx.stroke();
      }
      if (pD3 > 0.1) {
        var x2b = cxs[1] + lb.cx * discR;
        var y2b = cy + lb.cy * discR;
        var x3 = cxs[2] + lb.cx * discR;
        var y3 = cy + lb.cy * discR;
        ctx.beginPath();
        ctx.moveTo(x2b, y2b);
        ctx.quadraticCurveTo((x2b + x3) * 0.5, y2b + (isInj ? -16 : 12), mix(x2b, x3, pD3), mix(y2b, y3, pD3));
        ctx.lineWidth = isInj ? 1.6 : 1.0;
        ctx.strokeStyle = rgba(isInj ? pal.pe : pal.text, (isInj ? 0.88 : 0.42) * pD3 * masterAlpha);
        ctx.stroke();
      }
    }

    // Fibrin sealant injection marker (`injection`*) striking the target lobule between Disc 1 and Disc 2
    if (pInj > 0.05) {
      var targetLob = lobules[injuredIdx];
      var midInjX = (cxs[0] + cxs[1]) * 0.5;
      var strikeX = cxs[1] + targetLob.cx * discR;
      var strikeY = cy + targetLob.cy * discR;
      var originX = midInjX - 10;
      var originY = cy - discR - (L.isSmall ? 34 : 44);

      var tipX = mix(originX, strikeX, pInj);
      var tipY = mix(originY, strikeY, pInj);

      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(tipX, tipY);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = rgba(pal.pe, 0.95 * pInj * masterAlpha);
      ctx.stroke();

      // Focal strike ring at target lobule
      ctx.beginPath();
      ctx.arc(tipX, tipY, 3.8, 0, TAU);
      ctx.fillStyle = rgba(pal.pe, 0.98 * pInj * masterAlpha);
      ctx.fill();

      L.draw('injection', midInjX, L.padY + 2, {
        essential: true,
        primary: true,
        align: 'center',
        color: pal.pe,
        alpha: pInj,
        maxWidth: w * 0.58
      });
    }

    // Secondary labels on w >= 420: domain, flow, injured
    if (!L.isSmall) {
      var botY = cy + discR + 24;
      L.draw('domain', cxs[0] + 16, botY, {
        essential: false,
        primary: false,
        align: 'center',
        maxWidth: w * 0.34
      });

      // Perfusion contrast scale bar (`flow`)
      var scW = 70;
      var scX = cxs[1] - scW * 0.5;
      var scY = botY + 3;
      for (var s = 0; s < 14; s++) {
        var sv = s / 13;
        ctx.fillStyle = rgba(flowCol(sv), 0.85 * masterAlpha);
        ctx.fillRect(scX + s * (scW / 14), scY, (scW / 14) + 0.5, 6);
      }
      L.draw('flow', cxs[1], scY + 10, {
        essential: false,
        primary: false,
        align: 'center',
        maxWidth: 110
      });

      if (pD2 > 0.3) {
        var injLob = lobules[injuredIdx];
        var injBox = L.draw('injured', cxs[2], botY, {
          essential: false,
          primary: true,
          align: 'center',
          color: pal.pe,
          alpha: pD2,
          maxWidth: w * 0.28
        });
        if (injBox) {
          ctx.beginPath();
          ctx.moveTo(injBox.x0 + injBox.w * 0.5, injBox.y0 - 2);
          ctx.lineTo(cxs[2] + injLob.cx * discR, cy + injLob.cy * discR + 6);
          ctx.strokeStyle = rgba(pal.pe, 0.55 * pD2 * masterAlpha);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  /* ==========================================================================
   * Wrapper factory: attaches .still and .period, handles loop cross-fade
   * ========================================================================== */
  function makeVignette(renderFn) {
    function draw(ctx, w, h, t, env) {
      if (!ctx || !(w > 0) || !(h > 0)) return;
      var pal = resolvePalette(env);
      var time = (typeof t === 'number' && !isNaN(t) && t >= 0) ? t : STILL;

      if (env && env.reducedMotion) {
        ctx.save();
        renderFn(ctx, w, h, STILL, env, pal, 1);
        ctx.restore();
        return;
      }

      var lt = time % PERIOD;
      var fadeStart = PERIOD - 0.8;
      ctx.save();
      if (lt > fadeStart) {
        var fade = smooth(fadeStart, PERIOD, lt);
        renderFn(ctx, w, h, lt, env, pal, 1 - fade);
        renderFn(ctx, w, h, fade * 0.35, env, pal, fade);
      } else {
        renderFn(ctx, w, h, lt, env, pal, 1);
      }
      ctx.restore();
    }
    draw.still = STILL;
    draw.period = PERIOD;
    return draw;
  }

  api.vignettes = {
    ilc: makeVignette(renderIlc),
    tcell: makeVignette(renderTcell),
    sivs: makeVignette(renderSivs),
    dnk: makeVignette(renderDnk),
    compartments: makeVignette(renderCompartments),
    signalling: makeVignette(renderSignalling),
    calcium: makeVignette(renderCalcium),
    subtypes: makeVignette(renderSubtypes),
    cotyledons: makeVignette(renderCotyledons),
    mcp1: makeVignette(renderMcp1),
    longitudinal: makeVignette(renderLongitudinal)
  };
})(typeof window !== 'undefined' ? window : globalThis);
