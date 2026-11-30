(function (root) {
  'use strict';

  var ExpLab = root.ExpLab = root.ExpLab || {};

  /* ==========================================================================
   * Designer-tunable art direction constants
   * ========================================================================== */

  /* Maternal-Fetal Interface field ('interface'): tissue & placental villi */
  var INTERFACE_VILLI_HEIGHT_MUL = 3.05;   /* Upward push of fetal villous fingers (multiples of field.amp) */
  var INTERFACE_CRYPT_DEPTH_MUL  = 0.86;   /* Downward dip of maternal crypts between fingers (multiples of field.amp) */
  var INTERFACE_SEAM_FRACTION    = 0.19;   /* Share of cells concentrated along the glowing boundary seam */
  var INTERFACE_SEAM_BOOST       = 1.38;   /* Luminance boost along the touching boundary seam */
  var INTERFACE_CROSS_FRACTION   = 0.048;  /* Share of cells visibly migrating across the boundary */
  var INTERFACE_BOKEH_FRACTION   = 0.074;  /* Share of large, very soft out-of-focus depth discs */
  var INTERFACE_MEDIUM_FRACTION  = 0.34;   /* Share of medium tissue cells (remainder are small bright nuclei) */
  var INTERFACE_NUCLEUS_MIN_SIZE = 3.2;    /* Small bright nucleus minimum diameter (CSS px) */
  var INTERFACE_NUCLEUS_MAX_SIZE = 6.6;    /* Small bright nucleus maximum diameter (CSS px) */
  var INTERFACE_MEDIUM_MIN_SIZE  = 10.0;   /* Medium cell minimum diameter (CSS px) */
  var INTERFACE_MEDIUM_MAX_SIZE  = 19.5;   /* Medium cell maximum diameter (CSS px) */
  var INTERFACE_BOKEH_MIN_SIZE   = 28.0;   /* Out-of-focus soft disc minimum diameter (CSS px) */
  var INTERFACE_BOKEH_MAX_SIZE   = 52.0;   /* Out-of-focus soft disc maximum diameter (CSS px) */
  var INTERFACE_BRIGHTNESS       = 1.28;   /* Global alpha scale for the interface tissue scene */
  var INTERFACE_TEXT_DIM_FACTOR  = 0.38;   /* Gentle spatial dimming behind the left headline zone */
  var INTERFACE_RIGHT_BIAS       = 0.57;   /* Fraction of interface particles placed on the right spectacle half */

  /* Node halos (themes, people, collaborators, alumni, papers) */
  var HALO_THEME_WEIGHT          = 4.8;    /* Base particle budget weight for research theme nodes */
  var HALO_PERSON_WEIGHT         = 1.35;   /* Base particle budget weight for lab member nodes */
  var HALO_COLLAB_WEIGHT         = 1.12;   /* Base particle budget weight for collaborator nodes */
  var HALO_ALUMNI_WEIGHT         = 0.96;   /* Base particle budget weight for alumni nodes */
  var HALO_PAPER_WEIGHT          = 0.42;   /* Low base particle weight for small publication timeline dots */
  var HALO_RING_OFFSET           = 3.0;    /* Radial clearance outside node radius r for inner luminous ring (CSS px) */
  var HALO_THEME_ALPHA           = 0.44;   /* Base alpha of theme halo ring sprites */
  var HALO_NODE_ALPHA            = 0.31;   /* Base alpha of person/collaborator/alumni halo ring sprites */
  var HALO_PAPER_ALPHA           = 0.52;   /* Base alpha of tight publication dot halo sprites */
  var HALO_DIM_THRESHOLD         = 0.18;   /* Node alpha threshold below which dimmed focus nodes are suppressed */
  var HALO_DIM_SUPPRESSION       = 0.08;   /* Multiplier applied to dimmed nodes (alpha ~0.12 stays nearly invisible) */

  /* Link streams & travelling beads */
  var LINK_BUDGET_RATIO          = 0.42;   /* Share of total particle budget allocated to active link streams */
  var NODE_BUDGET_RATIO          = 0.48;   /* Share of total particle budget allocated to node halos */
  var LINK_BEAD_FRACTION         = 0.30;   /* Share of link particles acting as brighter travelling beads */
  var LINK_THREAD_ALPHA          = 0.36;   /* Base alpha of continuous glowing thread particles */
  var LINK_BEAD_ALPHA            = 0.78;   /* Base alpha of brighter travelling bead particles */
  var LINK_THREAD_SPEED          = 0.042;  /* Steady drift speed of continuous thread filament */
  var LINK_BEAD_SPEED            = 0.145;  /* Travel speed of bright beads along the Bezier curve */
  var LINK_DIM_THRESHOLD         = 0.16;   /* Link alpha threshold below which dimmed links (0.06..0.12) are suppressed */
  var LINK_DIM_SUPPRESSION       = 0.07;   /* Multiplier applied to dimmed links so lit subgraph stands out */

  /* Ambient dust & field.quiet dimming */
  var DUST_BOKEH_FRACTION        = 0.068;  /* Share of ambient dust rendered as large soft out-of-focus motes */
  var DUST_MEDIUM_FRACTION       = 0.18;   /* Share of medium drifting ambient motes */
  var DUST_BOKEH_MIN_SIZE        = 15.0;   /* Large soft ambient dust mote minimum diameter (CSS px) */
  var DUST_BOKEH_MAX_SIZE        = 34.0;   /* Large soft ambient dust mote maximum diameter (CSS px) */
  var DUST_ALPHA_SCALE           = 0.94;   /* Overall quiet ambient dust brightness scale */
  var QUIET_RESIDUAL_BRIGHTNESS  = 0.12;   /* Target brightness inside field.quiet rectangles (~12%) */
  var QUIET_DIM_AMOUNT           = 1.0 - QUIET_RESIDUAL_BRIGHTNESS;

  /*
   * Placental villi lobes: 5 well-separated rounded finger-like fetal projections
   * pushing upward into the maternal population, with clear U-shaped maternal crypts between them.
   */
  var VILLI_LOBES = [
    { cx: 0.10, w: 0.046, h: 0.60, lean:  0.09 },
    { cx: 0.29, w: 0.050, h: 0.74, lean: -0.11 },
    { cx: 0.49, w: 0.053, h: 0.88, lean:  0.12 },
    { cx: 0.69, w: 0.056, h: 1.00, lean: -0.10 },
    { cx: 0.87, w: 0.049, h: 0.86, lean:  0.08 }
  ];

  /* Maternal intervillous crypt centers (the spaces dipping down between the fetal villi fingers) */
  var MATERNAL_CRYPTS = [0.02, 0.195, 0.39, 0.59, 0.785, 0.965];

  var VERTEX_SHADER_SRC = [
    'precision highp float;',
    'attribute vec4 a_seed;',
    'attribute vec4 a_posA;',
    'attribute vec4 a_auxA;',
    'attribute vec4 a_colA;',
    'attribute vec4 a_posB;',
    'attribute vec4 a_auxB;',
    'attribute vec4 a_colB;',
    'uniform vec2 u_resolution;',
    'uniform float u_dpr;',
    'uniform float u_mix;',
    'uniform float u_time;',
    'uniform float u_reducedMotion;',
    'uniform float u_textDim;',
    'uniform vec4 u_quiet0;',
    'uniform vec4 u_quiet1;',
    'uniform vec2 u_quietStrength;',
    'varying vec4 v_color;',
    'varying float v_core;',
    '',
    'float quietBoxMask(vec2 p, vec4 rect) {',
    '  if (rect.z <= 0.5 || rect.w <= 0.5) {',
    '    return 0.0;',
    '  }',
    '  vec2 d = abs(p - rect.xy) - rect.zw;',
    '  float boxDist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);',
    '  return 1.0 - smoothstep(-8.0, 16.0, boxDist);',
    '}',
    '',
    'void evalRole(vec4 posAttr, vec4 auxAttr, float t, out vec2 outPos, out float outSize, out float outAlphaMul, out float outCore) {',
    '  float role = floor(auxAttr.w / 1000.0 + 0.1);',
    '  outSize = auxAttr.w - role * 1000.0;',
    '  outAlphaMul = 1.0;',
    '  outCore = 0.75;',
    '  float anim = 1.0 - u_reducedMotion;',
    '',
    '  if (role < 0.5) {',
    '    float freq = auxAttr.x;',
    '    float wander = auxAttr.y;',
    '    float phase = a_seed.w;',
    '    vec2 drift = posAttr.zw * sin(t * freq + phase) * anim;',
    '    vec2 orbit = vec2(cos(t * (freq * 0.7) + phase * 1.3), sin(t * (freq * 0.7) + phase * 1.3)) * (wander * anim);',
    '    outPos = posAttr.xy + drift + orbit;',
    '    outAlphaMul = 1.0 + auxAttr.z * sin(t * 1.5 + phase) * anim;',
    '    outCore = clamp(1.06 - outSize * 0.046, 0.025, 0.74);',
    '  } else if (role < 1.5) {',
    '    float waveAmp = posAttr.z;',
    '    float wanderR = posAttr.w;',
    '    float kx = auxAttr.x;',
    '    float crossAmp = auxAttr.y;',
    '    float phase = a_seed.w;',
    '    float waveY = waveAmp * (0.74 * sin(kx + t * 0.55 * anim) + 0.26 * cos(kx * 2.0 - t * 0.40 * anim));',
    '    float waveX = (waveAmp * 0.20) * cos(kx * 1.35 + t * 0.46 * anim) * anim;',
    '    float crossY = crossAmp * sin(t * 0.42 + phase) * anim;',
    '    vec2 cellWander = vec2(cos(t * 0.46 + phase), sin(t * 0.42 + phase * 1.7)) * (wanderR * anim);',
    '    outPos = posAttr.xy + vec2(waveX, waveY + crossY) + cellWander;',
    '    outAlphaMul = 1.0 + auxAttr.z * sin(t * 1.35 + phase) * anim;',
    '    vec2 uv = outPos / max(u_resolution, vec2(1.0, 1.0));',
    '    float isNarrow = step(u_resolution.x, 720.0);',
    '    float maskXWide = 1.0 - smoothstep(0.45, 0.62, uv.x);',
    '    float maskYWide = smoothstep(0.16, 0.25, uv.y) * (1.0 - smoothstep(0.80, 0.90, uv.y));',
    '    float maskXNarrow = 1.0 - smoothstep(0.82, 0.96, uv.x);',
    '    float maskYNarrow = smoothstep(0.16, 0.24, uv.y) * (1.0 - smoothstep(0.66, 0.75, uv.y));',
    '    float textMask = mix(maskXWide * maskYWide, maskXNarrow * maskYNarrow, isNarrow);',
    '    outAlphaMul *= (1.0 - u_textDim * textMask);',
    '    outCore = clamp(1.22 - outSize * 0.044, 0.02, 1.02);',
    '  } else if (role < 2.5) {',
    '    vec2 center = posAttr.xy;',
    '    float orbitR = posAttr.z;',
    '    float theta0 = posAttr.w;',
    '    float omega = auxAttr.x;',
    '    float breathR = auxAttr.y;',
    '    float wobble = auxAttr.z;',
    '    float phase = a_seed.w;',
    '    float angle = theta0 + t * omega * anim;',
    '    float r = orbitR + breathR * (0.5 + 0.5 * sin(t * 1.35 + phase)) * anim;',
    '    vec2 dir = vec2(cos(angle), sin(angle));',
    '    vec2 tang = vec2(-dir.y, dir.x);',
    '    outPos = center + dir * r + tang * (wobble * sin(t * 0.9 + phase * 2.0) * anim);',
    '    outAlphaMul = 0.94 + 0.06 * sin(t * 1.9 + phase) * anim;',
    '    outCore = clamp(0.92 - outSize * 0.052, 0.14, 0.78);',
    '  } else {',
    '    vec2 p0 = posAttr.xy;',
    '    vec2 c = posAttr.zw;',
    '    vec2 p1 = auxAttr.xy;',
    '    float rawPerp = auxAttr.z;',
    '    bool isBead = (rawPerp < -50.0);',
    '    float perpOff = isBead ? (rawPerp + 100.0) : rawPerp;',
    '    float speed = isBead ? (' + LINK_BEAD_SPEED.toFixed(4) + ' + a_seed.y * 0.05) : ' + LINK_THREAD_SPEED.toFixed(4) + ';',
    '    float u = fract(a_seed.x + t * speed * anim);',
    '    float mu = 1.0 - u;',
    '    vec2 spine = mu * mu * p0 + 2.0 * mu * u * c + u * u * p1;',
    '    vec2 d = 2.0 * mu * (c - p0) + 2.0 * u * (p1 - c);',
    '    float dLen = max(length(d), 0.001);',
    '    vec2 normal = vec2(-d.y, d.x) / dLen;',
    '    float ripple = isBead ? 0.0 : (sin(u * 9.42477 + t * 1.8 * anim + a_seed.w) * 0.25 * anim);',
    '    outPos = spine + normal * (perpOff + ripple);',
    '    float endFade = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);',
    '    float beadPulse = isBead ? (0.92 + 0.16 * sin(t * 3.2 + a_seed.w) * anim) : 1.0;',
    '    outAlphaMul = endFade * beadPulse;',
    '    outCore = isBead ? 1.18 : 0.26;',
    '  }',
    '}',
    '',
    'void main() {',
    '  vec2 posA, posB;',
    '  float sizeA, sizeB, alphaMulA, alphaMulB, coreA, coreB;',
    '  evalRole(a_posA, a_auxA, u_time, posA, sizeA, alphaMulA, coreA);',
    '  evalRole(a_posB, a_auxB, u_time, posB, sizeB, alphaMulB, coreB);',
    '',
    '  float stagger = 0.28;',
    '  float localT = clamp((u_mix - a_seed.y * stagger) / (1.0 - stagger), 0.0, 1.0);',
    '  float s2 = localT * localT * (3.0 - 2.0 * localT);',
    '  float s3 = localT * localT * localT * (localT * (localT * 6.0 - 15.0) + 10.0);',
    '  float easeT = mix(s3, s2, 0.38);',
    '',
    '  vec2 startPos = posA;',
    '  vec2 targetPos = posB;',
    '  float bell = 4.0 * easeT * (1.0 - easeT);',
    '  vec2 delta = targetPos - startPos;',
    '  float dist = length(delta);',
    '  vec2 perp = (dist > 0.001) ? vec2(-delta.y, delta.x) / dist : vec2(0.0, 0.0);',
    '  vec2 along = (dist > 0.001) ? delta / dist : vec2(0.0, 0.0);',
    '  float arcAmp = min(dist * 0.22, 82.0) * a_seed.z;',
    '  float sWave = sin(easeT * 6.2831853 + a_seed.w) * min(dist * 0.048, 16.0);',
    '  vec2 arcOffset = perp * ((arcAmp + sWave) * bell) + along * (sin(easeT * 3.1415926) * min(dist * 0.035, 12.0) * a_seed.z);',
    '  vec2 pos = mix(startPos, targetPos, easeT) + arcOffset;',
    '',
    '  float size = mix(sizeA, sizeB, easeT) * (1.0 + 0.10 * bell);',
    '  vec3 rgb = mix(a_colA.rgb, a_colB.rgb, easeT);',
    '  float alphaA = a_colA.a * alphaMulA;',
    '  float alphaB = a_colB.a * alphaMulB;',
    '  float alpha = mix(alphaA, alphaB, easeT);',
    '',
    '  float q0 = quietBoxMask(pos, u_quiet0) * u_quietStrength.x;',
    '  float q1 = quietBoxMask(pos, u_quiet1) * u_quietStrength.y;',
    '  float qMask = max(q0, q1);',
    '  alpha *= (1.0 - ' + QUIET_DIM_AMOUNT.toFixed(3) + ' * qMask);',
    '',
    '  v_color = vec4(rgb, clamp(alpha, 0.0, 1.0));',
    '  v_core = mix(coreA, coreB, easeT);',
    '',
    '  vec2 clip = (pos / max(u_resolution, vec2(1.0, 1.0))) * 2.0 - 1.0;',
    '  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);',
    '  gl_PointSize = clamp(size * u_dpr, 1.0, 116.0);',
    '}'
  ].join('\n');

  var FRAGMENT_SHADER_SRC = [
    'precision mediump float;',
    'varying vec4 v_color;',
    'varying float v_core;',
    '',
    'void main() {',
    '  if (v_color.a <= 0.001) {',
    '    discard;',
    '  }',
    '  vec2 p = gl_PointCoord * 2.0 - 1.0;',
    '  float r2 = dot(p, p);',
    '  if (r2 > 1.0) {',
    '    discard;',
    '  }',
    '  float falloff = 1.0 - r2;',
    '  float coreWeight = clamp(v_core, 0.0, 1.30);',
    '  float bodyExp = mix(0.58, 1.45, clamp(coreWeight, 0.0, 1.0));',
    '  float outer = falloff * falloff * exp(-r2 * bodyExp);',
    '  float core = exp(-r2 * 10.5) * coreWeight;',
    '  vec3 richBase = pow(clamp(v_color.rgb, 0.0, 1.0), vec3(1.14));',
    '  vec3 col = mix(richBase, vec3(1.0, 0.98, 0.95), clamp(core * 0.34, 0.0, 0.48));',
    '  float alpha = (outer * 0.88 + core * 0.54) * v_color.a;',
    '  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));',
    '}'
  ].join('\n');

  function createRng(seed) {
    var s = (seed >>> 0) || 0x5354414E;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var TABLE_SIZE = 16384;
  var TABLE_MASK = TABLE_SIZE - 1;
  var RAND_TABLE = new Float32Array(TABLE_SIZE);
  var HOME_U_TABLE = new Float32Array(TABLE_SIZE);
  var HOME_V_TABLE = new Float32Array(TABLE_SIZE);

  (function initLookupTables() {
    var rng = createRng(0x5354414E);
    var i;
    for (i = 0; i < TABLE_SIZE; i++) {
      RAND_TABLE[i] = rng();
    }
    /* Low-discrepancy 2D R2 sequence + tiny jitter for clumping-free stage-wide dust */
    for (i = 0; i < TABLE_SIZE; i++) {
      var u = (i * 0.7548776662466927 + 0.13 + (RAND_TABLE[i] - 0.5) * 0.018) % 1.0;
      var v = (i * 0.5698402909980532 + 0.29 + (RAND_TABLE[(i + 97) & TABLE_MASK] - 0.5) * 0.018) % 1.0;
      HOME_U_TABLE[i] = u < 0 ? u + 1.0 : u;
      HOME_V_TABLE[i] = v < 0 ? v + 1.0 : v;
    }
  })();

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function clampColor(c, fallback) {
    if (!c || c.length < 3) {
      return fallback || [0.95, 0.93, 0.90];
    }
    return [
      clamp(Number(c[0]) || 0, 0, 1),
      clamp(Number(c[1]) || 0, 0, 1),
      clamp(Number(c[2]) || 0, 0, 1)
    ];
  }

  function effectiveNodeAlpha(a) {
    if (a <= 0.001) { return 0; }
    if (a <= HALO_DIM_THRESHOLD) {
      return a * HALO_DIM_SUPPRESSION;
    }
    var t = clamp((a - HALO_DIM_THRESHOLD) / (1.0 - HALO_DIM_THRESHOLD), 0, 1);
    return 0.014 + 0.986 * (t * t * (3.0 - 2.0 * t));
  }

  function effectiveLinkAlpha(a) {
    if (a <= 0.001) { return 0; }
    if (a <= LINK_DIM_THRESHOLD) {
      return a * LINK_DIM_SUPPRESSION;
    }
    if (a <= 0.55) {
      var t1 = (a - LINK_DIM_THRESHOLD) / (0.55 - LINK_DIM_THRESHOLD);
      return 0.011 + 0.909 * Math.pow(t1, 1.15);
    }
    var t2 = clamp((a - 0.55) / 0.45, 0, 1);
    return 0.92 + 0.08 * t2;
  }

  function normalizeQuietRects(rawQuiet) {
    var rects = [
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ];
    if (!Array.isArray(rawQuiet)) {
      return rects;
    }
    var slot = 0;
    for (var i = 0; i < rawQuiet.length && slot < 2; i++) {
      var q = rawQuiet[i];
      if (!q) { continue; }
      var x = Number(q.x) || 0;
      var y = Number(q.y) || 0;
      var w = Number(q.w) || 0;
      var h = Number(q.h) || 0;
      if (w > 1 && h > 1) {
        rects[slot][0] = x + w * 0.5;
        rects[slot][1] = y + h * 0.5;
        rects[slot][2] = w * 0.5;
        rects[slot][3] = h * 0.5;
        slot++;
      }
    }
    return rects;
  }

  function compileShader(gl, type, src) {
    var shader = gl.createShader(type);
    if (!shader) { return null; }
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      if (vs) { gl.deleteShader(vs); }
      if (fs) { gl.deleteShader(fs); }
      return null;
    }
    var prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return null;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function trimLinkEndpoints(x1, y1, cx, cy, x2, y2, activeNodes) {
    var nLen = activeNodes.length;
    var r1 = 0;
    var r2 = 0;
    for (var i = 0; i < nLen; i++) {
      var nd = activeNodes[i];
      var dx1 = nd.x - x1;
      var dy1 = nd.y - y1;
      var clearR = nd.r + 3.5;
      var hitR2 = (nd.r + 4.0) * (nd.r + 4.0);
      if (dx1 * dx1 + dy1 * dy1 < hitR2) {
        if (clearR > r1) { r1 = clearR; }
      }
      var dx2 = nd.x - x2;
      var dy2 = nd.y - y2;
      if (dx2 * dx2 + dy2 * dy2 < hitR2) {
        if (clearR > r2) { r2 = clearR; }
      }
    }
    var tx1 = x1;
    var ty1 = y1;
    var tx2 = x2;
    var ty2 = y2;
    if (r1 > 0) {
      var vx1 = cx - x1;
      var vy1 = cy - y1;
      var l1 = Math.hypot(vx1, vy1) || 1;
      var shift1 = Math.min(r1, l1 * 0.42);
      tx1 = x1 + (vx1 / l1) * shift1;
      ty1 = y1 + (vy1 / l1) * shift1;
    }
    if (r2 > 0) {
      var vx2 = cx - x2;
      var vy2 = cy - y2;
      var l2 = Math.hypot(vx2, vy2) || 1;
      var shift2 = Math.min(r2, l2 * 0.42);
      tx2 = x2 + (vx2 / l2) * shift2;
      ty2 = y2 + (vy2 / l2) * shift2;
    }
    return { x1: tx1, y1: ty1, cx: cx, cy: cy, x2: tx2, y2: ty2 };
  }

  function normalizeFrames(rawFrames, cssWidth, cssHeight) {
    var nFrames = rawFrames.length;
    var nodeIds = [];
    var nodeSeen = Object.create(null);
    var linkIds = [];
    var linkSeen = Object.create(null);
    var f, i, item, id;

    for (f = 0; f < nFrames; f++) {
      var rf = rawFrames[f] || {};
      var rNodes = Array.isArray(rf.nodes) ? rf.nodes : [];
      for (i = 0; i < rNodes.length; i++) {
        item = rNodes[i];
        if (item && item.id != null) {
          id = String(item.id);
          var nKind = item.kind || 'person';
          var defR = nKind === 'paper' ? 5 : 18;
          var nr = Math.max(2.5, Number(item.r) || defR);
          var nAlpha = clamp(item.alpha != null ? Number(item.alpha) : 1, 0, 1);
          var visAdd = nAlpha > HALO_DIM_THRESHOLD ? 1.0 : (nAlpha > 0.001 ? 0.15 : 0.0);
          if (!nodeSeen[id]) {
            nodeSeen[id] = {
              id: id,
              kind: nKind,
              maxR: nr,
              maxAlpha: nAlpha,
              visFrames: visAdd,
              refX: Number(item.x) || cssWidth * 0.5,
              refY: Number(item.y) || cssHeight * 0.5
            };
            nodeIds.push(id);
          } else {
            if (nr > nodeSeen[id].maxR) { nodeSeen[id].maxR = nr; }
            if (nAlpha > nodeSeen[id].maxAlpha) { nodeSeen[id].maxAlpha = nAlpha; }
            nodeSeen[id].visFrames += visAdd;
            if (item.kind) { nodeSeen[id].kind = item.kind; }
          }
        }
      }
      var rLinks = Array.isArray(rf.links) ? rf.links : [];
      for (i = 0; i < rLinks.length; i++) {
        item = rLinks[i];
        if (item && item.id != null) {
          id = String(item.id);
          var lAlpha = clamp(item.alpha != null ? Number(item.alpha) : 1, 0, 1);
          var lVisAdd = lAlpha > LINK_DIM_THRESHOLD ? 1.0 : (lAlpha > 0.001 ? 0.15 : 0.0);
          if (!linkSeen[id]) {
            linkSeen[id] = {
              id: id,
              maxAlpha: lAlpha,
              visFrames: lVisAdd,
              refX: ((Number(item.x1) || 0) + (Number(item.x2) || 0)) * 0.5,
              refY: ((Number(item.y1) || 0) + (Number(item.y2) || 0)) * 0.5
            };
            linkIds.push(id);
          } else {
            if (lAlpha > linkSeen[id].maxAlpha) {
              linkSeen[id].maxAlpha = lAlpha;
            }
            linkSeen[id].visFrames += lVisAdd;
          }
        }
      }
    }

    nodeIds.sort(function (a, b) {
      var ma = nodeSeen[a];
      var mb = nodeSeen[b];
      var ka = ma.kind === 'paper' ? 1 : 0;
      var kb = mb.kind === 'paper' ? 1 : 0;
      if (ka !== kb) { return ka - kb; }
      return (ma.refY * 0.7 + ma.refX * 0.3) - (mb.refY * 0.7 + mb.refX * 0.3);
    });

    linkIds.sort(function (a, b) {
      var la = linkSeen[a];
      var lb = linkSeen[b];
      return (la.refY * 0.7 + la.refX * 0.3) - (lb.refY * 0.7 + lb.refX * 0.3);
    });

    var perFrameNodes = new Array(nFrames);
    var perFrameLinks = new Array(nFrames);
    for (f = 0; f < nFrames; f++) {
      perFrameNodes[f] = Object.create(null);
      perFrameLinks[f] = Object.create(null);
      var frm = rawFrames[f] || {};
      var fn = Array.isArray(frm.nodes) ? frm.nodes : [];
      for (i = 0; i < fn.length; i++) {
        item = fn[i];
        if (item && item.id != null) {
          var kind = item.kind || 'person';
          var fallbackR = kind === 'paper' ? 5 : 18;
          var na = clamp(item.alpha != null ? Number(item.alpha) : 1, 0, 1);
          perFrameNodes[f][String(item.id)] = {
            id: String(item.id),
            x: Number(item.x) || cssWidth * 0.5,
            y: Number(item.y) || cssHeight * 0.5,
            r: Math.max(2.5, Number(item.r) || fallbackR),
            color: clampColor(item.color, [0.95, 0.93, 0.90]),
            alpha: na,
            effAlpha: effectiveNodeAlpha(na),
            kind: kind
          };
        }
      }
      var fl = Array.isArray(frm.links) ? frm.links : [];
      for (i = 0; i < fl.length; i++) {
        item = fl[i];
        if (item && item.id != null) {
          var x1 = Number(item.x1) || 0;
          var y1 = Number(item.y1) || 0;
          var x2 = Number(item.x2) || 0;
          var y2 = Number(item.y2) || 0;
          var la = clamp(item.alpha != null ? Number(item.alpha) : 1, 0, 1);
          perFrameLinks[f][String(item.id)] = {
            id: String(item.id),
            x1: x1,
            y1: y1,
            cx: item.cx != null ? Number(item.cx) : (x1 + x2) * 0.5,
            cy: item.cy != null ? Number(item.cy) : (y1 + y2) * 0.5,
            x2: x2,
            y2: y2,
            color: clampColor(item.color, [0.7, 0.7, 0.85]),
            alpha: la,
            effAlpha: effectiveLinkAlpha(la)
          };
        }
      }
    }

    var normFrames = new Array(nFrames);
    for (f = 0; f < nFrames; f++) {
      var srcF = rawFrames[f] || {};
      var srcField = srcF.field || {};
      var nodesList = new Array(nodeIds.length);
      var activeNodes = [];
      var activeNodeIndices = [];
      var brightNodes = [];
      var brightThemes = [];
      var brightNonPaper = [];
      var brightPapers = [];

      for (i = 0; i < nodeIds.length; i++) {
        id = nodeIds[i];
        var foundNode = perFrameNodes[f][id] || null;
        nodesList[i] = foundNode;
        if (foundNode && foundNode.alpha > 0.001) {
          activeNodes.push(foundNode);
          activeNodeIndices.push(i);
          if (foundNode.alpha > HALO_DIM_THRESHOLD) {
            brightNodes.push(foundNode);
            if (foundNode.kind === 'theme') {
              brightThemes.push(foundNode);
            } else if (foundNode.kind === 'paper') {
              brightPapers.push(foundNode);
            } else {
              brightNonPaper.push(foundNode);
            }
          }
        }
      }

      /*
       * In timeline frames (where paper nodes are active), lend inactive particles to paper dots
       * so all 62 papers read as a luminous field; in other frames, lend to visible people/collaborators.
       */
      var borrowPool = brightPapers.length > 0
        ? brightPapers
        : (brightNonPaper.length > 0 ? brightNonPaper : brightThemes);

      var linksList = new Array(linkIds.length);
      var activeLinkIndices = [];
      var activeLinkCount = 0;
      for (i = 0; i < linkIds.length; i++) {
        id = linkIds[i];
        var foundLink = perFrameLinks[f][id] || null;
        if (foundLink && foundLink.alpha > 0.001) {
          if (foundLink.alpha > LINK_DIM_THRESHOLD) {
            activeLinkCount++;
          }
          if (activeNodes.length > 0) {
            var trimmed = trimLinkEndpoints(
              foundLink.x1, foundLink.y1,
              foundLink.cx, foundLink.cy,
              foundLink.x2, foundLink.y2,
              activeNodes
            );
            foundLink = {
              id: foundLink.id,
              x1: trimmed.x1,
              y1: trimmed.y1,
              cx: trimmed.cx,
              cy: trimmed.cy,
              x2: trimmed.x2,
              y2: trimmed.y2,
              color: foundLink.color,
              alpha: foundLink.alpha,
              effAlpha: foundLink.effAlpha
            };
          }
          activeLinkIndices.push(i);
        }
        linksList[i] = foundLink;
      }

      var quietRects = normalizeQuietRects(srcField.quiet);
      var hasQuiet = (quietRects[0][2] > 0.5 || quietRects[1][2] > 0.5);

      normFrames[f] = {
        bg: clampColor(srcF.bg, [0.039, 0.027, 0.078]),
        field: {
          kind: srcField.kind || 'dust',
          alpha: clamp(srcField.alpha != null ? Number(srcField.alpha) : 1, 0, 1),
          y: srcField.y != null ? Number(srcField.y) : cssHeight * 0.58,
          amp: srcField.amp != null ? Number(srcField.amp) : Math.min(54, cssHeight * 0.06),
          upper: clampColor(srcField.upper, [1.0, 0.561, 0.639]),
          lower: clampColor(srcField.lower, [0.486, 0.776, 1.0]),
          quiet: quietRects,
          hasQuiet: hasQuiet
        },
        nodesList: nodesList,
        activeNodeIndices: activeNodeIndices,
        linksList: linksList,
        activeLinkIndices: activeLinkIndices,
        activeNodes: activeNodes,
        brightNodes: brightNodes.length > 0 ? brightNodes : activeNodes,
        borrowPool: borrowPool,
        activeLinkCount: activeLinkCount
      };
    }

    return {
      frames: normFrames,
      nodeIds: nodeIds,
      nodeMeta: nodeSeen,
      linkIds: linkIds,
      linkMeta: linkSeen
    };
  }

  function assignParticleOwners(count, catalog) {
    var nodeIds = catalog.nodeIds;
    var linkIds = catalog.linkIds;
    var nodeMeta = catalog.nodeMeta;
    var linkMeta = catalog.linkMeta;
    var nFrames = Math.max(1, catalog.frames.length);
    var ownerType = new Uint8Array(count);
    var ownerIdx = new Int32Array(count);
    var subIndex = new Int32Array(count);
    var groupCount = new Int32Array(count);
    var nodeStart = new Int32Array(nodeIds.length);
    var nodeCount = new Int32Array(nodeIds.length);
    var linkStart = new Int32Array(linkIds.length);
    var linkCount = new Int32Array(linkIds.length);
    var i;

    var activeLinkIndices = [];
    var linkWeights = [];
    var totalLinkWeight = 0;
    for (i = 0; i < linkIds.length; i++) {
      var lm = linkMeta[linkIds[i]];
      if (lm && lm.maxAlpha > 0.01) {
        var lVisFrac = clamp((lm.visFrames || 1) / nFrames, 0.05, 1.0);
        var lVisMul = 0.40 + 0.60 * Math.sqrt(lVisFrac);
        var lw = (lm.maxAlpha <= LINK_DIM_THRESHOLD ? 0.25 : (0.45 + 0.85 * lm.maxAlpha)) * lVisMul;
        activeLinkIndices.push(i);
        linkWeights.push(lw);
        totalLinkWeight += lw;
      }
    }

    if (nodeIds.length === 0 && activeLinkIndices.length === 0) {
      for (i = 0; i < count; i++) {
        ownerType[i] = 0;
        ownerIdx[i] = 0;
        subIndex[i] = i;
        groupCount[i] = count;
      }
      return {
        type: ownerType,
        idx: ownerIdx,
        sub: subIndex,
        group: groupCount,
        nodeStart: nodeStart,
        nodeCount: nodeCount,
        linkStart: linkStart,
        linkCount: linkCount,
        fieldStart: 0
      };
    }

    var linkRatio = activeLinkIndices.length > 0 ? LINK_BUDGET_RATIO : 0.0;
    var nodeRatio = nodeIds.length > 0 ? NODE_BUDGET_RATIO : 0.0;
    if (nodeIds.length === 0) {
      linkRatio = 0.88;
    } else if (activeLinkIndices.length === 0) {
      nodeRatio = 0.88;
    }

    var nodeBudget = Math.floor(count * nodeRatio);
    var linkBudget = Math.floor(count * linkRatio);
    var cursor = 0;

    if (nodeIds.length > 0 && nodeBudget > 0) {
      var weights = new Array(nodeIds.length);
      var totalWeight = 0;
      for (i = 0; i < nodeIds.length; i++) {
        var meta = nodeMeta[nodeIds[i]];
        var kindW = HALO_PERSON_WEIGHT;
        if (meta.kind === 'theme') { kindW = HALO_THEME_WEIGHT; }
        else if (meta.kind === 'person') { kindW = HALO_PERSON_WEIGHT; }
        else if (meta.kind === 'collaborator') { kindW = HALO_COLLAB_WEIGHT; }
        else if (meta.kind === 'alumni') { kindW = HALO_ALUMNI_WEIGHT; }
        else if (meta.kind === 'paper') { kindW = HALO_PAPER_WEIGHT; }

        /* Weight by the fraction of frames in which this node is actually visible */
        var visFrac = clamp((meta.visFrames || 1) / nFrames, 0.03, 1.0);
        var visMul = 0.22 + 0.78 * Math.pow(visFrac, 0.55);
        var w = kindW * visMul;
        weights[i] = w;
        totalWeight += w;
      }

      var allocatedNodes = 0;
      var cumWeight = 0;
      for (i = 0; i < nodeIds.length; i++) {
        cumWeight += weights[i];
        var targetCum = (i === nodeIds.length - 1)
          ? nodeBudget
          : Math.round((cumWeight / totalWeight) * nodeBudget);
        var share = Math.max(1, targetCum - allocatedNodes);
        if (allocatedNodes + share > nodeBudget) {
          share = Math.max(0, nodeBudget - allocatedNodes);
        }
        nodeStart[i] = cursor;
        nodeCount[i] = share;
        for (var j = 0; j < share && cursor < count; j++) {
          ownerType[cursor] = 1;
          ownerIdx[cursor] = i;
          subIndex[cursor] = j;
          groupCount[cursor] = share;
          cursor++;
        }
        allocatedNodes += share;
      }
    }

    if (activeLinkIndices.length > 0 && linkBudget > 0) {
      var allocatedLinks = 0;
      var cumLinkW = 0;
      for (i = 0; i < activeLinkIndices.length; i++) {
        var realLinkIdx = activeLinkIndices[i];
        cumLinkW += linkWeights[i];
        var targetLinkCum = (i === activeLinkIndices.length - 1)
          ? linkBudget
          : Math.round((cumLinkW / totalLinkWeight) * linkBudget);
        var lShare = Math.max(2, targetLinkCum - allocatedLinks);
        if (allocatedLinks + lShare > linkBudget) {
          lShare = Math.max(0, linkBudget - allocatedLinks);
        }
        linkStart[realLinkIdx] = cursor;
        linkCount[realLinkIdx] = lShare;
        for (var k = 0; k < lShare && cursor < count; k++) {
          ownerType[cursor] = 2;
          ownerIdx[cursor] = realLinkIdx;
          subIndex[cursor] = k;
          groupCount[cursor] = Math.max(1, lShare);
          cursor++;
        }
        allocatedLinks += lShare;
      }
    }

    var fieldStart = cursor;
    var fieldTotal = Math.max(1, count - fieldStart);
    while (cursor < count) {
      var fi = cursor - fieldStart;
      ownerType[cursor] = 0;
      ownerIdx[cursor] = 0;
      subIndex[cursor] = fi;
      groupCount[cursor] = fieldTotal;
      cursor++;
    }

    return {
      type: ownerType,
      idx: ownerIdx,
      sub: subIndex,
      group: groupCount,
      nodeStart: nodeStart,
      nodeCount: nodeCount,
      linkStart: linkStart,
      linkCount: linkCount,
      fieldStart: fieldStart
    };
  }

  /*
   * Evaluates the placental villous boundary at horizontal coordinate x.
   * Five smooth, rounded finger-like lobes of the lower (fetal) population push
   * upward into the upper (maternal) population, separated by U-shaped maternal crypts.
   */
  function evalBoundaryY(x, y0, amp, cssWidth, cssHeight) {
    var w = Math.max(300, cssWidth);
    var nx = x / w;
    var isPortrait = cssWidth < 720 || y0 > cssHeight * 0.64;
    var villiScale = (isPortrait ? 0.54 : 1.0) * INTERFACE_VILLI_HEIGHT_MUL;
    var cryptScale = (isPortrait ? 0.86 : 1.0) * INTERFACE_CRYPT_DEPTH_MUL;

    var rightLift = isPortrait ? 0.0 : (0.36 * clamp((nx - 0.38) / 0.52, 0.0, 1.0));
    var yCrypt = y0 + amp * (cryptScale - rightLift + 0.08 * Math.sin(nx * 6.2831853 + 0.3));

    var upwardPush = 0.0;
    for (var k = 0; k < VILLI_LOBES.length; k++) {
      var lobe = VILLI_LOBES[k];
      var dx = (nx - lobe.cx) / lobe.w;
      if (dx > -2.5 && dx < 2.5) {
        var d2 = dx * dx;
        var u = dx - lobe.lean * (1.0 - Math.min(1.0, d2));
        var u2 = u * u;
        var dome = Math.exp(-u2 * (0.58 + 0.38 * u2));
        upwardPush += lobe.h * dome;
      }
    }

    return yCrypt - amp * (villiScale * upwardPush);
  }

  function prepareInterfaceGeom(field, cssWidth, cssHeight) {
    var y0 = field.y || cssHeight * 0.58;
    var amp = Math.max(18, field.amp || Math.min(54, cssHeight * 0.06));
    var lutSize = 512;
    var lut = new Float32Array(lutSize);
    var normalXLut = new Float32Array(lutSize);
    var normalYLut = new Float32Array(lutSize);
    var stepX = (1.08 * cssWidth) / (lutSize - 1);
    var k;

    for (k = 0; k < lutSize; k++) {
      var x = ((k / (lutSize - 1)) * 1.08 - 0.04) * cssWidth;
      lut[k] = evalBoundaryY(x, y0, amp, cssWidth, cssHeight);
    }
    for (k = 0; k < lutSize; k++) {
      var kPrev = k > 0 ? k - 1 : 0;
      var kNext = k < lutSize - 1 ? k + 1 : lutSize - 1;
      var dy = lut[kNext] - lut[kPrev];
      var dx = Math.max(1.0, (kNext - kPrev) * stepX);
      var slope = dy / dx;
      var nLen = Math.hypot(slope, 1.0) || 1.0;
      normalXLut[k] = slope / nLen;
      normalYLut[k] = -1.0 / nLen;
    }

    var cryptFloorY = y0 + amp * INTERFACE_CRYPT_DEPTH_MUL;

    return {
      lut: lut,
      normalXLut: normalXLut,
      normalYLut: normalYLut,
      lutSize: lutSize,
      y0: y0,
      cryptFloorY: cryptFloorY,
      amp: amp
    };
  }

  function sampleRibbonStageX(uRand, rJitter, ribbonSlot, nSlots, rightBias, cssWidth) {
    var slotFrac = (ribbonSlot + 0.5) / nSlots;
    var biasShift = (rightBias - 0.5) * 0.45;
    var centerNorm = clamp(slotFrac + biasShift * Math.sin(slotFrac * 3.1415926), 0.04, 0.96);
    var spread = (uRand + rJitter - 1.0) * 0.135;
    var nx = clamp(centerNorm + spread, -0.02, 1.02);
    return nx * cssWidth;
  }

  function buildFrameBuffersData(count, norm, owners, cssWidth, cssHeight, backingPool) {
    var frames = norm.frames;
    var nFrames = frames.length;
    var strideFloats = count * 12;
    var totalFloats = nFrames * strideFloats;
    var pool = (backingPool && backingPool.length === totalFloats)
      ? backingPool
      : new Float32Array(totalFloats);
    var buffers = new Array(nFrames);

    var invWidth = 1.0 / Math.max(1, cssWidth);
    var ownerType = owners.type;
    var nodeStart = owners.nodeStart;
    var nodeCount = owners.nodeCount;
    var linkStart = owners.linkStart;
    var linkCount = owners.linkCount;
    var fieldStart = owners.fieldStart;
    var stageSpanW = cssWidth + 24.0;
    var stageSpanH = cssHeight + 24.0;
    var i, f, aIdx;

    /* Precompute stage-wide dust template once (14000 particles) and memcpy into each dust frame */
    var dustTemplate = new Float32Array(strideFloats);
    for (i = 0; i < count; i++) {
      var dOff = i * 12;
      var oT = ownerType[i];
      var dRi = (i * 11) & TABLE_MASK;
      var dr2 = RAND_TABLE[(dRi + 2) & TABLE_MASK];
      var dr3 = RAND_TABLE[(dRi + 3) & TABLE_MASK];
      var dr4 = RAND_TABLE[(dRi + 4) & TABLE_MASK];
      var hIdx = i & TABLE_MASK;
      var homeX = HOME_U_TABLE[hIdx] * stageSpanW - 12.0;
      var homeY = HOME_V_TABLE[hIdx] * stageSpanH - 12.0;
      var alphaMul, dSize, dBaseAlpha;

      if (oT === 0) {
        alphaMul = 0.86;
        if (dr2 < DUST_BOKEH_FRACTION) {
          dSize = DUST_BOKEH_MIN_SIZE + dr3 * (DUST_BOKEH_MAX_SIZE - DUST_BOKEH_MIN_SIZE);
          dBaseAlpha = 0.032 + dr4 * 0.034;
        } else if (dr2 < DUST_BOKEH_FRACTION + DUST_MEDIUM_FRACTION) {
          dSize = 6.0 + dr3 * 5.8;
          dBaseAlpha = 0.050 + dr4 * 0.052;
        } else {
          dSize = 2.2 + dr3 * 3.2;
          dBaseAlpha = 0.066 + dr4 * 0.082;
        }
      } else if ((i & 7) === 1) {
        alphaMul = 0.34;
        if (dr2 < 0.16) {
          dSize = 5.4 + dr3 * 4.8;
          dBaseAlpha = 0.044 + dr4 * 0.044;
        } else {
          dSize = 2.0 + dr3 * 2.8;
          dBaseAlpha = 0.060 + dr4 * 0.070;
        }
      } else {
        alphaMul = 0.045;
        dSize = 1.6 + dr3 * 1.8;
        dBaseAlpha = 0.038 + dr4 * 0.040;
      }

      dustTemplate[dOff] = homeX;
      dustTemplate[dOff + 1] = homeY;
      dustTemplate[dOff + 2] = (dr2 - 0.5) * 9.0;
      dustTemplate[dOff + 3] = (dr3 - 0.5) * 9.0;
      dustTemplate[dOff + 4] = 0.14 + dr4 * 0.24;
      dustTemplate[dOff + 5] = 1.8 + dr2 * 4.2;
      dustTemplate[dOff + 6] = 0.14;
      dustTemplate[dOff + 7] = dSize;
      dustTemplate[dOff + 8] = 0.64;
      dustTemplate[dOff + 9] = 0.61;
      dustTemplate[dOff + 10] = 0.75;
      dustTemplate[dOff + 11] = dBaseAlpha * 0.62 * alphaMul * DUST_ALPHA_SCALE;
    }

    for (f = 0; f < nFrames; f++) {
      var frame = frames[f];
      var field = frame.field;
      var fieldAlpha = field.alpha;
      var arr = pool.subarray(f * strideFloats, (f + 1) * strideFloats);
      buffers[f] = arr;

      if (field.kind === 'interface') {
        var ifGeom = prepareInterfaceGeom(field, cssWidth, cssHeight);
        var halfCount = count >> 1;
        var nRibbonsPerHalf = 6;
        var amp = ifGeom.amp;
        var lut = ifGeom.lut;
        var normalXLut = ifGeom.normalXLut;
        var normalYLut = ifGeom.normalYLut;
        var lutMax = ifGeom.lutSize - 1;
        var cryptFloorY = ifGeom.cryptFloorY;
        var yTopEdge = cssHeight * 0.032;
        var yBotEdge = cssHeight * 0.968;

        for (i = 0; i < count; i++) {
          var off = i * 12;
          var ri = (i * 11) & TABLE_MASK;
          var r0 = RAND_TABLE[ri];
          var r1 = RAND_TABLE[(ri + 1) & TABLE_MASK];
          var r2 = RAND_TABLE[(ri + 2) & TABLE_MASK];
          var r3 = RAND_TABLE[(ri + 3) & TABLE_MASK];
          var r4 = RAND_TABLE[(ri + 4) & TABLE_MASK];
          var r5 = RAND_TABLE[(ri + 5) & TABLE_MASK];
          var r6 = RAND_TABLE[(ri + 6) & TABLE_MASK];

          var isUpper = i < halfCount;
          var localI = isUpper ? i : (i - halfCount);
          var ribbonSlot = Math.min(nRibbonsPerHalf - 1, Math.floor((localI / Math.max(1, halfCount)) * nRibbonsPerHalf));
          var ix, iy, bY, lIdx;
          var isCrossing = false;
          var isSeam = false;

          if (r0 < INTERFACE_SEAM_FRACTION) {
            isSeam = true;
            ix = sampleRibbonStageX(r1, r6, ribbonSlot, nRibbonsPerHalf, INTERFACE_RIGHT_BIAS, cssWidth);
            lIdx = clamp(((ix * invWidth + 0.04) / 1.08 * lutMax) | 0, 0, lutMax);
            bY = lut[lIdx];
            var nxSeam = normalXLut[lIdx];
            var nySeam = normalYLut[lIdx];
            var seamDist = 1.2 + Math.pow(r2, 1.75) * (amp * 0.30);
            var sideSign = isUpper ? 1.0 : -1.0;
            ix += nxSeam * seamDist * sideSign * 0.38;
            iy = bY + nySeam * seamDist * sideSign;
          } else if (r0 < INTERFACE_SEAM_FRACTION + INTERFACE_CROSS_FRACTION) {
            isCrossing = true;
            ix = sampleRibbonStageX(r1, r6, ribbonSlot, nRibbonsPerHalf, INTERFACE_RIGHT_BIAS, cssWidth);
            lIdx = clamp(((ix * invWidth + 0.04) / 1.08 * lutMax) | 0, 0, lutMax);
            bY = lut[lIdx];
            var crossDepth = 16.0 + (0.25 + 0.75 * r2) * (amp * 1.85);
            iy = isUpper ? (bY + crossDepth) : (bY - crossDepth);
          } else if (r0 < 0.58) {
            if (!isUpper) {
              var lobeIdx = Math.min(VILLI_LOBES.length - 1, Math.floor((ribbonSlot / nRibbonsPerHalf) * VILLI_LOBES.length));
              if (r1 < 0.35) {
                lobeIdx = (r6 * VILLI_LOBES.length) | 0;
              }
              var vLobe = VILLI_LOBES[lobeIdx];
              var lobeSpread = (r1 + r2 - 1.0) * vLobe.w * 1.15;
              ix = clamp(vLobe.cx + lobeSpread, 0.01, 0.99) * cssWidth;
              lIdx = clamp(((ix * invWidth + 0.04) / 1.08 * lutMax) | 0, 0, lutMax);
              bY = lut[lIdx];
              var lobeBaseY = Math.max(bY + 24, cryptFloorY + amp * 0.50);
              iy = bY + 3 + Math.pow(r4, 1.12) * (lobeBaseY - bY);
            } else {
              var cryptIdx = Math.min(MATERNAL_CRYPTS.length - 1, Math.floor((ribbonSlot / nRibbonsPerHalf) * MATERNAL_CRYPTS.length));
              if (r1 < 0.35) {
                cryptIdx = (r6 * MATERNAL_CRYPTS.length) | 0;
              }
              var cryptCx = MATERNAL_CRYPTS[cryptIdx];
              ix = clamp(cryptCx + (r1 + r2 - 1.0) * 0.08, 0.01, 0.99) * cssWidth;
              lIdx = clamp(((ix * invWidth + 0.04) / 1.08 * lutMax) | 0, 0, lutMax);
              bY = lut[lIdx];
              var cryptTopY = Math.max(yTopEdge + 20, bY - amp * 2.6);
              iy = bY - 3 - Math.pow(r4, 1.12) * (bY - cryptTopY);
            }
          } else {
            ix = sampleRibbonStageX(r1, r6, ribbonSlot, nRibbonsPerHalf, INTERFACE_RIGHT_BIAS, cssWidth);
            lIdx = clamp(((ix * invWidth + 0.04) / 1.08 * lutMax) | 0, 0, lutMax);
            bY = lut[lIdx];
            var depthFrac = 0.52 * Math.pow(r2, 1.35) + 0.48 * r2;
            if (isUpper) {
              var spanUp = Math.max(24, bY - yTopEdge - 6);
              iy = bY - 5 - depthFrac * spanUp;
            } else {
              var spanDown = Math.max(24, yBotEdge - bY - 6);
              iy = bY + 5 + depthFrac * spanDown;
            }
          }

          ix = clamp(ix, -18, cssWidth + 18);
          iy = clamp(iy, yTopEdge, yBotEdge);

          var distToBoundary = Math.abs(iy - bY);
          var maxTissueSpan = isUpper ? Math.max(60, bY - yTopEdge) : Math.max(60, yBotEdge - bY);
          var edgeFrac = clamp(distToBoundary / maxTissueSpan, 0, 1);
          var nearFactor = 1.0 / (1.0 + distToBoundary / Math.max(36, amp * 2.1));
          var seamFactor = Math.exp(-distToBoundary / Math.max(11.0, amp * 0.35));
          var waveCoupling = amp * 0.34 * (0.24 + 0.76 * nearFactor);

          var iSize, iAlpha;
          if (r3 < INTERFACE_BOKEH_FRACTION) {
            iSize = INTERFACE_BOKEH_MIN_SIZE + r4 * (INTERFACE_BOKEH_MAX_SIZE - INTERFACE_BOKEH_MIN_SIZE);
            iAlpha = 0.046 + r5 * 0.046;
          } else if (r3 < INTERFACE_BOKEH_FRACTION + INTERFACE_MEDIUM_FRACTION) {
            iSize = INTERFACE_MEDIUM_MIN_SIZE + r4 * (INTERFACE_MEDIUM_MAX_SIZE - INTERFACE_MEDIUM_MIN_SIZE);
            iAlpha = 0.16 + r5 * 0.14;
          } else {
            iSize = INTERFACE_NUCLEUS_MIN_SIZE + r4 * (INTERFACE_NUCLEUS_MAX_SIZE - INTERFACE_NUCLEUS_MIN_SIZE);
            iAlpha = 0.28 + r5 * 0.25;
          }

          if (isCrossing) {
            iSize = clamp(iSize * 1.15, 6.5, 13.5);
            iAlpha = Math.min(0.80, iAlpha * 1.70 + 0.16);
          } else {
            var seamBoost = isSeam ? INTERFACE_SEAM_BOOST : (1.0 + (INTERFACE_SEAM_BOOST - 1.0) * seamFactor);
            var edgeTaper = 1.0 - 0.36 * Math.pow(edgeFrac, 1.45);
            iAlpha *= INTERFACE_BRIGHTNESS * seamBoost * edgeTaper * (0.76 + 0.28 * nearFactor);
          }

          if (iy < cssHeight * 0.16 && ix < cssWidth * 0.38) {
            iAlpha *= clamp(iy / (cssHeight * 0.16), 0.35, 1.0);
          }
          iAlpha *= fieldAlpha;

          var base = isUpper ? field.upper : field.lower;
          var hueShift = (r6 - 0.5) * 0.14;
          var lumShift = (r2 - 0.45) * 0.08;
          var wanderRadius = isSeam ? (1.4 + r4 * 2.2) : (2.2 + r4 * 4.5 + nearFactor * 1.8);

          arr[off] = ix;
          arr[off + 1] = iy;
          arr[off + 2] = waveCoupling;
          arr[off + 3] = wanderRadius;
          arr[off + 4] = (ix * invWidth) * 12.56637;
          arr[off + 5] = isCrossing ? ((isUpper ? 1 : -1) * (12.0 + r5 * 16.0)) : ((r5 - 0.5) * 2.8 * nearFactor);
          arr[off + 6] = 0.16 + r1 * 0.12;
          arr[off + 7] = 1000.0 + iSize;
          arr[off + 8] = clamp(base[0] + lumShift + (isUpper ? hueShift * 0.35 : -hueShift * 0.45), 0, 1);
          arr[off + 9] = clamp(base[1] + lumShift + hueShift * 0.32, 0, 1);
          arr[off + 10] = clamp(base[2] + lumShift + (isUpper ? -hueShift * 0.45 : hueShift * 0.35), 0, 1);
          arr[off + 11] = clamp(iAlpha, 0, 1);
        }
        continue;
      }

      /* Fast memcpy of stage-wide dust template for 'dust' frames */
      arr.set(dustTemplate);

      var borrowPool = frame.borrowPool;
      var nBorrowPool = borrowPool.length;
      var borrowIsPaper = (nBorrowPool > 0 && borrowPool[0].kind === 'paper');
      var perNodeBorrowCap = borrowIsPaper
        ? Math.max(4, Math.ceil(count * 0.0014))
        : Math.max(10, Math.ceil(count * 0.0065));
      var nodesList = frame.nodesList;
      var activeNodeIndices = frame.activeNodeIndices;
      var linksList = frame.linksList;
      var activeLinkIndices = frame.activeLinkIndices;
      var sparseRowBoost = (!borrowIsPaper && frame.activeLinkCount === 0 && nBorrowPool > 0 && nBorrowPool <= 12) ? 1.26 : 1.0;
      var maxTotalBorrow = Math.min(Math.floor(count * 0.14), nBorrowPool * perNodeBorrowCap);

      /* 1. Populate only the active nodes in this frame */
      for (aIdx = 0; aIdx < activeNodeIndices.length; aIdx++) {
        var nIdx = activeNodeIndices[aIdx];
        var node = nodesList[nIdx];
        var nStart = nodeStart[nIdx];
        var nGroup = nodeCount[nIdx];
        var nEnd = nStart + nGroup;
        var nr = node.r;
        var nKind = node.kind;
        var isTheme = nKind === 'theme';
        var isPaper = nKind === 'paper';
        var col = node.color;
        var effNAlpha = node.effAlpha;
        var nonThemeBoost = isTheme ? 1.0 : sparseRowBoost;
        var invGroup = nGroup > 0 ? (1.0 / nGroup) : 1.0;

        for (i = nStart; i < nEnd; i++) {
          var nOff = i * 12;
          var oSub = i - nStart;
          var nRi = (i * 11) & TABLE_MASK;
          var nr0 = RAND_TABLE[nRi];
          var nr1 = RAND_TABLE[(nRi + 1) & TABLE_MASK];
          var nr2 = RAND_TABLE[(nRi + 2) & TABLE_MASK];
          var nr3 = RAND_TABLE[(nRi + 3) & TABLE_MASK];
          var nr4 = RAND_TABLE[(nRi + 4) & TABLE_MASK];
          var nr5 = RAND_TABLE[(nRi + 5) & TABLE_MASK];
          var nr6 = RAND_TABLE[(nRi + 6) & TABLE_MASK];

          var u = oSub * invGroup;
          var angle = (u * 12.5663706 + nr0 * 0.16) % 6.2831853;
          var shellRoll = (oSub % 25) * 0.04;
          var size, breathR, orbitR, omega, baseAlpha, wobble;

          if (isPaper) {
            if (shellRoll < 0.55) {
              size = nr * 1.10 + 3.6 + nr1 * 2.8;
              breathR = 0.25 + nr2 * 0.40;
              orbitR = nr * 0.55 + nr3 * (nr * 0.55 + 1.2);
              omega = (0.08 + nr4 * 0.08) * ((oSub & 1) === 0 ? 1 : -1);
              baseAlpha = HALO_PAPER_ALPHA * (0.86 + nr5 * 0.24);
              wobble = 0.15 + nr0 * 0.22;
            } else {
              size = 3.2 + nr1 * 2.2;
              breathR = 0.35 + nr2 * 0.50;
              orbitR = nr + 0.8 + nr3 * 2.1;
              omega = (0.11 + nr4 * 0.10) * ((oSub & 1) === 0 ? 1 : -1);
              baseAlpha = HALO_PAPER_ALPHA * (0.74 + nr5 * 0.24);
              wobble = 0.22 + nr0 * 0.30;
            }
          } else {
            if (shellRoll < 0.64) {
              size = isTheme ? (8.2 + nr1 * 5.8) : (5.2 + nr1 * 3.2);
              breathR = isTheme ? (0.7 + nr2 * 0.9) : (0.4 + nr2 * 0.6);
              orbitR = nr + HALO_RING_OFFSET + (isTheme ? (1.0 + nr3 * 3.0) : (0.3 + nr3 * 1.6));
              omega = (0.10 + nr4 * 0.10) * ((oSub & 1) === 0 ? 1 : -1);
              baseAlpha = (isTheme ? HALO_THEME_ALPHA : HALO_NODE_ALPHA) * (0.88 + nr5 * 0.24) * nonThemeBoost;
              wobble = 0.35 + nr0 * 0.55;
            } else if (shellRoll < 0.88) {
              size = isTheme ? (4.5 + nr1 * 3.5) : (3.1 + nr1 * 2.2);
              breathR = isTheme ? (1.3 + nr2 * 1.6) : (0.8 + nr2 * 1.1);
              orbitR = nr + (isTheme ? (6.8 + nr3 * 6.2) : (4.2 + nr3 * 3.6));
              omega = (0.13 + nr4 * 0.13) * ((oSub & 1) === 0 ? 1 : -1);
              baseAlpha = (isTheme ? HALO_THEME_ALPHA : HALO_NODE_ALPHA) * (0.72 + nr5 * 0.26) * nonThemeBoost;
              wobble = 0.75 + nr0 * 1.1;
            } else {
              size = isTheme ? (12.5 + nr1 * 7.5) : (7.2 + nr1 * 4.2);
              breathR = 1.4 + nr2 * 2.0;
              orbitR = nr + (isTheme ? (11.5 + nr3 * 9.5) : (7.2 + nr3 * 5.2));
              omega = (0.06 + nr4 * 0.08) * ((oSub & 1) === 0 ? 1 : -1);
              baseAlpha = (isTheme ? HALO_THEME_ALPHA : HALO_NODE_ALPHA) * (0.32 + nr5 * 0.16) * nonThemeBoost;
              wobble = 0.9 + nr0 * 1.2;
            }
            var minClear = nr + 2.2 + size * 0.20 + breathR * 0.20;
            if (orbitR < minClear) { orbitR = minClear; }
          }

          var shift = (nr6 - 0.5) * 0.05;
          var cR = col[0] + shift;
          var cG = col[1] + shift;
          var cB = col[2] + shift;
          var cA = baseAlpha * effNAlpha;

          arr[nOff] = node.x;
          arr[nOff + 1] = node.y;
          arr[nOff + 2] = orbitR;
          arr[nOff + 3] = angle;
          arr[nOff + 4] = omega;
          arr[nOff + 5] = breathR;
          arr[nOff + 6] = wobble;
          arr[nOff + 7] = 2000.0 + size;
          arr[nOff + 8] = cR < 0 ? 0 : (cR > 1 ? 1 : cR);
          arr[nOff + 9] = cG < 0 ? 0 : (cG > 1 ? 1 : cG);
          arr[nOff + 10] = cB < 0 ? 0 : (cB > 1 ? 1 : cB);
          arr[nOff + 11] = cA < 0 ? 0 : (cA > 1 ? 1 : cA);
        }
      }

      /* 2. Populate only the active links in this frame */
      for (aIdx = 0; aIdx < activeLinkIndices.length; aIdx++) {
        var lIdxAct = activeLinkIndices[aIdx];
        var link = linksList[lIdxAct];
        var lStart = linkStart[lIdxAct];
        var lGroup = linkCount[lIdxAct];
        var lEnd = lStart + lGroup;
        var lCol = link.color;
        var effLAlpha = link.effAlpha;

        for (i = lStart; i < lEnd; i++) {
          var lOff = i * 12;
          var lSub = i - lStart;
          var lRi = (i * 11) & TABLE_MASK;
          var lr0 = RAND_TABLE[lRi];
          var lr1 = RAND_TABLE[(lRi + 1) & TABLE_MASK];
          var lr2 = RAND_TABLE[(lRi + 2) & TABLE_MASK];
          var lr3 = RAND_TABLE[(lRi + 3) & TABLE_MASK];
          var lr4 = RAND_TABLE[(lRi + 4) & TABLE_MASK];

          var isBead = ((lSub % 20) * 0.05) < LINK_BEAD_FRACTION;
          var perpSpread, lSize, lAlpha;

          if (isBead) {
            perpSpread = -100.0 + (lr0 - 0.5) * 0.38;
            lSize = 4.6 + lr2 * 3.2;
            lAlpha = LINK_BEAD_ALPHA * (0.84 + lr3 * 0.22) * effLAlpha;
          } else {
            perpSpread = (lr0 + lr1 - 1.0) * 0.50;
            lSize = 5.2 + lr2 * 3.2;
            lAlpha = LINK_THREAD_ALPHA * (0.84 + lr3 * 0.26) * effLAlpha;
          }

          var lShift = (lr4 - 0.5) * 0.04;
          var whiteLift = isBead ? 0.08 : 0.0;
          var lR = lCol[0] * (1.0 - whiteLift) + whiteLift + lShift;
          var lG = lCol[1] * (1.0 - whiteLift) + whiteLift + lShift;
          var lB = lCol[2] * (1.0 - whiteLift) + whiteLift + lShift;

          arr[lOff] = link.x1;
          arr[lOff + 1] = link.y1;
          arr[lOff + 2] = link.cx;
          arr[lOff + 3] = link.cy;
          arr[lOff + 4] = link.x2;
          arr[lOff + 5] = link.y2;
          arr[lOff + 6] = perpSpread;
          arr[lOff + 7] = 3000.0 + lSize;
          arr[lOff + 8] = lR < 0 ? 0 : (lR > 1 ? 1 : lR);
          arr[lOff + 9] = lG < 0 ? 0 : (lG > 1 ? 1 : lG);
          arr[lOff + 10] = lB < 0 ? 0 : (lB > 1 ? 1 : lB);
          arr[lOff + 11] = lAlpha < 0 ? 0 : (lAlpha > 1 ? 1 : lAlpha);
        }
      }

      /* 3. Lend a capped number of genuinely inactive particles (role 0) to visible halos */
      if (nBorrowPool > 0 && maxTotalBorrow > 0 && fieldStart > 0) {
        var borrowed = 0;
        for (var bCursor = 0; bCursor < fieldStart && borrowed < maxTotalBorrow; bCursor += 4) {
          var bOff = bCursor * 12;
          if (arr[bOff + 7] >= 1000.0) { continue; }
          var bRi = (bCursor * 11) & TABLE_MASK;
          var br0 = RAND_TABLE[bRi];
          var br1 = RAND_TABLE[(bRi + 1) & TABLE_MASK];
          var br2 = RAND_TABLE[(bRi + 2) & TABLE_MASK];
          var br3 = RAND_TABLE[(bRi + 3) & TABLE_MASK];
          var br4 = RAND_TABLE[(bRi + 4) & TABLE_MASK];
          var borrowNode = borrowPool[borrowed % nBorrowPool];
          borrowed++;
          var bIsTheme = borrowNode.kind === 'theme';
          var bIsPaper = borrowNode.kind === 'paper';
          var bnr = borrowNode.r;
          var bSize, bBreath, bOrbit, bAlpha;
          var bCol = borrowNode.color;
          var bEffAlpha = borrowNode.effAlpha;
          if (bIsPaper) {
            bSize = (br0 < 0.5) ? (bnr * 1.05 + 3.2 + br1 * 2.4) : (3.0 + br1 * 2.0);
            bBreath = 0.25 + br1 * 0.45;
            bOrbit = (br0 < 0.5) ? (bnr * 0.55 + br2 * 1.6) : (bnr + 0.8 + br2 * 2.0);
            bAlpha = HALO_PAPER_ALPHA * (0.62 + br0 * 0.32) * bEffAlpha;
          } else {
            bSize = bIsTheme ? (5.5 + br0 * 4.8) : (3.8 + br0 * 2.8);
            bBreath = 0.7 + br1 * 1.1;
            bOrbit = bnr + HALO_RING_OFFSET + 0.6 + br2 * (bIsTheme ? 6.5 : 3.5);
            bAlpha = (bIsTheme ? 0.16 : 0.18) * (0.78 + br0 * 0.44) * bEffAlpha * (bIsTheme ? 1.0 : sparseRowBoost);
          }
          arr[bOff] = borrowNode.x;
          arr[bOff + 1] = borrowNode.y;
          arr[bOff + 2] = bOrbit;
          arr[bOff + 3] = br3 * 6.2831853;
          arr[bOff + 4] = (0.08 + br4 * 0.10) * ((bCursor & 1) === 0 ? 1 : -1);
          arr[bOff + 5] = bBreath;
          arr[bOff + 6] = bIsPaper ? 0.22 : 0.65;
          arr[bOff + 7] = 2000.0 + bSize;
          arr[bOff + 8] = bCol[0];
          arr[bOff + 9] = bCol[1];
          arr[bOff + 10] = bCol[2];
          arr[bOff + 11] = bAlpha > 1 ? 1 : bAlpha;
        }
      }
    }

    return {
      buffers: buffers,
      pool: pool
    };
  }

  ExpLab.createParticles = function (canvas, options) {
    var opts = options || {};
    var count = Math.max(100, Math.floor(Number(opts.count) || 9000));
    var reducedMotion = Boolean(opts.reducedMotion);

    var gl = null;
    var program = null;
    var seedBuffer = null;
    var bufferA = null;
    var bufferB = null;
    var loc = null;

    var frameArrays = null;
    var backingPool = new Float32Array(22 * count * 12);
    for (var pIdx = 0; pIdx < backingPool.length; pIdx += 1024) {
      backingPool[pIdx] = 0;
    }
    var normFrames = null;
    var cssWidth = 1;
    var cssHeight = 1;
    var dpr = 1;
    var uploadedIdxA = -1;
    var uploadedIdxB = -1;
    var destroyed = false;

    var controller = {
      supported: false,
      setFrames: setFrames,
      render: render,
      destroy: destroy
    };

    if (!canvas || typeof canvas.getContext !== 'function') {
      return controller;
    }

    function buildSeedArray() {
      var rng = createRng(0x4558504C);
      var arr = new Float32Array(count * 4);
      for (var i = 0; i < count; i++) {
        var o = i * 4;
        /* Golden-ratio stratified u0 so any contiguous link slice covers [0, 1) evenly without gaps */
        arr[o] = (i * 0.61803398875 + rng() * 0.016) % 1.0;
        /* Stratified departure stagger in [0, 1] for graceful flights */
        arr[o + 1] = ((i * 0.38196601125 + rng() * 0.08) % 1.0);
        /* Signed lateral arc curvature factor in [-0.85, +0.85] */
        arr[o + 2] = (rng() - 0.5) * 1.70;
        /* Random phase angle in [0, 2*PI) */
        arr[o + 3] = rng() * 6.2831853;
      }
      return arr;
    }

    function initGlResources() {
      if (destroyed) { return false; }
      try {
        var initDpr = clamp(Number(root.devicePixelRatio) || 1, 1, 2);
        var initW = Math.max(1, Math.round((canvas.clientWidth || root.innerWidth || 1) * initDpr));
        var initH = Math.max(1, Math.round((canvas.clientHeight || root.innerHeight || 1) * initDpr));
        if (canvas.width !== initW) { canvas.width = initW; }
        if (canvas.height !== initH) { canvas.height = initH; }
        var ctxAttrs = {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          premultipliedAlpha: false,
          preserveDrawingBuffer: false
        };
        gl = canvas.getContext('webgl', ctxAttrs) || canvas.getContext('experimental-webgl', ctxAttrs);
        if (!gl) {
          controller.supported = false;
          return false;
        }

        program = createProgram(gl, VERTEX_SHADER_SRC, FRAGMENT_SHADER_SRC);
        if (!program) {
          controller.supported = false;
          return false;
        }

        loc = {
          a_seed: gl.getAttribLocation(program, 'a_seed'),
          a_posA: gl.getAttribLocation(program, 'a_posA'),
          a_auxA: gl.getAttribLocation(program, 'a_auxA'),
          a_colA: gl.getAttribLocation(program, 'a_colA'),
          a_posB: gl.getAttribLocation(program, 'a_posB'),
          a_auxB: gl.getAttribLocation(program, 'a_auxB'),
          a_colB: gl.getAttribLocation(program, 'a_colB'),
          u_resolution: gl.getUniformLocation(program, 'u_resolution'),
          u_dpr: gl.getUniformLocation(program, 'u_dpr'),
          u_mix: gl.getUniformLocation(program, 'u_mix'),
          u_time: gl.getUniformLocation(program, 'u_time'),
          u_reducedMotion: gl.getUniformLocation(program, 'u_reducedMotion'),
          u_textDim: gl.getUniformLocation(program, 'u_textDim'),
          u_quiet0: gl.getUniformLocation(program, 'u_quiet0'),
          u_quiet1: gl.getUniformLocation(program, 'u_quiet1'),
          u_quietStrength: gl.getUniformLocation(program, 'u_quietStrength')
        };

        seedBuffer = gl.createBuffer();
        bufferA = gl.createBuffer();
        bufferB = gl.createBuffer();
        if (!seedBuffer || !bufferA || !bufferB) {
          controller.supported = false;
          return false;
        }

        var seedData = buildSeedArray();
        gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, seedData, gl.STATIC_DRAW);

        var byteLen = count * 12 * 4;
        gl.bindBuffer(gl.ARRAY_BUFFER, bufferA);
        gl.bufferData(gl.ARRAY_BUFFER, byteLen, gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER, bufferB);
        gl.bufferData(gl.ARRAY_BUFFER, byteLen, gl.DYNAMIC_DRAW);

        uploadedIdxA = -1;
        uploadedIdxB = -1;
        controller.supported = true;
        return true;
      } catch (e) {
        controller.supported = false;
        return false;
      }
    }

    function onContextLost(ev) {
      if (ev && typeof ev.preventDefault === 'function') {
        ev.preventDefault();
      }
      controller.supported = false;
      uploadedIdxA = -1;
      uploadedIdxB = -1;
    }

    function onContextRestored() {
      if (destroyed) { return; }
      if (initGlResources() && normFrames && frameArrays) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    }

    canvas.addEventListener('webglcontextlost', onContextLost, false);
    canvas.addEventListener('webglcontextrestored', onContextRestored, false);

    initGlResources();

    function setFrames(frames, w, h, deviceRatio) {
      if (destroyed || !controller.supported || !gl) { return; }
      if (!Array.isArray(frames) || frames.length === 0) {
        normFrames = null;
        frameArrays = null;
        return;
      }

      try {
        cssWidth = Math.max(1, Number(w) || canvas.clientWidth || 1);
        cssHeight = Math.max(1, Number(h) || canvas.clientHeight || 1);
        dpr = clamp(Number(deviceRatio) || root.devicePixelRatio || 1, 1, 2);

        var pixelW = Math.max(1, Math.round(cssWidth * dpr));
        var pixelH = Math.max(1, Math.round(cssHeight * dpr));
        if (canvas.width !== pixelW) { canvas.width = pixelW; }
        if (canvas.height !== pixelH) { canvas.height = pixelH; }
        gl.viewport(0, 0, pixelW, pixelH);

        var normalized = normalizeFrames(frames, cssWidth, cssHeight);
        var owners = assignParticleOwners(count, normalized);
        var built = buildFrameBuffersData(count, normalized, owners, cssWidth, cssHeight, backingPool);
        frameArrays = built.buffers;
        backingPool = built.pool;
        normFrames = normalized.frames;
        uploadedIdxA = -1;
        uploadedIdxB = -1;
      } catch (e) {
        controller.supported = false;
      }
    }

    function bindFrameBufferAttribs(buf, posLoc, auxLoc, colLoc) {
      var stride = 12 * 4;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      if (posLoc >= 0) {
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 4, gl.FLOAT, false, stride, 0);
      }
      if (auxLoc >= 0) {
        gl.enableVertexAttribArray(auxLoc);
        gl.vertexAttribPointer(auxLoc, 4, gl.FLOAT, false, stride, 16);
      }
      if (colLoc >= 0) {
        gl.enableVertexAttribArray(colLoc);
        gl.vertexAttribPointer(colLoc, 4, gl.FLOAT, false, stride, 32);
      }
    }

    function evalQuietSlot(qA, qB, smoothMix, outRect) {
      var actA = qA[2] > 0.5 && qA[3] > 0.5;
      var actB = qB[2] > 0.5 && qB[3] > 0.5;
      if (actA && actB) {
        outRect[0] = qA[0] + (qB[0] - qA[0]) * smoothMix;
        outRect[1] = qA[1] + (qB[1] - qA[1]) * smoothMix;
        outRect[2] = qA[2] + (qB[2] - qA[2]) * smoothMix;
        outRect[3] = qA[3] + (qB[3] - qA[3]) * smoothMix;
        return 1.0;
      }
      if (actA) {
        outRect[0] = qA[0];
        outRect[1] = qA[1];
        outRect[2] = qA[2];
        outRect[3] = qA[3];
        return 1.0 - smoothMix;
      }
      if (actB) {
        outRect[0] = qB[0];
        outRect[1] = qB[1];
        outRect[2] = qB[2];
        outRect[3] = qB[3];
        return smoothMix;
      }
      outRect[0] = 0;
      outRect[1] = 0;
      outRect[2] = 0;
      outRect[3] = 0;
      return 0.0;
    }

    var quietRect0 = [0, 0, 0, 0];
    var quietRect1 = [0, 0, 0, 0];

    function render(position, timeSeconds) {
      if (destroyed || !controller.supported || !gl || !normFrames || !frameArrays) {
        return;
      }
      var nFrames = normFrames.length;
      if (nFrames === 0) { return; }

      try {
        var maxPos = nFrames - 1;
        var pos = Number(position);
        if (!isFinite(pos)) { pos = 0; }
        pos = clamp(pos, 0, maxPos);

        var idxA = Math.min(maxPos, Math.floor(pos));
        var idxB = Math.min(maxPos, idxA + 1);
        var mix = pos - idxA;

        if (idxA !== uploadedIdxA) {
          gl.bindBuffer(gl.ARRAY_BUFFER, bufferA);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, frameArrays[idxA]);
          uploadedIdxA = idxA;
        }
        if (idxB !== uploadedIdxB) {
          gl.bindBuffer(gl.ARRAY_BUFFER, bufferB);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, frameArrays[idxB]);
          uploadedIdxB = idxB;
        }

        var fA = normFrames[idxA];
        var fB = normFrames[idxB];

        var bgR = fA.bg[0] + (fB.bg[0] - fA.bg[0]) * mix;
        var bgG = fA.bg[1] + (fB.bg[1] - fA.bg[1]) * mix;
        var bgB = fA.bg[2] + (fB.bg[2] - fA.bg[2]) * mix;

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(bgR, bgG, bgB, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(program);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

        gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
        if (loc.a_seed >= 0) {
          gl.enableVertexAttribArray(loc.a_seed);
          gl.vertexAttribPointer(loc.a_seed, 4, gl.FLOAT, false, 16, 0);
        }

        bindFrameBufferAttribs(bufferA, loc.a_posA, loc.a_auxA, loc.a_colA);
        bindFrameBufferAttribs(bufferB, loc.a_posB, loc.a_auxB, loc.a_colB);

        var t = reducedMotion ? 0.0 : (Number(timeSeconds) || 0.0);
        if (!isFinite(t)) { t = 0.0; }

        var smoothMix = mix * mix * (3.0 - 2.0 * mix);
        var qStrength0 = evalQuietSlot(fA.field.quiet[0], fB.field.quiet[0], smoothMix, quietRect0);
        var qStrength1 = evalQuietSlot(fA.field.quiet[1], fB.field.quiet[1], smoothMix, quietRect1);

        var textDimA = fA.field.hasQuiet ? 0.0 : INTERFACE_TEXT_DIM_FACTOR;
        var textDimB = fB.field.hasQuiet ? 0.0 : INTERFACE_TEXT_DIM_FACTOR;
        var textDim = textDimA + (textDimB - textDimA) * smoothMix;

        gl.uniform2f(loc.u_resolution, cssWidth, cssHeight);
        gl.uniform1f(loc.u_dpr, dpr);
        gl.uniform1f(loc.u_mix, mix);
        gl.uniform1f(loc.u_time, t);
        gl.uniform1f(loc.u_reducedMotion, reducedMotion ? 1.0 : 0.0);
        gl.uniform1f(loc.u_textDim, textDim);
        gl.uniform4f(loc.u_quiet0, quietRect0[0], quietRect0[1], quietRect0[2], quietRect0[3]);
        gl.uniform4f(loc.u_quiet1, quietRect1[0], quietRect1[1], quietRect1[2], quietRect1[3]);
        gl.uniform2f(loc.u_quietStrength, qStrength0, qStrength1);

        gl.drawArrays(gl.POINTS, 0, count);
      } catch (e) {
        controller.supported = false;
      }
    }

    function destroy() {
      if (destroyed) { return; }
      destroyed = true;
      controller.supported = false;
      canvas.removeEventListener('webglcontextlost', onContextLost, false);
      canvas.removeEventListener('webglcontextrestored', onContextRestored, false);
      if (gl) {
        try {
          if (seedBuffer) { gl.deleteBuffer(seedBuffer); }
          if (bufferA) { gl.deleteBuffer(bufferA); }
          if (bufferB) { gl.deleteBuffer(bufferB); }
          if (program) { gl.deleteProgram(program); }
        } catch (e) {
          /* ignore cleanup errors on lost context */
        }
      }
      seedBuffer = null;
      bufferA = null;
      bufferB = null;
      program = null;
      gl = null;
      frameArrays = null;
      backingPool = null;
      normFrames = null;
    }

    return controller;
  };
})(typeof window !== 'undefined' ? window : globalThis);
