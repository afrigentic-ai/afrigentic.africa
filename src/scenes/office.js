/* eslint-disable */
// @ts-nocheck
/*
 * Afrigentic "AI office": an isometric scene of a fleet of agents at work in one business.
 * Act 1 (18.3 s): three visitors walk in, the door camera counts each one, a packet travels to the vision
 * agent and on to the manager; M-Pesa payments land at the till (AgentX), go to the Odoo analyst, then to
 * the manager.
 * Act 2 (15.6 s): a hooded visitor with a bag is counted at the door and walks to the shelves. The view
 * zooms in, a shelf camera appears with a grey cone, the visitor slips an item into the bag, the cone turns
 * orange and their tag changes from "person" to "suspect". A packet runs to the manager, whose card shows
 * the alert; the view zooms out, the visitor leaves, and act 1 starts again.
 *
 * Usage: <div data-ai-office data-theme="dark|light"></div> + <script src="/concepts/shared/office.js" defer>
 * Style hooks (CSS custom properties on the container or any ancestor):
 *   --ao-accent, --ao-font, --ao-mono, --ao-card-bg, --ao-card-fg, --ao-card-muted, --ao-card-border
 * No dependencies. Pauses off-screen; static (act 1) under prefers-reduced-motion.
 * Seek: opts.seek or ?office-t=<seconds> freezes the scene at that second of the full loop (screenshots).
 */
(function (global) {
  'use strict';

  var C = Math.cos(Math.PI / 6), S = 0.5, U = 40, K = 1.2247;
  var W = 11, D = 8, WALL = 3;
  var NF = new Intl.NumberFormat('en-KE');

  var THEMES = {
    dark: {
      floorTop: '#1C1512', floorLeft: '#130E0B', floorRight: '#0E0A08', grid: 'rgba(245,237,232,0.045)',
      wallA: '#211915', wallB: '#1A1310', wallCap: '#2E241D', wallEnd: '#120D0B',
      window: 'rgba(232,150,90,0.13)', frame: 'rgba(245,237,232,0.10)', light: 'rgba(245,170,110,0.055)',
      door: 'rgba(245,200,160,0.20)', doorFrame: '#2E241D',
      deskTop: '#3B2C23', deskLeft: '#2B2019', deskRight: '#231A14',
      monitor: ['#17110E', '#100C0A', '#1F1712'],
      robotA: '#F2E9E2', robotB: '#A8978B', robotTop: '#FBF6F2', headA: '#FFFFFF', headB: '#B9A99D',
      humanA: '#5C4A3C', humanB: '#3A2C23', humanTop: '#6B5747', skin: '#7A4B33', hair: '#1A120E',
      visor: '#E8722A', plant: '#4F7A57', plantDark: '#355640', pot: ['#5C4A3C', '#45372C', '#3A2E25'],
      shelf: ['#3B2C23', '#2B2019', '#231A14'], books: ['#E8722A', '#A08070', '#F5EDE8', '#5C4A3C', '#C9A27E'],
      till: ['#2E241D', '#221A14', '#1A140F'], shadow: 'rgba(0,0,0,0.32)', path: 'rgba(232,114,42,0.30)',
      cone: 'rgba(232,114,42,0.075)', line: 'rgba(232,114,42,0.85)', leader: 'rgba(245,237,232,0.28)',
      suspectA: '#4A505C', suspectB: '#2A2E36', hoodTop: '#5A616E', hood: '#363B45', bag: '#8A6646',
      tag: '#A8978B', tagInk: '#0E0A08', cone2: 'rgba(245,237,232,0.07)', coneAlert: 'rgba(232,114,42,0.2)',
      item: ['#E9C9A4', '#C9A27E', '#B08A66']
    },
    light: {
      floorTop: '#EEE6DC', floorLeft: '#D9CDBF', floorRight: '#CCBEAE', grid: 'rgba(20,16,14,0.055)',
      wallA: '#F7F2EC', wallB: '#EBE3D9', wallCap: '#FFFFFF', wallEnd: '#DDD2C5',
      window: 'rgba(232,114,42,0.10)', frame: 'rgba(20,16,14,0.12)', light: 'rgba(255,255,255,0.45)',
      door: 'rgba(255,236,214,0.95)', doorFrame: '#D6CABB',
      deskTop: '#FFFFFF', deskLeft: '#E3D9CC', deskRight: '#D5C9BA',
      monitor: ['#2A211C', '#1E1814', '#352A23'],
      robotA: '#2E2520', robotB: '#14100E', robotTop: '#3E332C', headA: '#4A3D35', headB: '#1A1411',
      humanA: '#C2B1A1', humanB: '#9C8A7A', humanTop: '#D2C3B5', skin: '#7A4B33', hair: '#1A120E',
      visor: '#E8722A', plant: '#5E8C66', plantDark: '#41694B', pot: ['#C9B9A8', '#B3A290', '#A39280'],
      shelf: ['#FFFFFF', '#E3D9CC', '#D5C9BA'], books: ['#E8722A', '#14100E', '#A08070', '#5C4A3C', '#C9A27E'],
      till: ['#FFFFFF', '#E3D9CC', '#D5C9BA'], shadow: 'rgba(60,40,25,0.16)', path: 'rgba(232,114,42,0.38)',
      cone: 'rgba(232,114,42,0.08)', line: 'rgba(214,92,24,0.9)', leader: 'rgba(20,16,14,0.30)',
      suspectA: '#3B414C', suspectB: '#1F232A', hoodTop: '#4A515D', hood: '#2A2F37', bag: '#6B4E36',
      tag: '#6F655D', tagInk: '#FFFFFF', cone2: 'rgba(20,16,14,0.09)', coneAlert: 'rgba(232,114,42,0.2)',
      item: ['#E9C9A4', '#C9A27E', '#B08A66']
    }
  };

  // at: where the card sits (iso coords); to: the station it points at; align: card above or below its anchor
  var DEFAULT_CARDS = {
    door: { title: 'Door camera', line: 'Counted {n} clients in', n: 287, at: [0, 7.2, 4.5], to: [0.37, 6.8, 2.56], align: 'above' },
    till: { title: 'AgentX', line: 'Recorded KES {n} from M-Pesa', n: 48200, at: [3.6, 0, 4.7], to: [5.4, 1.08, 1.75], align: 'above' },
    odoo: { title: 'Odoo analyst', line: '3 supplier orders late', at: [9.9, 0, 4.2], to: [8.4, 2.05, 1.75], align: 'above' },
    boss: { title: 'Manager', line: 'Daily report sent 07:00', alert: 'Alert: possible theft at the shelves', at: [7.4, 8.9, -0.4], to: [6.6, 5.08, 1.5], align: 'below' }
  };

  var PATHS = {
    camToVision: [[0.25, 6.1], [0.9, 6.1], [0.9, 4.6], [1.6, 4.6]],
    visionToBoss: [[3.2, 4.4], [4.6, 4.4], [4.6, 6.0], [5.8, 6.0]],
    tillToOdoo: [[6.6, 2.0], [7.55, 2.0], [7.55, 3.0]],
    odooToBoss: [[8.4, 3.6], [8.4, 6.0], [7.4, 6.0]]
  };
  // act 2 only: the shelf camera reports to the manager
  var SHELF_PATH = [[10.1, 0.7], [10.1, 6.0], [7.4, 6.0]];

  // ---------- timeline (seconds) ----------
  var VCYC = 6.1, ACT1 = 3 * VCYC;                     // act 1: three ordinary visitors
  var XCOUNT = 4.4 * 1.9 / 4.1;                        // when an act-1 visitor crosses the counting line
  // act 2: the suspect's walk from the door to the end of the shelves
  var ROUTE = [[-0.5, 6.8], [2.0, 6.8], [3.7, 4.6], [3.9, 3.0], [6.85, 2.7], [6.62, 0.82]];
  var RLEN = lengthOf(ROUTE), WALK = 1.5;
  var T2 = {                                           // act-2 local times
    count: 1.9 / WALK, walk: RLEN / WALK, zoomIn: [5.3, 7.3], cam: [5.4, 6.4], grab: [8.3, 9.5],
    alert: 9.5, send: 9.8, zoomOut: [10.4, 12.2], leave: [11.2, 13.4], fade: [12.9, 13.4],
    camOut: [14.2, 15.0], calm: 15.0, end: 15.6
  };
  var LOOP = ACT1 + T2.end;
  var ITEM = [7.55, 0.6, 0.85, 0.26, 0.1, 0.24];       // the boxed item on the shelf (x, y, z, w, d, h)

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ramp(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function ease(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function P(x, y, z) { return [(x - y) * C * U, (x + y) * S * U - (z || 0) * U]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function pts(arr) {
    return arr.map(function (q) { var p = P(q[0], q[1], q[2]); return f(p[0]) + ',' + f(p[1]); }).join(' ');
  }
  function poly(arr, fill, extra) { return '<polygon points="' + pts(arr) + '" fill="' + fill + '"' + (extra || '') + '/>'; }

  function box(x0, y0, z0, w, d, h, t) {
    var x1 = x0 + w, y1 = y0 + d, z1 = z0 + h;
    return poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], t[1]) +
      poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], t[2]) +
      poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], t[0]);
  }

  function cyl(x, y, z0, h, r, fillSide, fillTop) {
    var b = P(x, y, z0), t = P(x, y, z0 + h), rx = f(r * K * U), ry = f(r * 0.7071 * U);
    return '<path d="M' + f(t[0] - rx) + ' ' + f(t[1]) + 'L' + f(b[0] - rx) + ' ' + f(b[1]) +
      'A' + rx + ' ' + ry + ' 0 0 0 ' + f(b[0] + rx) + ' ' + f(b[1]) + 'L' + f(t[0] + rx) + ' ' + f(t[1]) +
      'Z" fill="' + fillSide + '"/>' +
      '<ellipse cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" rx="' + rx + '" ry="' + ry + '" fill="' + fillTop + '"/>';
  }

  function shadow(x, y, r, th) {
    var p = P(x, y, 0);
    return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r * K * U * 1.35) + '" ry="' + f(r * 0.7071 * U * 1.35) + '" fill="' + th.shadow + '"/>';
  }

  function robot(x, y, id, th) {
    var s = '<g>' + shadow(x, y, 0.27, th) + cyl(x, y, 0, 0.95, 0.27, 'url(#' + id + '-rb)', th.robotTop);
    var h = P(x, y, 1.27), hr = 0.25 * K * U;
    s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(hr) + '" fill="url(#' + id + '-rh)"/>';
    s += '<rect x="' + f(h[0] - hr * 0.62) + '" y="' + f(h[1] - hr * 0.12) + '" width="' + f(hr * 1.24) + '" height="' + f(hr * 0.36) +
      '" rx="' + f(hr * 0.18) + '" fill="' + th.visor + '" filter="url(#' + id + '-glow)"/>';
    var a0 = P(x, y, 1.52), a1 = P(x, y, 1.74);
    s += '<line x1="' + f(a0[0]) + '" y1="' + f(a0[1]) + '" x2="' + f(a1[0]) + '" y2="' + f(a1[1]) + '" stroke="' + th.robotB + '" stroke-width="1.6"/>';
    s += '<circle cx="' + f(a1[0]) + '" cy="' + f(a1[1]) + '" r="2.6" fill="' + th.visor + '"/>';
    return s + '</g>';
  }

  function human(x, y, id, th, scale) {
    var k = scale || 1;
    var s = '<g>' + shadow(x, y, 0.24 * k, th) + cyl(x, y, 0, 1.0 * k, 0.24 * k, 'url(#' + id + '-hb)', th.humanTop);
    var h = P(x, y, 1.0 * k + 0.24 * k), hr = 0.2 * K * U * k;
    s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(hr) + '" fill="' + th.skin + '"/>';
    s += '<path d="M' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'A' + f(hr) + ' ' + f(hr) + ' 0 0 1 ' + f(h[0] + hr) + ' ' + f(h[1] - hr * 0.1) +
      'Q' + f(h[0]) + ' ' + f(h[1] - hr * 0.55) + ' ' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'Z" fill="' + th.hair + '"/>';
    return s + '</g>';
  }

  function desk(cx, cy, w, d, th, monitor) {
    var x0 = cx - w / 2, y0 = cy - d / 2, s = '';
    s += box(x0, y0, 0, w, d, 0.72, [th.deskTop, th.deskLeft, th.deskRight]);
    if (monitor) {
      var y1 = y0 + d;
      s += box(cx - 0.45, y1 - 0.2, 0.72, 0.9, 0.07, 0.52, th.monitor);
      var a = P(cx - 0.45, y1 - 0.2, 1.245), b = P(cx + 0.45, y1 - 0.2, 1.245);
      s += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + th.visor + '" stroke-opacity=".7" stroke-width="1.4"/>';
    }
    return s;
  }

  function plant(x, y, th, h) {
    var s = shadow(x, y, 0.22, th) + box(x - 0.2, y - 0.2, 0, 0.4, 0.4, 0.42, th.pot);
    var c = P(x, y, 0.42 + (h || 0.6));
    var r = 13;
    s += '<ellipse cx="' + f(c[0] - 6) + '" cy="' + f(c[1] + 6) + '" rx="' + r + '" ry="' + (r + 6) + '" fill="' + th.plantDark + '"/>';
    s += '<ellipse cx="' + f(c[0] + 7) + '" cy="' + f(c[1] + 2) + '" rx="' + (r - 1) + '" ry="' + (r + 8) + '" fill="' + th.plant + '"/>';
    s += '<ellipse cx="' + f(c[0]) + '" cy="' + f(c[1] - 8) + '" rx="' + (r - 3) + '" ry="' + (r + 4) + '" fill="' + th.plant + '"/>';
    return s;
  }

  function pathD(arr) {
    return arr.map(function (q, i) { var p = P(q[0], q[1], 0); return (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); }).join('');
  }

  function buildSVG(id, th) {
    var s = '';
    s += '<defs>' +
      '<linearGradient id="' + id + '-rb" x1="0" x2="1"><stop offset="0" stop-color="' + th.robotA + '"/><stop offset="1" stop-color="' + th.robotB + '"/></linearGradient>' +
      '<radialGradient id="' + id + '-rh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + th.headA + '"/><stop offset="1" stop-color="' + th.headB + '"/></radialGradient>' +
      '<linearGradient id="' + id + '-hb" x1="0" x2="1"><stop offset="0" stop-color="' + th.humanA + '"/><stop offset="1" stop-color="' + th.humanB + '"/></linearGradient>' +
      '<linearGradient id="' + id + '-sb" x1="0" x2="1"><stop offset="0" stop-color="' + th.suspectA + '"/><stop offset="1" stop-color="' + th.suspectB + '"/></linearGradient>' +
      '<filter id="' + id + '-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '</defs>';

    // Floor slab
    s += poly([[0, D, 0], [W, D, 0], [W, D, -0.35], [0, D, -0.35]], th.floorLeft);
    s += poly([[W, 0, 0], [W, D, 0], [W, D, -0.35], [W, 0, -0.35]], th.floorRight);
    s += poly([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]], th.floorTop);
    var g = '';
    for (var i = 1; i < W; i++) { var a = P(i, 0, 0), b = P(i, D, 0); g += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); }
    for (var j = 1; j < D; j++) { var c = P(0, j, 0), d = P(W, j, 0); g += 'M' + f(c[0]) + ' ' + f(c[1]) + 'L' + f(d[0]) + ' ' + f(d[1]); }
    s += '<path d="' + g + '" stroke="' + th.grid + '" stroke-width="1" fill="none"/>';

    // Window light on the floor
    [[1.3, 2.6], [2.8, 4.1], [4.3, 5.6], [5.8, 6.9]].forEach(function (q) {
      s += poly([[q[0], 0.15, 0], [q[1], 0.15, 0], [q[1] + 0.9, 2.5, 0], [q[0] + 0.9, 2.5, 0]], th.light);
    });

    // Back walls
    s += poly([[0, 0, 0], [W, 0, 0], [W, 0, WALL], [0, 0, WALL]], th.wallA);
    s += poly([[0, 0, 0], [0, D, 0], [0, D, WALL], [0, 0, WALL]], th.wallB);
    s += poly([[-0.16, -0.16, WALL], [W, -0.16, WALL], [W, 0, WALL], [0, 0, WALL], [0, D, WALL], [-0.16, D, WALL]], th.wallCap);
    s += poly([[-0.16, D, 0], [0, D, 0], [0, D, WALL], [-0.16, D, WALL]], th.wallEnd);
    s += poly([[W, -0.16, 0], [W, 0, 0], [W, 0, WALL], [W, -0.16, WALL]], th.wallEnd);

    // Window band on the back-right wall
    s += poly([[1.2, 0, 1.3], [6.9, 0, 1.3], [6.9, 0, 2.5], [1.2, 0, 2.5]], th.window);
    var m = '';
    [1.2, 2.625, 4.05, 5.475, 6.9].forEach(function (x) { var a2 = P(x, 0, 1.3), b2 = P(x, 0, 2.5); m += 'M' + f(a2[0]) + ' ' + f(a2[1]) + 'L' + f(b2[0]) + ' ' + f(b2[1]); });
    [1.3, 2.5].forEach(function (z) { var a3 = P(1.2, 0, z), b3 = P(6.9, 0, z); m += 'M' + f(a3[0]) + ' ' + f(a3[1]) + 'L' + f(b3[0]) + ' ' + f(b3[1]); });
    s += '<path d="' + m + '" stroke="' + th.frame + '" stroke-width="2" fill="none"/>';

    // Shelf camera on the back-right wall (act 2 only; hidden until then)
    s += '<g class="ao-cam2" opacity="0">' + box(9.92, 0, 2.42, 0.36, 0.36, 0.28, th.till);
    var lens2 = P(10.1, 0.37, 2.56), rec2 = P(10.22, 0.2, 2.74);
    s += '<circle cx="' + f(lens2[0]) + '" cy="' + f(lens2[1]) + '" r="4.2" fill="#0E0A08" stroke="' + th.visor + '" stroke-width="1.6"/>';
    s += '<circle class="ao-rec" cx="' + f(rec2[0]) + '" cy="' + f(rec2[1]) + '" r="2.2" fill="#E8452A"/></g>';

    // Door, with daylight, on the back-left wall
    s += poly([[0, 6.15, 0], [0, 7.45, 0], [0, 7.45, 2.25], [0, 6.15, 2.25]], th.doorFrame);
    s += poly([[0, 6.25, 0], [0, 7.35, 0], [0, 7.35, 2.15], [0, 6.25, 2.15]], th.door);

    // Camera over the door, its field of view and the counting line
    s += poly([[0.2, 6.0, 0], [3.3, 5.4, 0], [3.3, 7.95, 0], [0.2, 7.6, 0]], th.cone);
    s += poly([[0.36, 6.8, 2.56], [3.3, 5.4, 0], [3.3, 7.95, 0]], th.cone);
    var l0 = P(1.4, 5.9, 0), l1 = P(1.4, 7.75, 0);
    s += '<line x1="' + f(l0[0]) + '" y1="' + f(l0[1]) + '" x2="' + f(l1[0]) + '" y2="' + f(l1[1]) + '" stroke="' + th.line + '" stroke-width="2" stroke-dasharray="6 5"/>';
    s += box(0, 6.62, 2.42, 0.36, 0.36, 0.28, th.till);
    var lens = P(0.37, 6.8, 2.56);
    s += '<circle cx="' + f(lens[0]) + '" cy="' + f(lens[1]) + '" r="4.2" fill="#0E0A08" stroke="' + th.visor + '" stroke-width="1.6"/>';
    var rec = P(0.2, 6.68, 2.74);
    s += '<circle class="ao-rec" cx="' + f(rec[0]) + '" cy="' + f(rec[1]) + '" r="2.2" fill="#E8452A"/>';

    // Data paths on the floor
    Object.keys(PATHS).forEach(function (k) {
      s += '<path d="' + pathD(PATHS[k]) + '" stroke="' + th.path + '" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<path class="ao-flow" d="' + pathD(PATHS[k]) + '" stroke="' + th.visor + '" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    // Shelf camera's field of view (grey, then orange on alert) and its path to the manager
    var cone2 = [[[10.2, 0.68, 0], [6.2, 0.68, 0], [6.2, 2.25, 0], [10.2, 1.2, 0]], [[10.1, 0.37, 2.56], [6.2, 0.68, 0], [6.2, 2.25, 0]]];
    s += '<g class="ao-cam2floor" opacity="0"><g class="ao-cone2">' + poly(cone2[0], th.cone2) + poly(cone2[1], th.cone2) + '</g>' +
      '<g class="ao-cone2a" opacity="0">' + poly(cone2[0], th.coneAlert) + poly(cone2[1], th.coneAlert) + '</g>' +
      '<path d="' + pathD(SHELF_PATH) + '" stroke="' + th.path + '" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="ao-flow" d="' + pathD(SHELF_PATH) + '" stroke="' + th.visor + '" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
    s += '<g class="ao-packets"></g>';

    // Furniture and people, back to front
    s += plant(0.75, 0.75, th, 0.7);
    s += robot(2.4, 3.62, id, th) + desk(2.4, 4.6, 1.4, 1.0, th, true);
    s += robot(5.4, 1.08, id, th);
    s += box(4.3, 1.5, 0, 2.2, 0.8, 0.95, [th.deskTop, th.deskLeft, th.deskRight]);
    s += box(4.65, 1.75, 0.95, 0.5, 0.4, 0.28, th.till);
    s += '<g class="ao-phone">' + box(5.75, 1.85, 0.95, 0.32, 0.2, 0.04, [th.visor, th.till[1], th.till[2]]) + '</g>';
    s += box(7.4, 0.15, 0, 2.1, 0.5, 1.95, th.shelf);
    for (var r = 0; r < 3; r++) {
      for (var n = 0; n < 6; n++) {
        if (r === 1 && n === 0) continue; // the boxed item sits here
        var bx = 7.55 + n * 0.32, bz = 0.25 + r * 0.6;
        s += box(bx, 0.62, bz, 0.22, 0.06, 0.42 - (n % 3) * 0.06, [th.books[(n + r) % th.books.length], th.books[(n + r + 1) % th.books.length], th.books[(n + r + 2) % th.books.length]]);
      }
    }
    s += '<g class="ao-item">' + box(ITEM[0], ITEM[1], ITEM[2], ITEM[3], ITEM[4], ITEM[5], th.item) + '</g>';
    // act 2's visitor walks behind the analyst's robot and desk, so it is drawn before them
    s += '<g class="ao-suspect"></g>';
    s += robot(8.4, 2.05, id, th) + desk(8.4, 3.0, 1.3, 1.0, th, true);
    s += '<g class="ao-visitor"></g>';
    s += human(6.6, 5.08, id, th) + desk(6.6, 6.0, 1.4, 1.0, th, false);
    s += '<g class="ao-bossphone">' + box(6.85, 6.15, 0.72, 0.34, 0.2, 0.04, [th.visor, th.till[1], th.till[2]]) + '</g>';
    s += plant(10.2, 7.2, th, 0.8);
    return s;
  }

  function bounds(cards) {
    var xs = [], ys = [];
    [[0, 0, WALL + 0.2], [W, 0, WALL + 0.2], [0, D, WALL + 0.2], [0, D, -0.4], [W, D, -0.4], [W, 0, -0.4]].forEach(function (q) {
      var p = P(q[0], q[1], q[2]); xs.push(p[0]); ys.push(p[1]);
    });
    // leave room for the cards themselves (about 190 x 50 viewBox units each)
    Object.keys(cards).forEach(function (k) {
      var c = cards[k], p = P(c.at[0], c.at[1], c.at[2]);
      xs.push(p[0] - 95, p[0] + 95);
      ys.push(c.align === 'below' ? p[1] + 56 : p[1] - 56);
    });
    var pad = 12;
    var minX = Math.min.apply(null, xs) - pad, maxX = Math.max.apply(null, xs) + pad;
    var minY = Math.min.apply(null, ys) - pad, maxY = Math.max.apply(null, ys) + pad;
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function leaders(cards, th) {
    var s = '<g class="ao-leaders">';
    Object.keys(cards).forEach(function (k) {
      var c = cards[k]; if (!c.to) return;
      var a = P(c.at[0], c.at[1], c.at[2]), b = P(c.to[0], c.to[1], c.to[2]);
      s += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + th.leader + '" stroke-width="1"/>' +
        '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="3" fill="' + th.visor + '"/>' +
        '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="7" fill="none" stroke="' + th.visor + '" stroke-opacity=".35"/>';
    });
    return s + '</g>';
  }

  function lengthOf(arr) {
    var L = 0;
    for (var i = 1; i < arr.length; i++) L += Math.hypot(arr[i][0] - arr[i - 1][0], arr[i][1] - arr[i - 1][1]);
    return L;
  }
  function pointAt(arr, dist) {
    for (var i = 1; i < arr.length; i++) {
      var seg = Math.hypot(arr[i][0] - arr[i - 1][0], arr[i][1] - arr[i - 1][1]);
      if (dist <= seg) {
        var t = seg ? dist / seg : 0;
        return [arr[i - 1][0] + (arr[i][0] - arr[i - 1][0]) * t, arr[i - 1][1] + (arr[i][1] - arr[i - 1][1]) * t];
      }
      dist -= seg;
    }
    return arr[arr.length - 1];
  }

  var cssDone = false;
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    var st = document.createElement('style');
    st.textContent =
      ':where(.ao-wrap){position:relative;width:100%}' +
      ':where(.ao-wrap) svg{display:block;width:100%;height:auto;overflow:visible}' +
      ':where(.ao-cards){position:absolute;inset:0;pointer-events:none}' +
      ':where(.ao-card){position:absolute;display:flex;gap:.6em;align-items:flex-start;padding:.62em .85em .66em;border-radius:10px;' +
      'background:var(--ao-card-bg,#1A1310);color:var(--ao-card-fg,#F5EDE8);border:1px solid var(--ao-card-border,rgba(245,237,232,.12));' +
      'box-shadow:0 12px 28px -14px rgba(0,0,0,.6);font:500 13px/1.3 var(--ao-font,inherit);white-space:nowrap;transition:border-color .35s,box-shadow .35s}' +
      ':where(.ao-card) .ao-dot{width:7px;height:7px;border-radius:50%;background:var(--ao-accent,#E8722A);margin-top:.38em;flex:none}' +
      ':where(.ao-card) .ao-title{margin:0;font-weight:650;letter-spacing:-.005em}' +
      ':where(.ao-card) .ao-line{margin:.18em 0 0;color:var(--ao-card-muted,#A08070)}' +
      ':where(.ao-card.is-ping){border-color:var(--ao-accent,#E8722A);box-shadow:0 0 0 3px color-mix(in srgb,var(--ao-accent,#E8722A) 24%,transparent),0 12px 28px -14px rgba(0,0,0,.6)}' +
      ':where(.ao-card.is-alert){border-color:var(--ao-accent,#E8722A);box-shadow:0 0 0 3px color-mix(in srgb,var(--ao-accent,#E8722A) 18%,transparent),0 12px 28px -14px rgba(0,0,0,.6)}' +
      ':where(.ao-card.is-alert) .ao-line{color:var(--ao-card-fg,#F5EDE8)}' +
      ':where(.ao-compact) .ao-card{font-size:11px;padding:.45em .6em}' +
      ':where(.ao-compact) .ao-line{display:none}' +
      ':where(.ao-compact) .ao-card.is-alert .ao-line{display:block}' +
      ':where(.ao-wrap.ao-zoomed) svg{overflow:hidden}' +
      '.ao-card.is-alert .ao-dot{animation:ao-pulse .9s ease-in-out infinite}' +
      '.ao-flow{stroke-dasharray:3 11;animation:ao-dash 1.1s linear infinite}' +
      '.ao-rec{animation:ao-blink 1.6s steps(2,start) infinite}' +
      '@keyframes ao-dash{to{stroke-dashoffset:-14}}@keyframes ao-blink{to{visibility:hidden}}' +
      '@keyframes ao-pulse{50%{transform:scale(1.6)}}' +
      '@media (prefers-reduced-motion:reduce){.ao-flow,.ao-rec,.ao-card.is-alert .ao-dot{animation:none}}';
    document.head.appendChild(st);
  }

  var seq = 0;
  function mount(el, opts) {
    opts = opts || {};
    injectCSS();
    var id = 'ao' + (++seq);
    var th = Object.assign({}, THEMES[opts.theme || el.getAttribute('data-theme') || 'dark'] || THEMES.dark, opts.colors || {});
    var cards = JSON.parse(JSON.stringify(DEFAULT_CARDS));
    if (opts.cards) Object.keys(opts.cards).forEach(function (k) { Object.assign(cards[k], opts.cards[k]); });
    var startN = {};
    Object.keys(cards).forEach(function (k) { startN[k] = cards[k].n; });

    var bb = bounds(cards);
    el.classList.add('ao-wrap');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'An office run by AI agents: a door camera counts visitors, AgentX records M-Pesa payments at the till, an Odoo analyst reads the books, and each reports to the manager. Then a visitor takes an item from the shelves and hides it in a bag; the shelf camera flags them as a suspect and the manager gets an alert.');
    el.innerHTML = '<svg viewBox="' + f(bb.x) + ' ' + f(bb.y) + ' ' + f(bb.w) + ' ' + f(bb.h) + '" aria-hidden="true">' + buildSVG(id, th) + leaders(cards, th) + '</svg><div class="ao-cards" aria-hidden="true"></div>';
    var svg = el.querySelector('svg'), deck = el.querySelector('.ao-cards');
    var packetsG = svg.querySelector('.ao-packets'), visitorG = svg.querySelector('.ao-visitor');
    var phone = svg.querySelector('.ao-phone'), leadersG = svg.querySelector('.ao-leaders');
    var suspectG = svg.querySelector('.ao-suspect'), itemG = svg.querySelector('.ao-item');
    var cam2 = svg.querySelector('.ao-cam2'), cam2floor = svg.querySelector('.ao-cam2floor');
    var cone2 = svg.querySelector('.ao-cone2'), cone2a = svg.querySelector('.ao-cone2a');

    var cardEls = {};
    Object.keys(cards).forEach(function (k) {
      var c = cards[k], p = P(c.at[0], c.at[1], c.at[2]);
      var left = (p[0] - bb.x) / bb.w * 100, top = (p[1] - bb.y) / bb.h * 100;
      var shift = left < 14 ? '-20%' : left > 86 ? '-80%' : '-50%';
      var div = document.createElement('div');
      div.className = 'ao-card';
      div.style.left = left + '%'; div.style.top = top + '%';
      div.style.transform = 'translate(' + shift + ', ' + (c.align === 'below' ? '0' : '-100%') + ')';
      div.innerHTML = '<span class="ao-dot"></span><span><p class="ao-title"></p><p class="ao-line"></p></span>';
      div.querySelector('.ao-title').textContent = c.title;
      deck.appendChild(div);
      cardEls[k] = div;
      render(k);
    });

    function render(k) {
      var c = cards[k];
      var txt = c.line.replace('{n}', c.n != null ? NF.format(c.n) : '');
      cardEls[k].querySelector('.ao-line').textContent = txt;
    }

    var ro = new ResizeObserver(function (en) { el.classList.toggle('ao-compact', en[0].contentRect.width < 620); });
    ro.observe(el);

    // ---------- views: the whole office, and close on the shelves ----------
    var aspect = bb.w / bb.h, V = { full: bb };
    (function () {
      var xs = [], ys = [];
      [[6.2, 2.25, 0], [6.2, 0.68, 0], [10.35, 0, 2.95], [10.35, 1.25, 0], [7.4, 0.15, 2.0], [6.62, 0.82, 2.3]].forEach(function (q) {
        var p = P(q[0], q[1], q[2]); xs.push(p[0]); ys.push(p[1]);
      });
      var x0 = Math.min.apply(null, xs) - 16, x1 = Math.max.apply(null, xs) + 16;
      var y0 = Math.min.apply(null, ys) - 16, y1 = Math.max.apply(null, ys) + 16;
      var w = Math.max(x1 - x0, (y1 - y0) * aspect, bb.w / 2.5), h = w / aspect;
      V.shelf = { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w: w, h: h };
    })();
    function mixV(A, B, t) {
      var ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by = B.y + B.h / 2;
      var w = Math.exp(lerp(Math.log(A.w), Math.log(B.w), t)), h = w / aspect;
      // keep the target steady as the zoom accelerates: move the centre with zoom progress
      var k = clamp((A.w - w) / ((A.w - B.w) || 1), 0, 1);
      return { x: lerp(ax, bx, k) - w / 2, y: lerp(ay, by, k) - h / 2, w: w, h: h };
    }
    function viewAt(a) {
      if (a < T2.zoomIn[0] || a > T2.zoomOut[1]) return V.full;
      if (a < T2.zoomIn[1]) return mixV(V.full, V.shelf, ease(ramp(a, T2.zoomIn[0], T2.zoomIn[1])));
      if (a < T2.zoomOut[0]) return V.shelf;
      return mixV(V.shelf, V.full, ease(ramp(a, T2.zoomOut[0], T2.zoomOut[1])));
    }

    // ---------- drawing helpers ----------
    function tag(px, topY, feetY, hw, color, ink, label, alpha, strong) {
      if (alpha <= 0.01) return '';
      return '<g opacity="' + alpha.toFixed(2) + '"><rect x="' + f(px - hw) + '" y="' + f(topY - 4) + '" width="' + f(hw * 2) + '" height="' + f(feetY - topY + 10) +
        '" fill="' + (strong ? 'rgba(232,114,42,0.10)' : 'none') + '" stroke="' + color + '" stroke-width="' + (strong ? 2.2 : 1.5) + '" rx="2"/>' +
        '<rect x="' + f(px - hw) + '" y="' + f(topY - 17) + '" width="70" height="13" fill="' + color + '" rx="2"/>' +
        '<text x="' + f(px - hw + 4) + '" y="' + f(topY - 7.5) + '" fill="' + ink + '" font-size="9" font-family="var(--ao-mono, ui-monospace, monospace)" font-weight="600">' + label + '</text></g>';
    }

    // Act 1 visitor walking in through the door
    var bodyH = 1.0 * 0.82, headR = 0.2 * 0.82;
    function drawVisitor(x, y, alpha) {
      var p = P(x, y, 0), top = P(x, y, bodyH + headR * 2.2);
      visitorG.innerHTML = human(x, y, id, th, 0.82) + tag(p[0], top[1], p[1], 0.3 * K * U, th.visor, '#0E0A08', 'person', 1);
      visitorG.setAttribute('opacity', alpha.toFixed(2));
    }

    // Act 2 visitor: hood up, dark clothes, a bag on the shoulder. No face is drawn.
    function bagPoint(x, y) { var p = P(x, y, 0.42); return [p[0] + 0.24 * 0.82 * K * U * 0.55 + 5, p[1]]; }
    function drawSuspect(x, y, alpha, tg, extra) {
      var k = 0.82, rx = 0.24 * k * K * U;
      var s = shadow(x, y, 0.24 * k, th) + cyl(x, y, 0, 1.0 * k, 0.24 * k, 'url(#' + id + '-sb)', th.hoodTop);
      var h = P(x, y, 1.0 * k + 0.24 * k), hr = 0.2 * K * U * k;
      s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(hr * 1.2) + '" fill="' + th.hood + '"/>';
      s += '<ellipse cx="' + f(h[0] - hr * 0.3) + '" cy="' + f(h[1] + hr * 0.22) + '" rx="' + f(hr * 0.48) + '" ry="' + f(hr * 0.6) + '" fill="' + th.skin + '" opacity=".8"/>';
      s += extra || '';
      var b = bagPoint(x, y), sh = P(x, y, 1.0 * k);
      s += '<path d="M' + f(sh[0] - rx * 0.7) + ' ' + f(sh[1] + 1) + 'L' + f(b[0] + 2) + ' ' + f(b[1] - 6) + '" stroke="' + th.bag + '" stroke-width="1.8" stroke-linecap="round"/>';
      s += '<rect x="' + f(b[0] - 5.5) + '" y="' + f(b[1] - 6) + '" width="11" height="12" rx="2.5" fill="' + th.bag + '"/>';
      s += '<rect x="' + f(b[0] - 5.5) + '" y="' + f(b[1] - 6) + '" width="11" height="3.6" rx="1.5" fill="#000" opacity=".22"/>';
      var p = P(x, y, 0), top = P(x, y, bodyH + headR * 2.4);
      if (tg) s += tag(p[0], top[1], p[1], 0.3 * K * U, tg.color, tg.ink, tg.label, tg.alpha, tg.strong);
      suspectG.innerHTML = s;
      suspectG.setAttribute('opacity', alpha.toFixed(2));
    }

    // ---------- simulation state (advanced in fixed steps, so a seek replays it exactly) ----------
    var NS = 'http://www.w3.org/2000/svg';
    var st;
    function rnd() { st.seed = (st.seed + 0x6D2B79F5) | 0; var r = Math.imul(st.seed ^ (st.seed >>> 15), 1 | st.seed); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }
    function reset() {
      packetsG.innerHTML = '';
      Object.keys(cards).forEach(function (k) { cards[k].n = startN[k]; render(k); });
      st = { t: 0, sim: 0, seed: 20261205, till: 1.2, odooHits: 0, packets: [], pings: {}, phone: -1, alert: false };
    }
    function ping(k) { st.pings[k] = st.sim + 0.9; }
    function launch(path, onArrive, speed) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '4.6'); c.setAttribute('fill', th.visor); c.setAttribute('filter', 'url(#' + id + '-glow)');
      packetsG.appendChild(c);
      st.packets.push({ el: c, path: path, len: lengthOf(path), d: 0, v: speed || 2.4, done: onArrive });
    }
    function countDoor() {
      launch(PATHS.camToVision, function () {
        cards.door.n += 1; render('door'); ping('door');
        launch(PATHS.visionToBoss, function () { ping('boss'); });
      });
    }
    function hit(t0, t1, at) { return t0 < at && t1 >= at; }
    function events(t0, t1) {
      for (var k = 0; k < 3; k++) if (hit(t0, t1, k * VCYC + XCOUNT)) countDoor();
      var a0 = t0 - ACT1, a1 = t1 - ACT1;
      if (hit(a0, a1, T2.count)) countDoor();
      if (hit(a0, a1, T2.send)) launch(SHELF_PATH, function () { st.alert = true; ping('boss'); }, 4);
      if (hit(a0, a1, T2.calm)) st.alert = false;
    }
    function advance(dt) {
      var t0 = st.t, t1 = t0 + dt;
      if (t1 >= LOOP) { events(t0, LOOP); t0 = 0; t1 -= LOOP; st.alert = false; }
      events(t0, t1);
      st.t = t1; st.sim += dt;

      // M-Pesa payment at the till every ~3.4 s (held back while the view is on the shelves)
      st.till -= dt;
      if (st.till <= 0) {
        st.till = 3.4 + rnd() * 1.2;
        var amounts = [350, 500, 750, 1200, 1500, 2300, 4800], amt = amounts[Math.floor(rnd() * amounts.length)];
        var a = t1 - ACT1;
        if (!(a > 4.5 && a < 12.5)) {
          cards.till.n += amt; render('till'); ping('till');
          st.phone = st.sim + 0.7;
          launch(PATHS.tillToOdoo, function () {
            ping('odoo'); st.odooHits++;
            if (st.odooHits % 2 === 0) launch(PATHS.odooToBoss, function () { ping('boss'); });
          });
        }
      }

      for (var i = st.packets.length - 1; i >= 0; i--) {
        var pk = st.packets[i];
        pk.d += dt * pk.v;
        var q = pointAt(pk.path, Math.min(pk.d, pk.len)), sp = P(q[0], q[1], 0.12);
        pk.el.setAttribute('cx', f(sp[0])); pk.el.setAttribute('cy', f(sp[1]));
        if (pk.d >= pk.len) { pk.el.remove(); st.packets.splice(i, 1); if (pk.done) pk.done(); }
      }
    }

    // ---------- paint the current moment ----------
    var shown = {};
    function setOnce(key, val, fn) { if (shown[key] !== val) { shown[key] = val; fn(val); } }
    function draw() {
      var t = st.t, a = t - ACT1;

      // act 1 visitors: walk 4.4 s, fade 0.5 s, rest 1.2 s
      var vt = t < ACT1 ? t % VCYC : 99;
      if (vt < 4.4) drawVisitor(-0.5 + (vt / 4.4) * 4.1, 6.8, Math.min(1, vt / 0.4));
      else if (vt < 4.9) drawVisitor(3.6, 6.8, 1 - (vt - 4.4) / 0.5);
      else setOnce('vis', t < ACT1 ? 'rest' + Math.floor(t / VCYC) : 'act2', function () { visitorG.innerHTML = ''; });
      if (vt < 4.9) shown.vis = null;

      // act 2: camera, cone, zoom
      var camA = a < 0 ? 0 : ramp(a, T2.cam[0], T2.cam[1]) * (1 - ramp(a, T2.camOut[0], T2.camOut[1]));
      var alertA = a < 0 ? 0 : ramp(a, T2.alert, T2.alert + 0.3);
      setOnce('camA', camA.toFixed(2), function (v) { cam2.setAttribute('opacity', v); cam2floor.setAttribute('opacity', v); });
      setOnce('alertA', alertA.toFixed(2), function () { cone2a.setAttribute('opacity', alertA.toFixed(2)); cone2.setAttribute('opacity', (1 - alertA).toFixed(2)); });

      var vb = a < 0 ? V.full : viewAt(a), zoom = bb.w / vb.w;
      setOnce('vb', f(vb.x) + ' ' + f(vb.y) + ' ' + f(vb.w) + ' ' + f(vb.h), function (v) { svg.setAttribute('viewBox', v); });
      setOnce('zoomed', zoom > 1.001, function (v) { el.classList.toggle('ao-zoomed', v); });
      var cardsA = (1 - clamp((zoom - 1) / 0.3, 0, 1)).toFixed(2);
      setOnce('cardsA', cardsA, function (v) { deck.style.opacity = v === '1.00' ? '' : v; leadersG.setAttribute('opacity', v); });

      // act 2: the visitor
      var gone = a < 0 || a > T2.fade[1];
      var taken = a >= T2.grab[0] && a < T2.calm;
      setOnce('item', taken ? 0 : 1, function (v) { itemG.setAttribute('opacity', v); });
      if (gone) { setOnce('sus', 'off', function () { suspectG.innerHTML = ''; }); }
      else {
        shown.sus = null;
        var d = a < T2.walk ? a * WALK : a < T2.leave[0] ? RLEN : RLEN - (a - T2.leave[0]) * WALK;
        var pos = pointAt(ROUTE, clamp(d, 0, RLEN));
        var alpha = Math.min(1, a / 0.4) * (1 - ramp(a, T2.fade[0], T2.fade[1]));
        var tg;
        if (a >= T2.alert) tg = { color: th.visor, ink: '#0E0A08', label: 'suspect', alpha: 1, strong: true };
        else if (d < 4.8 && a < T2.walk) tg = { color: th.visor, ink: '#0E0A08', label: 'person', alpha: 1 - ramp(d, 4.0, 4.8) };
        else tg = { color: th.tag, ink: th.tagInk, label: 'person', alpha: ramp(d, RLEN - 1.2, RLEN - 0.8) * camA };

        var extra = '';
        // the item: off the shelf, into the bag
        if (a >= T2.grab[0] && a < T2.grab[1]) {
          var u = ease(ramp(a, T2.grab[0], T2.grab[1]));
          var S0 = P(ITEM[0] + ITEM[3] / 2, ITEM[1] + ITEM[4], ITEM[2] + ITEM[5] / 2), B = bagPoint(pos[0], pos[1]);
          var M = [(S0[0] + B[0]) / 2, Math.min(S0[1], B[1]) - 16];
          var ix = (1 - u) * (1 - u) * S0[0] + 2 * u * (1 - u) * M[0] + u * u * B[0];
          var iy = (1 - u) * (1 - u) * S0[1] + 2 * u * (1 - u) * M[1] + u * u * B[1] - 4 * u;
          var sc = 1 - 0.65 * ramp(u, 0.7, 1), io = 1 - ramp(u, 0.9, 1);
          extra += '<g opacity="' + io.toFixed(2) + '"><rect x="' + f(ix - 5 * sc) + '" y="' + f(iy - 4.5 * sc) + '" width="' + f(10 * sc) + '" height="' + f(9 * sc) + '" rx="1.2" fill="' + th.item[1] + '"/>' +
            '<rect x="' + f(ix - 5 * sc) + '" y="' + f(iy - 4.5 * sc) + '" width="' + f(10 * sc) + '" height="' + f(3 * sc) + '" rx="1" fill="' + th.item[0] + '"/></g>';
        }
        // two rings at the visitor's feet when the shelf camera flags them
        var ra = a - T2.alert;
        if (ra >= 0 && ra < 1.4) {
          var fp = P(pos[0], pos[1], 0);
          [0, 0.45].forEach(function (o) {
            var r = ra - o; if (r < 0 || r > 0.95) return;
            var g = r / 0.95, rr = 10 + g * 26;
            extra = '<ellipse cx="' + f(fp[0]) + '" cy="' + f(fp[1]) + '" rx="' + f(rr) + '" ry="' + f(rr * 0.58) + '" fill="none" stroke="' + th.visor + '" stroke-width="2" opacity="' + (0.85 * (1 - g)).toFixed(2) + '"/>' + extra;
          });
        }
        drawSuspect(pos[0], pos[1], alpha, tg, extra);
      }

      // cards: pings, the manager's alert, the phones
      Object.keys(cardEls).forEach(function (k) {
        setOnce('ping' + k, st.sim < (st.pings[k] || -1), function (v) { cardEls[k].classList.toggle('is-ping', v); });
      });
      setOnce('alert', st.alert, function (v) {
        cardEls.boss.classList.toggle('is-alert', v);
        if (v) cardEls.boss.querySelector('.ao-line').textContent = cards.boss.alert; else render('boss');
      });
      setOnce('phone', st.sim < st.phone, function (v) { v ? phone.setAttribute('filter', 'url(#' + id + '-glow)') : phone.removeAttribute('filter'); });
    }

    function seekTo(sec) {
      reset(); shown = {};
      var t = ((sec % LOOP) + LOOP) % LOOP, n = Math.floor(t * 60);
      for (var i = 0; i < n; i++) advance(1 / 60);
      if (t - n / 60 > 0) advance(t - n / 60);
      draw();
    }

    reset();
    var q = global.location && /[?&]office-t=([\d.]+)/.exec(global.location.search);
    var seek = opts.seek != null ? opts.seek : q ? parseFloat(q[1]) : null;
    if (seek != null) {
      seekTo(seek);
      return { destroy: function () { ro.disconnect(); }, seek: seekTo };
    }
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return { destroy: function () { ro.disconnect(); }, seek: seekTo };

    var last = 0, raf = 0, running = false;
    draw();
    function step(now) {
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
      if (dt) advance(dt);
      draw();
      raf = requestAnimationFrame(step);
    }
    function start() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(step); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    var io = new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 });
    io.observe(el);
    return { destroy: function () { stop(); io.disconnect(); ro.disconnect(); packetsG.innerHTML = ''; }, seek: seekTo };
  }

  function mountAll(sel) {
    document.querySelectorAll(sel || '[data-ai-office]').forEach(function (el) {
      if (!el.__ao) el.__ao = mount(el);
    });
  }

  global.AfrigenticOffice = { mount: mount, mountAll: mountAll, themes: THEMES };
})(window);

export default window.AfrigenticOffice;
