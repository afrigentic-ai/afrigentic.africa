/* eslint-disable */
// @ts-nocheck
/*
 * Afrigentic "Market stall": the AgentX story in one frame.
 * A shopkeeper records each sale in a notebook. A rush arrives, the notebook can't keep up, the camera
 * moves in on a worried face ("That was too fast to record!"), then AgentX answers on WhatsApp and the
 * face relaxes. Same isometric language and palette as shared/office.js.
 *
 * Usage: <div data-stall data-theme="light|dark"></div> + <script src="/concepts/shared/stall.js" defer>
 *   The element is filled; give it a width (it defaults to aspect-ratio 4/5).
 * API: window.AfrigenticStall.mount(el, { theme, time }) -> { seek(t), play(), pause(), destroy() }
 *   ?stall-t=NN in the page URL freezes every stall at NN seconds (for screenshots).
 * Style hooks: --ao-accent, --ao-font, --ao-mono, --ao-card-bg, --ao-card-fg, --ao-card-muted, --ao-card-border
 * Timeline (35.5 s loop): calm sales 0-6 | rush 6-10.6 (panic: eyes go wide, sweat drops, a jittery
 * shopkeeper) | camera to the face 10.6-12 | worry and speech bubble 12-15 (one bead of sweat) |
 * AgentX chat 14.8-19.6 (relief at 16.9) | hold 15 s to 34.55 | reset 34.55-35.5.
 * No dependencies. Pauses off-screen; a still final frame under prefers-reduced-motion.
 */
(function (global) {
  'use strict';

  var C = Math.cos(Math.PI / 6), U = 40, K = 1.2247, LOOP = 35.5;
  var NS = 'http://www.w3.org/2000/svg';

  var THEMES = {
    light: {
      bg: 'linear-gradient(180deg,#F8F4EE 0%,#F3EDE5 100%)', border: '#E3DED6', dim: '#F5F0E9',
      ground: '#EEE6DC', grid: 'rgba(20,16,14,0.05)', street: '#E6DDD1', curb: '#D9CDBF',
      wallA: '#EADCCB', wallB: '#DECDB8', wallCap: '#FFFFFF', wallEnd: '#CDB9A2',
      wallN: '#E4DDD3', shutter: 'rgba(20,16,14,0.07)', post: ['#D6C8B8', '#C7B7A5', '#BBAA97'],
      awnA: '#F6EEE3', awnB: '#D9C4AB', awnEdge: '#C7AF95',
      shelf: ['#FFFFFF', '#E3D9CC', '#D5C9BA'],
      goods: ['#E8722A', '#3E332C', '#A08070', '#C9A27E', '#5E8C66', '#FFFFFF', '#8C6A52', '#D9C4AB'],
      counter: ['#FFFFFF', '#E6DCCF', '#D8CCBD'], band: '#E2D2BF',
      paper: '#FFFFFF', paperEdge: '#E1D8CC', rule: 'rgba(70,110,160,0.22)', margin: 'rgba(200,80,60,0.35)', ink: '#2A211C',
      phone: ['#2A211C', '#1E1814', '#352A23'], screen: '#45545E',
      tin: ['#C9B9A8', '#B3A290', '#A39280'], coin: '#D3A447', coinEdge: '#B0852F',
      sack: ['#D8C4A4', '#C2AC8A', '#E9DAC0'], bean: '#8C6A52',
      crate: ['#D2B08A', '#BE9B74', '#AE8A63'], tomato: '#C4553A', greens: '#6E8B5A',
      shadow: 'rgba(60,40,25,0.16)', hair: '#1A120E', feature: '#1A120E', slip: '#FFFFFF',
      sweat: '#A9C6D6', sweatEdge: '#6F98AE', eyeWhite: '#FFFFFF',
      retailer: ['#3E332C', '#211A16', '#4A3D35'],
      people: [['#C2B1A1', '#9C8A7A', '#D2C3B5'], ['#A9B4AE', '#7F8C86', '#BCC5C0'], ['#C9A27E', '#A07E5E', '#D8B994'],
        ['#D3B7A5', '#AE9080', '#E0C8B9'], ['#9FA7B3', '#78808C', '#B4BBC5'], ['#B9A27F', '#8F7A5B', '#CBB794']],
      skins: ['#7A4B33', '#5E3A28', '#8B5A3C', '#4A2E20', '#6B4430'],
      bubbleBg: '#FFFFFF', bubbleFg: '#17120F', bubbleBorder: '#E3DED6',
      waWall: '#EFEAE2', waBar: '#FFFFFF', waIn: '#FFFFFF', waOut: '#D9FDD3', waFg: '#17120F', waMuted: '#5E534B',
      waBarBorder: '#E6E0D7', dailyBg: '#FBFAF7', dailyBorder: '#CFC7BC', typing: '#8C847C'
    },
    dark: {
      bg: 'linear-gradient(180deg,#1A1310 0%,#140F0C 100%)', border: 'rgba(245,237,232,0.10)', dim: '#160F0C',
      ground: '#1C1512', grid: 'rgba(245,237,232,0.045)', street: '#181210', curb: '#2A201A',
      wallA: '#2C221C', wallB: '#241B16', wallCap: '#3A2E25', wallEnd: '#181210',
      wallN: '#221A15', shutter: 'rgba(245,237,232,0.05)', post: ['#3B2C23', '#2B2019', '#231A14'],
      awnA: '#3E3027', awnB: '#2B2019', awnEdge: '#4A3A2E',
      shelf: ['#3B2C23', '#2B2019', '#231A14'],
      goods: ['#E8722A', '#F5EDE8', '#A08070', '#C9A27E', '#4F7A57', '#5C4A3C', '#8C6A52', '#3E3027'],
      counter: ['#3B2C23', '#2B2019', '#231A14'], band: '#4A3A2E',
      paper: '#F2E9E2', paperEdge: '#CFC2B6', rule: 'rgba(70,110,160,0.26)', margin: 'rgba(200,80,60,0.4)', ink: '#2A211C',
      phone: ['#100C0A', '#0B0807', '#17110E'], screen: '#2E3A43',
      tin: ['#5C4A3C', '#45372C', '#3A2E25'], coin: '#D3A447', coinEdge: '#A87F2C',
      sack: ['#5C4A3C', '#45372C', '#6B5747'], bean: '#2A201A',
      crate: ['#5C4A3C', '#45372C', '#3A2E25'], tomato: '#B4503A', greens: '#4F7A57',
      shadow: 'rgba(0,0,0,0.32)', hair: '#120C09', feature: '#120C09', slip: '#F2E9E2',
      sweat: '#B4D3E2', sweatEdge: '#7FA9BE', eyeWhite: '#F5EDE8',
      retailer: ['#F2E9E2', '#A8978B', '#FBF6F2'],
      people: [['#5C4A3C', '#3A2C23', '#6B5747'], ['#4E5A55', '#36403C', '#5D6A64'], ['#6B5340', '#4A392C', '#7A6150'],
        ['#6A5A55', '#4A3E3A', '#7A6A64'], ['#474E58', '#30363E', '#565E69'], ['#6B5E45', '#4A412F', '#7A6C52']],
      skins: ['#7A4B33', '#5E3A28', '#8B5A3C', '#4A2E20', '#6B4430'],
      bubbleBg: '#2A201A', bubbleFg: '#F5EDE8', bubbleBorder: 'rgba(245,237,232,0.14)',
      waWall: '#0B141A', waBar: '#1F2C34', waIn: '#202C33', waOut: '#005C4B', waFg: '#E9EDEF', waMuted: '#8696A0',
      waBarBorder: 'rgba(233,237,239,0.06)', dailyBg: '#111B21', dailyBorder: 'rgba(233,237,239,0.18)', typing: '#8696A0'
    }
  };

  // ---------- geometry helpers (same projection as office.js) ----------
  function P(x, y, z) { return [(x - y) * C * U, (x + y) * 0.5 * U - (z || 0) * U]; }
  function f(n) { return Math.round(n * 100) / 100; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ramp(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function ease(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function pts(arr) { return arr.map(function (q) { var p = P(q[0], q[1], q[2]); return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  function poly(arr, fill, extra) { return '<polygon points="' + pts(arr) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function box(x0, y0, z0, w, d, h, t) {
    var x1 = x0 + w, y1 = y0 + d, z1 = z0 + h;
    return poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], t[1]) +
      poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], t[2]) +
      poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], t[0]);
  }
  function cyl(x, y, z0, h, r, side, top) {
    var b = P(x, y, z0), t = P(x, y, z0 + h), rx = f(r * K * U), ry = f(r * 0.7071 * U);
    return '<path d="M' + f(t[0] - rx) + ' ' + f(t[1]) + 'L' + f(b[0] - rx) + ' ' + f(b[1]) +
      'A' + rx + ' ' + ry + ' 0 0 0 ' + f(b[0] + rx) + ' ' + f(b[1]) + 'L' + f(t[0] + rx) + ' ' + f(t[1]) +
      'Z" fill="' + side + '"/><ellipse cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" rx="' + rx + '" ry="' + ry + '" fill="' + top + '"/>';
  }
  function shadow(x, y, r, fill) {
    var p = P(x, y, 0);
    return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r * K * U * 1.35) + '" ry="' + f(r * 0.7071 * U * 1.35) + '" fill="' + fill + '"/>';
  }
  function line(a, b, stroke, w, extra) {
    return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (extra || '') + '/>';
  }

  // A person standing at the origin; translate the group to place it.
  function person(grad, top, skin, hair, k, th) {
    var s = shadow(0, 0, 0.24 * k, th.shadow) + cyl(0, 0, 0, 1.0 * k, 0.24 * k, 'url(#' + grad + ')', top);
    var h = P(0, 0, 1.24 * k), hr = 0.2 * K * U * k;
    s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(hr) + '" fill="' + skin + '"/>';
    s += hairPath(h, hr, hair);
    return s;
  }
  function hairPath(h, hr, fill) {
    return '<path d="M' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'A' + f(hr) + ' ' + f(hr) + ' 0 0 1 ' + f(h[0] + hr) + ' ' + f(h[1] - hr * 0.1) +
      'Q' + f(h[0]) + ' ' + f(h[1] - hr * 0.55) + ' ' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'Z" fill="' + fill + '"/>';
  }

  // ---------- the cast and the timeline ----------
  function rng(seed) {
    return function () {
      seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  var SPOT = [2.55, 3.8];             // where a customer stands to pay
  var RETAILER = [2.7, 2.05];
  var TIN = [1.22, 3.04, 0.98];       // where coins land
  var PHONE = [4.43, 3.01, 0.83];     // where the phone glows
  var T = {
    rush: [6.0, 10.6], zoomIn: [10.6, 12.0], shake: [12.0, 14.6], bubble: [12.25, 14.9],
    reframe: [14.6, 15.4], chatIn: [14.8, 15.35],
    msgs: [15.55, 16.05, 16.85, 18.25, 18.75, 19.55], smile: [16.9, 17.7], out: [34.55, 35.5]
  };
  // sweat during the rush: [start, angle from the top of the head in degrees]; each beads, then falls
  var DROPS = [[6.45, -64], [6.95, 60], [7.45, -50], [8.0, 68], [8.5, -60], [9.0, 54], [9.5, -68], [9.95, 62]];
  var DROP = 'M0 -5.2C1.3 -3.4 2.5 -1.7 2.5 .3A2.5 2.5 0 0 1 -2.5 .3C-2.5 -1.7 -1.3 -3.4 0 -5.2Z';

  function buildCast() {
    var R = rng(20261205), cast = [], pays = [];
    [0.4, 2.45, 4.5].forEach(function (t0, i) {
      var arrive = t0 + 1.1;
      cast.push({ v: [0, 2, 4][i], skin: [0, 2, 1][i], k: 0.9, tIn: t0, dIn: 1.1, enter: [[-2.2, 4.3], [0.6, 4.25], SPOT],
        tOut: arrive + 0.85, dOut: 1.5, exit: [SPOT, [4.2, 4.9], [11.5, 5.5]] });
      pays.push({ t: arrive + 0.12, kind: i === 1 ? 'coin' : 'phone', from: SPOT });
    });
    var slots = [[1.0, 3.8], [1.75, 3.8], [2.5, 3.8], [3.25, 3.8], [4.0, 3.8], [4.75, 3.8],
      [0.9, 4.5], [1.7, 4.5], [2.5, 4.5], [3.3, 4.5], [4.1, 4.5], [4.9, 4.5], [5.6, 4.5],
      [1.4, 5.2], [2.3, 5.2], [3.2, 5.2], [4.1, 5.2], [5.0, 5.2]];
    for (var i = slots.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), tmp = slots[i]; slots[i] = slots[j]; slots[j] = tmp; }
    for (var n = 0; n < 13; n++) {
      var s = [slots[n][0] + (R() - 0.5) * 0.24, slots[n][1] + (R() - 0.5) * 0.2];
      var tIn = 6.05 + n * 0.2, dIn = 0.85 + R() * 0.15, arr = tIn + dIn;
      var leave = Math.max(9.75 + R() * 0.55, arr + 0.35);
      cast.push({ v: Math.floor(R() * 6), skin: Math.floor(R() * 5), k: 0.86 + R() * 0.1, tIn: tIn, dIn: dIn,
        enter: [[-2.4, 4.1 + R() * 1.2], s], tOut: leave, dOut: 0.9 + R() * 0.3,
        exit: [s, [s[0] + 1.8, Math.max(s[1], 5.0) + 0.5 + R() * 0.4], [12.5, 6.2]] });
      pays.push({ t: arr + 0.12 + R() * 0.3, kind: R() < 0.6 ? 'phone' : 'coin', from: s });
    }
    return { cast: cast, pays: pays };
  }

  // Notebook: 7 ruled rows on the counter. Each writing event reveals one stroke.
  var NB = { x0: 2.88, x1: 4.12, y0: 2.8, y1: 3.43, z: 0.805 };
  function rowY(k) { return 2.885 + 0.076 * k; }
  var WRITES = [
    { row: 0, t0: 1.75, t1: 2.3, style: 'neat', len: 0.72 },
    { row: 1, t0: 3.8, t1: 4.35, style: 'neat', len: 0.62 },
    { row: 2, t0: 5.85, t1: 6.4, style: 'neat', len: 0.78 },
    { row: 3, t0: 7.0, t1: 7.5, style: 'messy', len: 0.88 },
    { row: 4, t0: 7.65, t1: 8.0, style: 'scribble', len: 0.55 },
    { row: 6, t0: 8.3, t1: 8.55, style: 'messy', len: 0.34 },
    { row: 5, t0: 9.0, t1: 10.3, style: 'zig', len: 0.92 }
  ];
  function strokePoints(w, R) {
    var out = [], n = w.style === 'zig' ? 22 : 26;
    for (var i = 0; i <= n; i++) {
      var u = i / n, x = 3.02 + w.len * u, y = rowY(w.row), p = P(x, y, NB.z), dy = 0, dx = 0;
      if (w.style === 'neat') dy = 0.75 * Math.sin(i * 1.9) + 0.35 * Math.sin(i * 4.3) - 0.3;
      else if (w.style === 'messy') dy = 1.3 * Math.sin(i * 2.3 + R() * 1.5) + (R() - 0.5) * 1.4 - 0.4;
      else if (w.style === 'scribble') { dy = (i % 2 ? -1 : 1) * (1.6 + R() * 1.6); dx = (R() - 0.5) * 2; }
      else { dy = (i % 2 ? -1 : 1) * (3.4 + R() * 1.4) - 1.2; dx = (R() - 0.5) * 3; }
      out.push([p[0] + dx, p[1] + dy]);
    }
    return out;
  }
  function pointsD(arr) { return arr.map(function (q, i) { return (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1]); }).join(''); }
  function along(arr, u) {
    var x = clamp(u, 0, 1) * (arr.length - 1), i = Math.floor(x), t = x - i;
    if (i >= arr.length - 1) return arr[arr.length - 1];
    return [lerp(arr[i][0], arr[i + 1][0], t), lerp(arr[i][1], arr[i + 1][1], t)];
  }
  function walk(path, u) {
    var L = 0, segs = [];
    for (var i = 1; i < path.length; i++) { var d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); segs.push(d); L += d; }
    var dist = clamp(u, 0, 1) * L;
    for (var k = 0; k < segs.length; k++) {
      if (dist <= segs[k]) { var t = segs[k] ? dist / segs[k] : 0; return [lerp(path[k][0], path[k + 1][0], t), lerp(path[k][1], path[k + 1][1], t)]; }
      dist -= segs[k];
    }
    return path[path.length - 1];
  }

  function moodAt(t) {
    if (t < 6) return 0.25;
    if (t < 7) return lerp(0.25, -0.35, ramp(t, 6, 7));
    if (t < 11) return -0.35;
    if (t < 11.8) return lerp(-0.35, -1, ease(ramp(t, 11, 11.8)));
    if (t < T.smile[0]) return -1;
    if (t < T.smile[1]) return lerp(-1, 1, ease(ramp(t, T.smile[0], T.smile[1])));
    if (t < T.out[0]) return 1;
    return lerp(1, 0.25, ramp(t, T.out[0], T.out[0] + 1));
  }
  function chatState(t) {
    var m = T.msgs;
    if (t < m[0] || t >= T.out[0] + 0.6) return 0;
    for (var i = 1; i < m.length; i++) if (t < m[i]) return i;
    return 6;
  }

  // ---------- static scene ----------
  function buildStatic(id, th) {
    var s = '', i;
    s += '<defs>' +
      '<linearGradient id="' + id + '-rt" x1="0" x2="1"><stop offset="0" stop-color="' + th.retailer[0] + '"/><stop offset="1" stop-color="' + th.retailer[1] + '"/></linearGradient>';
    th.people.forEach(function (c, n) {
      s += '<linearGradient id="' + id + '-p' + n + '" x1="0" x2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient>';
    });
    s += '<filter id="' + id + '-glow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '</defs>';

    // Ground: the pavement in front of the stall, running out of frame; a street beyond it
    s += poly([[0, 0, 0], [16, 0, 0], [16, 18, 0], [-12, 18, 0], [-12, 3.7, 0], [0, 3.7, 0]], th.ground);
    s += poly([[-12, 6.4, 0], [16, 6.4, 0], [16, 18, 0], [-12, 18, 0]], th.street);
    var g = '';
    for (i = -12; i <= 16; i++) { var a = P(i, i < 0 ? 3.7 : 0, 0), b = P(i, 6.4, 0); g += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); }
    for (i = 1; i <= 6; i++) { var c = P(i < 3.7 ? 0 : -12, i, 0), d = P(16, i, 0); g += 'M' + f(c[0]) + ' ' + f(c[1]) + 'L' + f(d[0]) + ' ' + f(d[1]); }
    s += '<path d="' + g + '" stroke="' + th.grid + '" stroke-width="1" fill="none"/>';
    s += line(P(-12, 6.4, 0), P(16, 6.4, 0), th.curb, 3);

    // Back wall: the stall, then a closed neighbour with a shutter; left side wall
    s += poly([[5.6, 0, 0], [16, 0, 0], [16, 0, 2.6], [5.6, 0, 2.6]], th.wallN);
    var sh = '';
    for (i = 0; i < 9; i++) { var z = 0.25 + i * 0.25, a1 = P(6.2, 0, z), b1 = P(9.8, 0, z); sh += 'M' + f(a1[0]) + ' ' + f(a1[1]) + 'L' + f(b1[0]) + ' ' + f(b1[1]); }
    s += '<path d="' + sh + '" stroke="' + th.shutter + '" stroke-width="2" fill="none"/>';
    s += poly([[0, 0, 0], [5.6, 0, 0], [5.6, 0, 2.6], [0, 0, 2.6]], th.wallA);
    s += poly([[0, 0, 0], [0, 3.7, 0], [0, 3.7, 2.6], [0, 0, 2.6]], th.wallB);
    s += poly([[-0.14, -0.14, 2.6], [16, -0.14, 2.6], [16, 0, 2.6], [0, 0, 2.6], [0, 3.7, 2.6], [-0.14, 3.7, 2.6]], th.wallCap);
    s += poly([[-0.14, 3.7, 0], [0, 3.7, 0], [0, 3.7, 2.6], [-0.14, 3.7, 2.6]], th.wallEnd);
    s += box(5.55, 0, 0, 0.12, 0.14, 2.6, th.post);

    // Shelf of goods against the back wall
    s += box(0.45, 0.06, 0, 4.7, 0.42, 1.95, th.shelf);
    var gi = 0;
    for (var r = 0; r < 3; r++) {
      var x = 0.58, zb = 0.06 + r * 0.62;
      while (x < 4.95) {
        var kind = (gi * 7 + r * 3) % 5, col = th.goods[(gi * 3 + r) % th.goods.length], col2 = th.goods[(gi * 3 + r + 2) % th.goods.length];
        if (kind === 0 || kind === 3) {
          s += cyl(x + 0.1, 0.56, zb, 0.32, 0.1, col, col2); x += 0.26;
        } else {
          var w = 0.22 + (kind % 2) * 0.1, h = 0.3 + (kind % 3) * 0.08;
          s += box(x, 0.5, zb, w, 0.1, h, [col2, col, col2]); x += w + 0.06;
        }
        gi++;
      }
    }

    // Striped awning off the top of the back wall
    var n = 10, step = 5.6 / n;
    for (i = 0; i < n; i++) {
      var x0 = i * step, x1 = x0 + step;
      s += poly([[x0, 0, 2.6], [x1, 0, 2.6], [x1, 1.0, 2.3], [x0, 1.0, 2.3]], i % 2 ? th.awnB : th.awnA);
    }
    s += poly([[0, 1.0, 2.3], [5.6, 1.0, 2.3], [5.6, 1.0, 2.18], [0, 1.0, 2.18]], th.awnEdge);
    return s;
  }

  function buildCounter(id, th) {
    var s = '';
    s += box(0.8, 2.75, 0, 4.1, 0.7, 0.78, th.counter);
    s += poly([[0.8, 3.45, 0.52], [4.9, 3.45, 0.52], [4.9, 3.45, 0.6], [0.8, 3.45, 0.6]], th.band);
    // cash tin
    s += box(1.0, 2.88, 0.78, 0.45, 0.32, 0.18, th.tin);
    s += poly([[1.06, 2.94, 0.961], [1.39, 2.94, 0.961], [1.39, 3.14, 0.961], [1.06, 3.14, 0.961]], 'rgba(0,0,0,0.12)');
    // notebook (open, ruled, with a margin line)
    s += poly([[NB.x0, NB.y0, 0.785], [NB.x1, NB.y0, 0.785], [NB.x1, NB.y1, 0.785], [NB.x0, NB.y1, 0.785]], th.paperEdge);
    s += poly([[NB.x0, NB.y0, NB.z], [NB.x1, NB.y0, NB.z], [NB.x1, NB.y1, NB.z], [NB.x0, NB.y1, NB.z]], th.paper);
    var rules = '';
    for (var k = 0; k < 7; k++) { var a = P(NB.x0 + 0.03, rowY(k) + 0.012, NB.z), b = P(NB.x1 - 0.03, rowY(k) + 0.012, NB.z); rules += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); }
    s += '<path d="' + rules + '" stroke="' + th.rule + '" stroke-width=".35" fill="none"/>';
    s += line(P(2.98, NB.y0 + 0.02, NB.z), P(2.98, NB.y1 - 0.02, NB.z), th.margin, 0.35);
    // phone lying on the counter
    s += '<g class="st-cphone">' + box(4.25, 2.9, 0.78, 0.36, 0.22, 0.04, th.phone) +
      '<polygon class="st-screen" points="' + pts([[4.28, 2.92, 0.821], [4.58, 2.92, 0.821], [4.58, 3.1, 0.821], [4.28, 3.1, 0.821]]) + '" fill="' + th.screen + '"/></g>';
    // a crate of tomatoes and greens, and a sack of beans
    s += box(5.0, 2.95, 0, 0.5, 0.45, 0.42, th.crate);
    [[5.1, 3.05], [5.25, 3.02], [5.4, 3.08], [5.13, 3.22], [5.3, 3.2], [5.43, 3.27]].forEach(function (q, i) {
      var p = P(q[0], q[1], 0.47);
      s += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + (i % 3 === 1 ? 3.6 : 3.2) + '" fill="' + (i === 2 || i === 4 ? th.greens : th.tomato) + '"/>';
    });
    s += shadow(0.42, 3.15, 0.27, th.shadow) + cyl(0.42, 3.15, 0, 0.55, 0.27, th.sack[1], th.sack[2]);
    var top = P(0.42, 3.15, 0.55);
    for (var b2 = 0; b2 < 7; b2++) {
      s += '<circle cx="' + f(top[0] + Math.cos(b2 * 2.3) * 5.2) + '" cy="' + f(top[1] + Math.sin(b2 * 2.3) * 2.6) + '" r="1.3" fill="' + th.bean + '"/>';
    }
    return s;
  }

  // ---------- CSS ----------
  var cssDone = false;
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    var st = document.createElement('style');
    st.textContent =
      ':where(.st-wrap){position:relative;display:block;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:22px;isolation:isolate;' +
      'border:1px solid var(--st-border);background:var(--st-bg);font:500 var(--st-fs,14px)/1.38 var(--ao-font,inherit);color:var(--st-wa-fg);' +
      '-webkit-font-smoothing:antialiased}' +
      '.st-wrap>svg{position:absolute;inset:0;width:100%;height:100%;display:block}' +
      '.st-bubble{position:absolute;max-width:56%;padding:.55em .85em .6em;border-radius:1em 1em 1em .3em;background:var(--ao-card-bg,var(--st-bubble-bg));' +
      'color:var(--ao-card-fg,var(--st-bubble-fg));border:1px solid var(--ao-card-border,var(--st-bubble-border));font-weight:650;font-size:1.06em;line-height:1.25;' +
      'letter-spacing:-.005em;box-shadow:0 14px 30px -16px rgba(40,25,15,.45);transform-origin:0 100%;opacity:0;pointer-events:none;will-change:transform,opacity}' +
      '.st-chat{position:absolute;left:4%;right:4%;bottom:3.5%;height:58%;display:flex;flex-direction:column;border-radius:1.15em;overflow:hidden;' +
      'background:var(--st-wa-wall);box-shadow:0 26px 50px -24px rgba(40,25,15,.55),0 0 0 1px var(--st-wa-bar-border);transform:translateY(118%);will-change:transform}' +
      '.st-bar{display:flex;align-items:center;gap:.65em;padding:.62em .8em;background:var(--st-wa-bar);border-bottom:1px solid var(--st-wa-bar-border);flex:none}' +
      '.st-av{width:2.15em;height:2.15em;border-radius:50%;background:var(--ao-accent,#E8722A);display:grid;place-items:center;flex:none}' +
      '.st-av svg{width:1em;height:1em}' +
      '.st-who{line-height:1.2}.st-who b{display:block;font-weight:650;font-size:1em}.st-who span{font-size:.8em;color:var(--st-wa-muted)}' +
      '.st-thread{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;gap:.42em;padding:.75em .72em .8em;overflow:hidden;' +
      '-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 1.4em);mask-image:linear-gradient(to bottom,transparent 0,#000 1.4em)}' +
      '.st-msg{max-width:86%;padding:.48em .72em .52em;border-radius:.8em;box-shadow:0 1px .5px rgba(23,18,15,.13);flex:none}' +
      '.st-out{align-self:flex-end;background:var(--st-wa-out);border-top-right-radius:.25em}' +
      '.st-in{align-self:flex-start;background:var(--st-wa-in);border-top-left-radius:.25em}' +
      '.st-ticks{display:inline-block;vertical-align:-.1em;margin-left:.4em;color:#53BDEB}.st-ticks svg{width:1.05em;height:.72em;display:block}' +
      '.st-daily{padding:.62em .7em .55em;border-radius:.5em;background:var(--st-daily-bg);border:1px dashed var(--st-daily-border);' +
      'font-family:var(--ao-mono,ui-monospace,monospace);font-size:.78em;line-height:1.5;color:var(--st-wa-muted)}' +
      '.st-daily b{display:block;font:800 2.05em/1.04 var(--ao-font,inherit);letter-spacing:-.035em;color:var(--st-wa-fg);margin:.12em 0 .28em}' +
      '.st-daily mark{background:none;color:var(--ao-accent,#E8722A)}' +
      '.st-typing{display:flex;gap:.28em;padding:.72em .8em}' +
      '.st-typing i{width:.42em;height:.42em;border-radius:50%;background:var(--st-typing);animation:st-dot 1s infinite}' +
      '.st-typing i:nth-child(2){animation-delay:.15s}.st-typing i:nth-child(3){animation-delay:.3s}' +
      '.st-hide{display:none}' +
      '.st-pop{animation:st-pop .42s cubic-bezier(.2,.7,.2,1)}' +
      '@keyframes st-dot{50%{transform:translateY(-3px);opacity:.45}}' +
      '@keyframes st-pop{from{opacity:0;transform:translateY(8px) scale(.97)}}' +
      '@media (prefers-reduced-motion:reduce){.st-typing i,.st-pop{animation:none}}';
    document.head.appendChild(st);
  }

  var TICKS = '<span class="st-ticks"><svg viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m1 6 3 3 6-7M6 9l1 0 7-8"/></svg></span>';

  // ---------- mount ----------
  var seq = 0;
  function mount(el, opts) {
    opts = opts || {};
    injectCSS();
    var id = 'st' + (++seq);
    var themeName = opts.theme || el.getAttribute('data-theme') || 'light';
    var th = THEMES[themeName] || THEMES.light;
    var built = buildCast(), cast = built.cast, pays = built.pays;
    var R = rng(77);
    var strokes = WRITES.map(function (w) { return strokePoints(w, R); });

    el.classList.add('st-wrap');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'A shopkeeper writes each sale in a notebook until a rush of customers makes it impossible to keep up. ' +
      'They ask AgentX on WhatsApp what they made today, and AgentX replies: you kept KES 12,450, every Till payment recorded as it landed.');
    [['--st-bg', th.bg], ['--st-border', th.border], ['--st-bubble-bg', th.bubbleBg], ['--st-bubble-fg', th.bubbleFg], ['--st-bubble-border', th.bubbleBorder],
      ['--st-wa-wall', th.waWall], ['--st-wa-bar', th.waBar], ['--st-wa-in', th.waIn], ['--st-wa-out', th.waOut], ['--st-wa-fg', th.waFg],
      ['--st-wa-muted', th.waMuted], ['--st-wa-bar-border', th.waBarBorder], ['--st-daily-bg', th.dailyBg], ['--st-daily-border', th.dailyBorder],
      ['--st-typing', th.typing]].forEach(function (kv) { el.style.setProperty(kv[0], kv[1]); });

    // Retailer: body, then a head group we can lower, shake and give a face
    var rb = P(RETAILER[0], RETAILER[1], 0), hc = P(RETAILER[0], RETAILER[1], 1.24), hr = 0.2 * K * U;
    var retailerBody = shadow(RETAILER[0], RETAILER[1], 0.25, th.shadow) + cyl(RETAILER[0], RETAILER[1], 0, 1.0, 0.25, 'url(#' + id + '-rt)', th.retailer[2]);

    var strokesSVG = strokes.map(function (arr, i) {
      return '<path class="st-ink" pathLength="1" d="' + pointsD(arr) + '" stroke="' + th.ink + '" stroke-width="' + (WRITES[i].style === 'zig' ? 0.95 : 0.85) +
        '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>';
    }).join('');

    var svg = '<svg xmlns="' + NS + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      buildStatic(id, th) +
      '<rect class="st-dim" x="-900" y="-900" width="1800" height="1800" fill="' + th.dim + '" opacity="0"/>' +
      '<g class="st-retailer">' + retailerBody +
      '<g class="st-head"><circle cx="' + f(hc[0]) + '" cy="' + f(hc[1]) + '" r="' + f(hr) + '" fill="' + th.skins[0] + '"/>' +
      hairPath(hc, hr, th.hair) +
      '<g class="st-face" opacity="0" stroke="' + th.feature + '" stroke-linecap="round" fill="none">' +
      '<path class="st-brow-l" stroke-width="' + f(hr * 0.075) + '"/><path class="st-brow-r" stroke-width="' + f(hr * 0.075) + '"/>' +
      '<ellipse class="st-white-l" fill="' + th.eyeWhite + '" stroke="none" opacity="0"/><ellipse class="st-white-r" fill="' + th.eyeWhite + '" stroke="none" opacity="0"/>' +
      '<ellipse class="st-eye-l" fill="' + th.feature + '" stroke="none"/><ellipse class="st-eye-r" fill="' + th.feature + '" stroke="none"/>' +
      '<path class="st-mouth" stroke-width="' + f(hr * 0.075) + '"/></g>' +
      '<g class="st-sweat"></g></g></g>' +
      buildCounter(id, th) +
      '<g class="st-strokes">' + strokesSVG + '</g>' +
      '<g class="st-slip" opacity="0"><rect x="-7" y="-4.8" width="14" height="9.6" rx="1" fill="' + th.slip + '" stroke="' + th.paperEdge + '" stroke-width=".5"/>' +
      '<path d="M-4.8 -1.8H3.8M-4.8 .6H2M-4.8 3H.6" stroke="' + th.ink + '" stroke-width=".6" stroke-linecap="round"/></g>' +
      '<g class="st-arm"><line class="st-arm-l" stroke="' + th.retailer[0] + '" stroke-width="4.2" stroke-linecap="round"/>' +
      '<line class="st-pen" stroke="' + th.ink + '" stroke-width="1.1" stroke-linecap="round"/>' +
      '<circle class="st-hand" r="2.1" fill="' + th.skins[0] + '"/></g>' +
      '<g class="st-people"></g>' +
      '<g class="st-fx"></g>' +
      '</svg>';

    el.innerHTML = svg +
      '<div class="st-bubble" aria-hidden="true">That was too fast to record!</div>' +
      '<div class="st-chat" aria-hidden="true">' +
      '<div class="st-bar"><span class="st-av"><svg viewBox="0 0 24 24" fill="none" stroke="#17120F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 12 4l8 16"/></svg></span>' +
      '<span class="st-who"><b>AgentX</b><span>Business account</span></span></div>' +
      '<div class="st-thread">' +
      '<div class="st-msg st-out st-hide">What did we make today?' + TICKS + '</div>' +
      '<div class="st-msg st-in st-hide"><div class="st-daily">Daily summary<b>You kept KES 12,450</b>Every Till payment recorded as it landed. Cash sales included.</div></div>' +
      '<div class="st-msg st-out st-hide">Who still owes us?' + TICKS + '</div>' +
      '<div class="st-msg st-in st-hide">I’m tracking every debt you told me about until it’s paid. Want the list?</div>' +
      '<div class="st-msg st-in st-typing st-hide"><i></i><i></i><i></i></div>' +
      '</div></div>';

    var svgEl = el.querySelector('svg');
    var q = function (s) { return svgEl.querySelector(s); };
    var headG = q('.st-head'), faceG = q('.st-face'), retailerG = q('.st-retailer'), sweatG = q('.st-sweat');
    var whiteL = q('.st-white-l'), whiteR = q('.st-white-r'), lastSweat = '';
    var browL = q('.st-brow-l'), browR = q('.st-brow-r'), eyeL = q('.st-eye-l'), eyeR = q('.st-eye-r'), mouth = q('.st-mouth');
    var inks = Array.prototype.slice.call(svgEl.querySelectorAll('.st-ink'));
    var dim = q('.st-dim'), strokesG = q('.st-strokes');
    var slip = q('.st-slip'), armL = q('.st-arm-l'), pen = q('.st-pen'), hand = q('.st-hand');
    var peopleG = q('.st-people'), fxG = q('.st-fx'), cphone = q('.st-cphone'), screen = q('.st-screen');
    var armG = q('.st-arm');
    var bubble = el.querySelector('.st-bubble'), chat = el.querySelector('.st-chat');
    var msgs = Array.prototype.slice.call(el.querySelectorAll('.st-thread .st-msg:not(.st-typing)'));
    var typing = el.querySelector('.st-typing'), thread = el.querySelector('.st-thread');

    // People: one group per customer, positioned by transform each frame
    var people = cast.map(function (c, i) {
      var g = document.createElementNS(NS, 'g'), inner = document.createElementNS(NS, 'g');
      var col = th.people[c.v];
      inner.innerHTML = person(id + '-p' + c.v, col[2], th.skins[c.skin], th.hair, c.k, th);
      g.appendChild(inner); g.style.display = 'none';
      peopleG.appendChild(g);
      return { g: g, inner: inner, c: c, i: i };
    });

    // ---------- framing ----------
    var aspect = 0.8, V = {}, chatFrac = 0.6;
    function fitChat() {
      var H = el.clientHeight; if (!H) return;
      var hidden = msgs.map(function (m) { return m.classList.contains('st-hide'); }), tHidden = typing.classList.contains('st-hide');
      msgs.forEach(function (m) { m.classList.remove('st-hide'); }); typing.classList.add('st-hide');
      chat.style.height = 'auto';
      var h = Math.min(chat.offsetHeight + 4, H * 0.66);
      msgs.forEach(function (m, i) { m.classList.toggle('st-hide', hidden[i]); }); typing.classList.toggle('st-hide', tHidden);
      chat.style.height = h.toFixed(1) + 'px';
      chatFrac = h / H;
    }
    function frames() {
      var a = aspect;
      // the stall, the queue and the street in front of it
      var kx = -134, ky = -150, kw = 332, kh = 400, w, h;
      if (a > kw / kh) { h = kh; w = kh * a; } else { w = kw; h = kw / a; }
      var cx = kx + kw / 2, cy = ky + kh / 2 + 4;
      V.full = { x: cx - w / 2, y: cy - h / 2, w: w, h: h };
      var fh = 108, fw = fh * a;
      if (fw < 86) { fw = 86; fh = fw / a; }
      V.face = { x: hc[0] - fw * 0.36, y: hc[1] - fh * 0.42, w: fw, h: fh };
      var free = 1 - chatFrac - 0.035;
      V.chat = { x: hc[0] - fw * 0.36, y: hc[1] - fh * (free * 0.5 + 0.015), w: fw, h: fh };
    }
    function mixV(A, B, t) {
      var ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by = B.y + B.h / 2;
      var w = Math.exp(lerp(Math.log(A.w), Math.log(B.w), t)), h = w * (A.h / A.w);
      // keep the target point steady as the zoom accelerates: weight the centre by zoom progress
      var k = (A.w - w) / ((A.w - B.w) || 1); k = clamp(isFinite(k) ? k : t, 0, 1);
      var cx = lerp(ax, bx, k), cy = lerp(ay, by, k);
      return { x: cx - w / 2, y: cy - h / 2, w: w, h: h };
    }
    function vbAt(t) {
      if (t < T.zoomIn[0]) return V.full;
      if (t < T.zoomIn[1]) return mixV(V.full, V.face, ease(ramp(t, T.zoomIn[0], T.zoomIn[1])));
      if (t < T.reframe[0]) return V.face;
      if (t < T.reframe[1]) { var u = ease(ramp(t, T.reframe[0], T.reframe[1])); return { x: lerp(V.face.x, V.chat.x, u), y: lerp(V.face.y, V.chat.y, u), w: V.face.w, h: V.face.h }; }
      if (t < T.out[0]) return V.chat;
      return mixV(V.chat, V.full, ease(ramp(t, T.out[0], T.out[1])));
    }

    // ---------- sweat ----------
    function drop(x, y, k, op) {
      return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')" opacity="' + f(op) + '">' +
        '<path d="' + DROP + '" fill="' + th.sweat + '" stroke="' + th.sweatEdge + '" stroke-width=".5"/>' +
        '<ellipse cx="-.9" cy=".1" rx=".55" ry=".9" fill="#FFFFFF" opacity=".75"/></g>';
    }
    function sweatSVG(t) {
      var s = '', fade = 1 - ramp(t, 10.5, 11.0);
      if (t > 6.4 && fade > 0) DROPS.forEach(function (d) {
        var u = t - d[0];
        if (u < 0 || u > 1.15) return;
        var a = d[1] * Math.PI / 180, side = d[1] < 0 ? -1 : 1, bead = easeOut(ramp(u, 0, 0.3)), fall = ramp(u, 0.3, 1.15);
        var x = hc[0] + Math.sin(a) * hr * 1.08 + side * 4.5 * fall, y = hc[1] - Math.cos(a) * hr * 1.02 + 26 * fall * fall;
        s += drop(x, y, 1.6 * (0.35 + 0.65 * bead), fade * (1 - ramp(fall, 0.6, 1)));
      });
      if (t > 12.2 && t < 14.8) {   // close-up: one bead at the temple, sliding slowly down
        var v = ramp(t, 12.6, 14.6), b = easeOut(ramp(t, 12.2, 12.6));
        s += drop(hc[0] - hr * 0.93, hc[1] - hr * 0.3 + hr * 0.55 * v * v, 0.5 * (0.4 + 0.6 * b), 1 - ramp(t, 14.4, 14.8));
      }
      return s;
    }

    // ---------- render one moment ----------
    var lastState = -1, lastOrder = '', live = false;
    function render(t) {
      var vb = vbAt(t), zoom = V.full.w / vb.w;
      svgEl.setAttribute('viewBox', f(vb.x) + ' ' + f(vb.y) + ' ' + f(vb.w) + ' ' + f(vb.h));

      // customers
      var order = [];
      people.forEach(function (p) {
        var c = p.c, end = c.tOut + c.dOut;
        if (t < c.tIn || t > end) { if (p.g.style.display !== 'none') p.g.style.display = 'none'; return; }
        var pos, moving, alpha = 1;
        if (t < c.tIn + c.dIn) { var u = smooth(ramp(t, c.tIn, c.tIn + c.dIn)); pos = walk(c.enter, u); moving = true; alpha = ramp(t, c.tIn, c.tIn + 0.25); }
        else if (t < c.tOut) { pos = c.enter[c.enter.length - 1]; moving = false; }
        else { var u2 = ramp(t, c.tOut, end); u2 = u2 * u2 * (2 - u2) * 0.5 + u2 * 0.5; pos = walk(c.exit, u2); moving = true; alpha = 1 - ramp(t, end - 0.3, end); }
        var sp = P(pos[0], pos[1], 0), bob = moving ? -1.5 * Math.abs(Math.sin((t - c.tIn) * Math.PI * 3.4)) : 0;
        p.g.style.display = '';
        p.g.setAttribute('transform', 'translate(' + f(sp[0]) + ' ' + f(sp[1]) + ')');
        p.inner.setAttribute('transform', 'translate(0 ' + f(bob) + ')');
        p.g.setAttribute('opacity', alpha.toFixed(2));
        order.push({ p: p, d: pos[0] + pos[1] });
      });
      order.sort(function (a, b) { return a.d - b.d; });
      var key = order.map(function (o) { return o.p.i; }).join(',');
      if (key !== lastOrder) { order.forEach(function (o) { peopleG.appendChild(o.p.g); }); lastOrder = key; }

      // notebook strokes
      var writing = null, rushOn = t >= T.rush[0] && t < T.rush[1];
      WRITES.forEach(function (w, i) {
        var u = ramp(t, w.t0, w.t1);
        inks[i].setAttribute('stroke-dashoffset', f(1 - u));
        if (t >= w.t0 && t < w.t1) writing = { i: i, u: u };
      });

      dim.setAttribute('opacity', f(0.5 * clamp((zoom - 1.4) / 1.6, 0, 1)));

      // payments: phone glow and rings, coins into the tin
      var fx = '', glow = 0;
      pays.forEach(function (py) {
        var dt = t - py.t;
        if (dt < 0 || dt > 0.7) return;
        if (py.kind === 'phone') {
          glow = Math.max(glow, 1 - dt / 0.45);
          var pc = P(PHONE[0], PHONE[1], PHONE[2]), rr = 3 + dt * 22;
          fx += '<circle cx="' + f(pc[0]) + '" cy="' + f(pc[1]) + '" r="' + f(rr) + '" fill="none" stroke="#E8722A" stroke-width="1.4" opacity="' + f(Math.max(0, 0.75 - dt)) + '"/>';
        } else if (dt < 0.55) {
          var a = P(py.from[0], py.from[1], 0.85), b = P(TIN[0], TIN[1], TIN[2]), u3 = dt / 0.55;
          var x = lerp(a[0], b[0], u3), y = lerp(a[1], b[1], u3) - Math.sin(u3 * Math.PI) * 22;
          fx += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="3.2" ry="' + f(1.4 + Math.abs(Math.sin(u3 * 9)) * 1.8) + '" fill="' + th.coin + '" stroke="' + th.coinEdge + '" stroke-width=".5"/>';
        }
      });
      fxG.innerHTML = fx;
      screen.setAttribute('fill', glow > 0 ? '#E8722A' : th.screen);
      if (glow > 0) screen.setAttribute('filter', 'url(#' + id + '-glow)'); else screen.removeAttribute('filter');

      // a slip of paper escapes during the rush
      var su = ramp(t, 9.2, 11.0);
      if (su > 0 && su < 1) {
        var s0 = P(NB.x1 - 0.1, NB.y0 + 0.12, NB.z);
        var sx = s0[0] + su * 70 + Math.sin(su * 9) * 7, sy = s0[1] - su * 62 + Math.sin(su * 5) * 4;
        slip.setAttribute('transform', 'translate(' + f(sx) + ' ' + f(sy) + ') rotate(' + f(su * 520) + ') scale(' + f(1 + su * 0.25) + ')');
        slip.setAttribute('opacity', f(su < 0.08 ? su / 0.08 : 1 - Math.max(0, su - 0.65) / 0.35));
      } else slip.setAttribute('opacity', '0');

      // face: mood, lowered head, a slow sideways shake
      // panic in the rush: a quick jitter of the whole shopkeeper, wide darting eyes, sweat
      var panic = smooth(ramp(t, 6.2, 6.6)) * (1 - smooth(ramp(t, 10.2, 10.7)));
      var jx = 0, jy = 0;
      if (panic > 0) {
        var amp = panic * (0.75 + 0.55 * Math.max(0, Math.sin(t * 3.1)));
        jx = amp * 1.15 * Math.sin(t * Math.PI * 2 * 9); jy = amp * 0.45 * Math.sin(t * Math.PI * 2 * 13 + 1);
      }
      retailerG.setAttribute('transform', 'translate(' + f(jx) + ' ' + f(jy) + ')');
      var widen = smooth(ramp(t, 6.3, 6.8)) * (1 - smooth(ramp(t, 10.8, 11.8)));
      var sw = sweatSVG(t);
      if (sw !== lastSweat) { sweatG.innerHTML = sw; lastSweat = sw; }

      var m = moodAt(t), sad = Math.max(0, -m), lower = sad * hr * 0.22;
      var env = smooth(ramp(t, T.shake[0], T.shake[0] + 0.4)) * (1 - smooth(ramp(t, T.shake[1] - 0.6, T.shake[1])));
      var ang = env * 7 * Math.sin((t - T.shake[0]) / 1.3 * Math.PI * 2);
      headG.setAttribute('transform', 'rotate(' + f(ang) + ' ' + f(hc[0]) + ' ' + f(hc[1] + hr) + ') translate(0 ' + f(lower) + ')');
      var cIn = easeOut(ramp(t, T.chatIn[0], T.chatIn[1])), cOut = ease(ramp(t, T.out[0], T.out[0] + 0.6)), chatOn = cIn * (1 - cOut);
      var look = chatOn * hr * 0.07;   // eyes drop to the chat while it is open
      // the face shows in the close-up, and already in the wide shot while the eyes are wide in the rush
      var alarm = t < T.zoomIn[1] ? smooth(ramp(t, 6.3, 6.8)) : 0;
      faceG.setAttribute('opacity', f(Math.max(clamp((zoom - 1.7) / 1.1, 0, 1), alarm)));
      var ey = hc[1] + hr * (0.06 + 0.07 * sad) + look, er = hr * 0.09 * (1 + 0.3 * widen), squash = 1 - 0.4 * Math.max(0, m - 0.4) / 0.6;
      var dart = widen * hr * 0.08 * Math.sin(t * 5.3), wr = hr * (0.09 + 0.15 * widen);
      eyeL.setAttribute('cx', f(hc[0] - hr * 0.36 + dart)); eyeL.setAttribute('cy', f(ey)); eyeL.setAttribute('rx', f(er)); eyeL.setAttribute('ry', f(er * squash));
      eyeR.setAttribute('cx', f(hc[0] + hr * 0.36 + dart)); eyeR.setAttribute('cy', f(ey)); eyeR.setAttribute('rx', f(er)); eyeR.setAttribute('ry', f(er * squash));
      [[whiteL, -1], [whiteR, 1]].forEach(function (w) {
        w[0].setAttribute('cx', f(hc[0] + w[1] * hr * 0.36)); w[0].setAttribute('cy', f(ey));
        w[0].setAttribute('rx', f(wr)); w[0].setAttribute('ry', f(wr * 1.12)); w[0].setAttribute('opacity', f(widen));
      });
      var by = hc[1] - hr * (0.2 + 0.05 * Math.max(0, m) + 0.16 * widen), inner = hr * 0.13 * sad;
      browL.setAttribute('d', 'M' + f(hc[0] - hr * 0.55) + ' ' + f(by + hr * 0.02) + 'L' + f(hc[0] - hr * 0.2) + ' ' + f(by - inner));
      browR.setAttribute('d', 'M' + f(hc[0] + hr * 0.55) + ' ' + f(by + hr * 0.02) + 'L' + f(hc[0] + hr * 0.2) + ' ' + f(by - inner));
      var my = hc[1] + hr * (0.5 - 0.1 * m), cy2 = hc[1] + hr * (0.5 + 0.22 * m), mw = hr * 0.27;
      mouth.setAttribute('d', 'M' + f(hc[0] - mw) + ' ' + f(my) + 'Q' + f(hc[0]) + ' ' + f(cy2) + ' ' + f(hc[0] + mw) + ' ' + f(my));

      // arm: rests by the notebook, writes, scrambles in the rush; out of shot in the close-up
      var shoulder = [rb[0] - 7.5 + jx, hc[1] + hr + 7.5 + jy], tip;
      if (writing) {
        tip = along(strokes[writing.i], writing.u);
        if (WRITES[writing.i].style !== 'neat') { tip = [tip[0] + Math.sin(t * 41) * 0.8, tip[1] + Math.cos(t * 37) * 0.8]; }
      } else if (rushOn) {
        var mid = P(3.5, 3.08, NB.z); tip = [mid[0] + Math.sin(t * 13) * 5, mid[1] + Math.cos(t * 17) * 2.5];
      } else { var rest = P(3.1, 3.3, NB.z); tip = [rest[0], rest[1]]; }
      var handP = [tip[0] + 2.2, tip[1] - 3.6];
      armL.setAttribute('x1', f(shoulder[0])); armL.setAttribute('y1', f(shoulder[1])); armL.setAttribute('x2', f(handP[0])); armL.setAttribute('y2', f(handP[1]));
      hand.setAttribute('cx', f(handP[0])); hand.setAttribute('cy', f(handP[1]));
      pen.setAttribute('x1', f(tip[0])); pen.setAttribute('y1', f(tip[1])); pen.setAttribute('x2', f(tip[0] + 3.6)); pen.setAttribute('y2', f(tip[1] - 6.2));
      armG.setAttribute('opacity', f(1 - clamp((zoom - 1.25) / 0.7, 0, 1)));
      strokesG.setAttribute('opacity', f((1 - ramp(t, T.out[0] + 0.3, T.out[1] - 0.1)) * (1 - 0.9 * chatOn)));

      // speech bubble, placed against the current camera
      var bIn = ramp(t, T.bubble[0], T.bubble[0] + 0.28), bOut = ramp(t, T.bubble[1] - 0.3, T.bubble[1]), bo = easeOut(bIn) * (1 - bOut);
      if (bo > 0) {
        var ax = hc[0] + hr * 0.62, ay = hc[1] - hr * 1.12;
        var W = el.clientWidth, bx = (ax - vb.x) / vb.w * W;
        bubble.style.left = Math.max(W * 0.04, Math.min(bx, W * 0.96 - bubble.offsetWidth)).toFixed(1) + 'px';
        bubble.style.top = ((ay - vb.y) / vb.h * 100).toFixed(2) + '%';
        bubble.style.opacity = bo.toFixed(2);
        bubble.style.transform = 'translateY(-100%) scale(' + (0.86 + 0.14 * easeOut(bIn)).toFixed(3) + ')';
      } else bubble.style.opacity = '0';

      // WhatsApp panel
      chat.style.transform = 'translateY(' + ((1 - cIn + cOut) * 118).toFixed(2) + '%)';
      var stt = chatState(t);
      if (stt !== lastState) {
        var show = [stt >= 1, stt >= 3, stt >= 4, stt >= 6], typingAt = stt === 2 ? 1 : stt === 5 ? 3 : -1;
        msgs.forEach(function (mEl, i) {
          var was = !mEl.classList.contains('st-hide');
          mEl.classList.toggle('st-hide', !show[i]);
          mEl.classList.remove('st-pop');
          if (show[i] && !was && live && stt === lastState + 1) { void mEl.offsetWidth; mEl.classList.add('st-pop'); }
        });
        typing.classList.toggle('st-hide', typingAt < 0);
        if (typingAt >= 0) thread.insertBefore(typing, msgs[typingAt]);
        lastState = stt;
      }
    }

    // ---------- clock ----------
    var t = 0, raf = 0, running = false, last = 0, visible = false, frozen = null;
    var url = (global.location && global.location.search) || '';
    var mt = /[?&]stall-t=([\d.]+)/.exec(url);
    if (opts.time != null) frozen = +opts.time; else if (mt) frozen = +mt[1];
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce && frozen == null) frozen = 26;  // the end state: chat answered, retailer relieved

    function tick(now) {
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
      t = (t + dt) % LOOP;
      live = true; render(t);
      raf = requestAnimationFrame(tick);
    }
    function play() { if (frozen != null || running) return; running = true; last = 0; raf = requestAnimationFrame(tick); }
    function pause() { running = false; cancelAnimationFrame(raf); }

    var ro = new ResizeObserver(function (en) {
      var r = en[0].contentRect; if (!r.width || !r.height) return;
      aspect = r.width / r.height;
      el.style.setProperty('--st-fs', clamp(r.width * 0.0272, 12.5, 15.5).toFixed(2) + 'px');
      fitChat(); frames(); live = false; render(frozen != null ? frozen : t); live = running;
    });
    fitChat(); frames(); render(frozen != null ? frozen : 0);
    ro.observe(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitChat(); frames(); render(frozen != null ? frozen : t); });

    var io = new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) play(); else pause();
    }, { threshold: 0.15 });
    io.observe(el);

    return {
      seek: function (s) { t = ((+s % LOOP) + LOOP) % LOOP; live = false; lastState = -1; render(t); },
      play: function () { frozen = null; if (visible) play(); },
      pause: pause,
      destroy: function () { pause(); io.disconnect(); ro.disconnect(); }
    };
  }

  function mountAll(sel) {
    document.querySelectorAll(sel || '[data-stall]').forEach(function (el) { if (!el.__stall) el.__stall = mount(el); });
  }

  global.AfrigenticStall = { mount: mount, mountAll: mountAll, themes: THEMES, loop: LOOP };
})(window);

export default window.AfrigenticStall;
