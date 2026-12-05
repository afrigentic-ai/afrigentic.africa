/* eslint-disable */
// @ts-nocheck
/*
 * Afrigentic carwash scene: an isometric wash bay in the same visual family as office.js. Two acts, one 32 s loop.
 * Act 1 (0-15.6 s): a car drives in, a worker walks up with the hose, the bay camera's view turns Burnt Orange as
 * it counts (0 -> 1), the car gets an exterior wash, then the doors open for an inner wash and the panel's
 * "Service type" reads "Inner wash". The car reverses out and the service clears.
 * Act 2 (15.6-32 s): a second car (green) drives over the scissor lift's pad, the camera counts it (1 -> 2),
 * the lift raises it and the worker sprays up underneath; "Service type" reads "Under wash". The lift lowers,
 * the car reverses out, and everything resets (counter 0, service blank, camera grey) before the loop restarts.
 * Timeline: car 1 in 0.8-3.4 | count 1 at 5.0 | exterior 5.45-8.9 | doors 9.9-13.2, "Inner wash" 10.6 | out 13.6-15.5
 *   | car 2 in 16-18.6 | count 2 at 19.0 | lift up 19.5-21.6 | under wash 22.5-25.5, "Under wash" 23.2
 *   | lift down 26.5-28.4 | out 28.6-30.5 | reset 30.6.
 *
 * Usage: <div data-carwash data-theme="light|dark"></div> + <script src="/concepts/shared/carwash.js" defer>
 *   The page should give the element its size (aspect-ratio 16/8 on desktop, 4/5 on phones); a fallback
 *   ratio is set with zero specificity. API: window.AfrigenticCarwash.mount(el, { theme, seek })
 *   - seek: freeze the scene at that second of the loop (screenshots). Also read from ?cwt=<seconds>.
 * Style hooks (CSS custom properties on the element or an ancestor):
 *   --ao-accent, --ao-font, --ao-mono, --ao-card-bg, --ao-card-fg, --ao-card-muted, --ao-card-border
 * No dependencies. Pauses off-screen; static act 1 frame (inner wash, counter 1, "Inner wash") under reduced motion.
 */
(function (global) {
  'use strict';

  var C = Math.cos(Math.PI / 6), S = 0.5, U = 40, K = 1.2247;
  var BW = 7.2, BD = 5.4, WALL = 2.5, LOOP = 32, ACT2 = 15.55;
  var CAR_L = 3.5, CAR_W = 1.75, CAR_Y0 = 1.85, CAR_Y1 = CAR_Y0 + CAR_W;
  var PARK_X = 1.95, START_X = 7.7, EXIT_X = 7.9;
  var ZB = 0.24, ZT = 0.82, ZC = 1.33;           // body bottom, shoulder (hood) height, roof height
  var LENS = [6.36, 0.62, 2.12];                  // bay camera lens
  var FOOT = [[1.3, 1.15], [6.2, 1.15], [6.2, 4.85], [1.3, 4.85]]; // camera's counting zone on the floor
  // mid-rise scissor lift: a pad flush with the floor under the car's middle; in act 2 it rises to the sill and lifts the car
  var LIFT = 1.55, PAD = [2.35, 2.3, 2.7, 0.85], PAD_H = 0.1, SCISSOR = 2.75;   // PAD: x0, y0, length, depth
  var ARMS = [2.42, 3.06];                        // y of the two scissor planes (far, near)
  var SERVICES = ['Inner wash', 'Under wash'];
  var ACCENT = '#E8722A';

  var THEMES = {
    light: {
      floorTop: '#EDE7DF', floorLeft: '#D9CDBF', floorRight: '#CCBEAE', grid: 'rgba(20,16,14,0.045)',
      drive: '#E2DBD1', driveSide: '#CFC3B5', mark: 'rgba(20,16,14,0.11)',
      wallA: '#F7F2EC', wallB: '#EBE3D9', wallCap: '#FFFFFF', wallEnd: '#DDD2C5', tile: 'rgba(20,16,14,0.065)',
      plate: '#17120F', plateText: '#FBFAF7',
      drain: '#C2B6A9', drainSlot: '#6B5F56',
      washer: ['#FFFFFF', '#E3D9CC', '#D5C9BA'], reel: '#2A2420', reelHub: '#8C8079',
      bucketA: '#8FA6B3', bucketB: '#6A828F', bucketTop: '#A9BDC8', bucketIn: '#58707C', foam: '#FFFFFF',
      cam: ['#FFFFFF', '#E3D9CC', '#D5C9BA'], lens: '#0E0A08', lensIdle: '#A39A92', rec: '#E8452A',
      coneIdle: 'rgba(20,16,14,0.06)', coneIdleEdge: 'rgba(20,16,14,0.24)', footIdle: 'rgba(20,16,14,0.065)',
      coneOn: 'rgba(232,114,42,0.10)', coneOnEdge: 'rgba(214,92,24,0.78)', footOn: 'rgba(232,114,42,0.17)',
      carTop: '#93413A', carLeft: '#7C3029', carRight: '#62241F', roof: '#A24A42', trim: '#5A201B', bumper: '#4E1C18',
      glass: '#2D3940', glassSlope: '#45555E', glassHi: 'rgba(255,255,255,0.20)',
      interior: '#33251F', seat: '#5B463D', doorInner: '#4A3832',
      tire: '#211A17', hub: '#BDB2A9', tail: '#D2462F', plateCar: '#F4EFE8',
      car2: { carTop: '#6A8A6C', carLeft: '#557558', carRight: '#425D45', roof: '#77977A', trim: '#2F4532', bumper: '#283B2B' },
      liftTop: '#C9C0B6', liftLeft: '#ADA398', liftRight: '#998F84', liftArm: '#6B5F56', liftPit: 'rgba(20,16,14,0.10)', liftEdge: 'rgba(20,16,14,0.16)',
      workerA: '#6F8A99', workerB: '#4C6370', workerTop: '#88A2B0', skin: '#7A4B33', hair: '#1A120E', hose: '#2A2420',
      water1: '#5A9FC0', water2: '#9CCFE6', mist: 'rgba(160,210,232,0.40)', puddle: 'rgba(110,165,200,0.22)',
      sparkle: '#FFFFFF', sparkleEdge: '#6FAFCB', shadow: 'rgba(60,40,25,0.18)'
    },
    dark: {
      floorTop: '#1C1512', floorLeft: '#130E0B', floorRight: '#0E0A08', grid: 'rgba(245,237,232,0.045)',
      drive: '#18120F', driveSide: '#100C0A', mark: 'rgba(245,237,232,0.08)',
      wallA: '#211915', wallB: '#1A1310', wallCap: '#2E241D', wallEnd: '#120D0B', tile: 'rgba(245,237,232,0.05)',
      plate: '#F5EDE8', plateText: '#17120F',
      drain: '#2E241D', drainSlot: '#0E0A08',
      washer: ['#3B2C23', '#2B2019', '#231A14'], reel: '#0E0A08', reelHub: '#5C4A3C',
      bucketA: '#5D7380', bucketB: '#41545F', bucketTop: '#7890A0', bucketIn: '#33444E', foam: '#F5EDE8',
      cam: ['#3B2C23', '#2B2019', '#231A14'], lens: '#0E0A08', lensIdle: '#5C4A3C', rec: '#E8452A',
      coneIdle: 'rgba(245,237,232,0.035)', coneIdleEdge: 'rgba(245,237,232,0.18)', footIdle: 'rgba(245,237,232,0.04)',
      coneOn: 'rgba(232,114,42,0.09)', coneOnEdge: 'rgba(232,114,42,0.85)', footOn: 'rgba(232,114,42,0.15)',
      carTop: '#9C453D', carLeft: '#80322B', carRight: '#64261F', roof: '#AB4F46', trim: '#5A201B', bumper: '#3E1613',
      glass: '#1E272D', glassSlope: '#34434C', glassHi: 'rgba(255,255,255,0.14)',
      interior: '#120D0B', seat: '#3A2C23', doorInner: '#2E221D',
      tire: '#0B0807', hub: '#8C8079', tail: '#E2553C', plateCar: '#E9E0D8',
      car2: { carTop: '#678A6A', carLeft: '#527155', carRight: '#3F5A42', roof: '#749878', trim: '#24362A', bumper: '#1E2E21' },
      liftTop: '#4A3D34', liftLeft: '#3A2F28', liftRight: '#2D241E', liftArm: '#7A6A5E', liftPit: 'rgba(0,0,0,0.32)', liftEdge: 'rgba(245,237,232,0.10)',
      workerA: '#7E98A6', workerB: '#55707E', workerTop: '#97B0BD', skin: '#7A4B33', hair: '#1A120E', hose: '#0B0807',
      water1: '#7FC0DA', water2: '#BDE3F2', mist: 'rgba(160,210,232,0.22)', puddle: 'rgba(110,165,200,0.16)',
      sparkle: '#FFFFFF', sparkleEdge: '#7FC0DA', shadow: 'rgba(0,0,0,0.34)'
    }
  };

  /* ---------- projection and primitives (same as office.js) ---------- */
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
  function floorEllipse(x, y, r, fill, op) {
    var p = P(x, y, 0);
    return '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(r * K * U) + '" ry="' + f(r * 0.7071 * U) + '" fill="' + fill + '"' +
      (op != null ? ' opacity="' + op.toFixed(3) + '"' : '') + '/>';
  }
  function line(a, b, stroke, w, extra) {
    var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]);
    return '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (extra || '') + '/>';
  }
  // circle standing in a vertical plane parallel to x (y fixed): wheels, reels
  function ringX(cx, y, cz, r, n) {
    var a = [];
    for (var i = 0; i < n; i++) { var t = i / n * Math.PI * 2; a.push([cx + r * Math.cos(t), y, cz + r * Math.sin(t)]); }
    return a;
  }
  function ringY(x, cy, cz, r, n) {
    var a = [];
    for (var i = 0; i < n; i++) { var t = i / n * Math.PI * 2; a.push([x, cy + r * Math.cos(t), cz + r * Math.sin(t)]); }
    return a;
  }
  function star(p, s, fill, stroke, op) {
    var x = p[0], y = p[1], k = s * 0.26;
    return '<path d="M' + f(x) + ' ' + f(y - s) + 'L' + f(x + k) + ' ' + f(y - k) + 'L' + f(x + s) + ' ' + f(y) + 'L' + f(x + k) + ' ' + f(y + k) +
      'L' + f(x) + ' ' + f(y + s) + 'L' + f(x - k) + ' ' + f(y + k) + 'L' + f(x - s) + ' ' + f(y) + 'L' + f(x - k) + ' ' + f(y - k) + 'Z" fill="' + fill +
      '" stroke="' + stroke + '" stroke-width=".8" opacity="' + op.toFixed(3) + '"/>';
  }

  /* ---------- timing helpers ---------- */
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
  function easeOut(u) { return 1 - Math.pow(1 - u, 3); }
  function easeIn(u) { return u * u * u; }
  function easeInOut(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function frac(v) { return v - Math.floor(v); }
  function lerp(a, b, u) { return a + (b - a) * u; }

  // worker keyframes: [time, x, y]
  var WALK = [[0, 0.95, 4.8], [3.4, 0.95, 4.8], [4.9, 3.3, 4.5], [5.4, 3.3, 4.5], [7.2, 4.85, 4.5], [8.8, 3.9, 4.5],
    [9.4, 3.9, 4.5], [9.9, 3.8, 4.44], [12.9, 3.8, 4.44], [14.1, 0.95, 4.8],
    // act 2: under the raised car, sweeping the spray along its length, then back
    [20.9, 0.95, 4.8], [22.2, 2.45, 4.4], [22.5, 2.45, 4.4], [25.3, 4.4, 4.4], [25.8, 4.4, 4.4], [27.4, 0.95, 4.8],
    [LOOP, 0.95, 4.8]];

  // one car's drive: in over [a, b], parked, out over [c, d] (fades in/out at the ends)
  function drive(st, t, a, b, c, d) {
    if (t < b) { st.carX = lerp(START_X, PARK_X, easeOut(seg(t, a, b))); st.carA = seg(t, a, a + 0.35); }
    else if (t < c) { st.carX = PARK_X; st.carA = 1; }
    else { st.carX = lerp(PARK_X, EXIT_X, easeIn(seg(t, c, d))); st.carA = 1 - seg(t, d - 0.45, d); }
  }

  function state(t) {
    var st = {}, act2 = t >= ACT2;
    st.act2 = act2;
    // act 1 car (0.8-15.5): drive in, park, reverse out. Act 2 car (16-30.5): the same onto the lift.
    st.carA = 0; st.carX = START_X;
    if (t >= 0.8 && t <= 15.5) drive(st, t, 0.8, 3.4, 13.6, 15.5);
    else if (t >= 16.0 && t <= 30.5) drive(st, t, 16.0, 18.6, 28.6, 30.5);
    st.wheel = (st.carX - PARK_X) / 0.32;
    // lift: the pad rises to the sill (19.5-20), lifts the car (20-21.6), lowers it (26.5-28), retracts (28-28.4)
    st.padZ = ZB * (easeInOut(seg(t, 19.5, 20.0)) - easeInOut(seg(t, 28.0, 28.4))) +
      LIFT * (easeInOut(seg(t, 20.0, 21.6)) - easeInOut(seg(t, 26.5, 28.0)));
    st.carZ = Math.max(0, st.padZ - ZB);
    // doors (radians)
    var d = t < 9.9 ? 0 : t < 10.5 ? easeOut(seg(t, 9.9, 10.5)) : t < 12.6 ? 1 : t < 13.2 ? 1 - easeInOut(seg(t, 12.6, 13.2)) : 0;
    st.door = d * 64 * Math.PI / 180;
    // worker
    for (var i = 1; i < WALK.length; i++) {
      if (t <= WALK[i][0]) {
        var a = WALK[i - 1], b = WALK[i], u = easeInOut(seg(t, a[0], b[0]));
        st.wx = lerp(a[1], b[1], u); st.wy = lerp(a[2], b[2], u);
        var moving = Math.hypot(b[1] - a[1], b[2] - a[2]) > 0.05 && u > 0 && u < 1;
        st.bob = moving ? 0.035 * Math.abs(Math.sin(t * Math.PI * 3.4)) : 0;
        break;
      }
    }
    st.lean = t < 10.5 ? 0 : t < 10.85 ? easeOut(seg(t, 10.5, 10.85)) : t < 12.25 ? 1 : 1 - easeInOut(seg(t, 12.25, 12.6));
    st.spray = seg(t, 5.45, 5.7) * (1 - seg(t, 8.7, 8.95));
    st.mist = seg(t, 10.85, 11.05) * (1 - seg(t, 12.0, 12.25));
    // act 2: nozzle raised, spray up under the car, run-off dripping from the sill
    st.up = easeOut(seg(t, 22.15, 22.5)) * (1 - easeInOut(seg(t, 25.45, 25.8)));
    st.uspray = seg(t, 22.5, 22.75) * (1 - seg(t, 25.3, 25.55));
    st.drip = seg(t, 22.8, 23.1) * (1 - seg(t, 25.8, 26.5));
    st.cone = easeInOut(seg(t, 5.0, 5.35)) * (1 - easeInOut(seg(t, 13.7, 14.3))) +
      easeInOut(seg(t, 19.0, 19.35)) * (1 - easeInOut(seg(t, 28.7, 29.3)));
    st.snap = act2 ? easeOut(seg(t, 19.0, 19.28)) : easeOut(seg(t, 5.0, 5.28));
    st.boxA = st.snap * (act2 ? 1 - seg(t, 28.9, 29.35) : 1 - seg(t, 13.9, 14.35)) * st.carA;
    st.foam = seg(t, 5.8, 7.9); st.rinse = 1 - seg(t, 8.1, 8.9);
    st.shine = t > 8.85 && t < 9.5 ? seg(t, 8.85, 9.5) : -1;
    st.puddle = easeInOut(seg(t, 5.6, 8.6)) * (1 - seg(t, 14.9, 15.9));
    st.puddle2 = easeInOut(seg(t, 22.8, 25.2)) * (1 - seg(t, 29.4, 31.2));
    st.t = t;
    st.count = t >= 5.1 && t < 19.1 ? 1 : t >= 19.1 && t < 30.6 ? 2 : 0;
    var s0 = t >= 10.6 && t < 15.6 ? 10.6 : t >= 23.2 && t < 30.6 ? 23.2 : -1;
    st.svcText = SERVICES[act2 ? 1 : 0];
    st.svc = s0 < 0 ? 0 : Math.min(st.svcText.length, Math.floor((t - s0) / 0.07) + 1);
    st.typing = s0 >= 0 && t < s0 + 1.3;
    st.counting = st.cone > 0.5;
    return st;
  }

  /* ---------- static scenery ---------- */
  function buildStatic(id, th) {
    var s = '<defs>' +
      '<linearGradient id="' + id + '-wb" x1="0" x2="1"><stop offset="0" stop-color="' + th.workerA + '"/><stop offset="1" stop-color="' + th.workerB + '"/></linearGradient>' +
      '<linearGradient id="' + id + '-bk" x1="0" x2="1"><stop offset="0" stop-color="' + th.bucketA + '"/><stop offset="1" stop-color="' + th.bucketB + '"/></linearGradient>' +
      '<filter id="' + id + '-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    var g0 = P(BW, 2.7, 0), g1 = P(10.6, 2.7, 0);
    s += '<linearGradient id="' + id + '-dr" gradientUnits="userSpaceOnUse" x1="' + f(g0[0]) + '" y1="' + f(g0[1]) + '" x2="' + f(g1[0]) + '" y2="' + f(g1[1]) + '">' +
      '<stop offset="0" stop-color="' + th.drive + '"/><stop offset=".55" stop-color="' + th.drive + '"/><stop offset="1" stop-color="' + th.drive + '" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="' + id + '-ds" gradientUnits="userSpaceOnUse" x1="' + f(g0[0]) + '" y1="' + f(g0[1]) + '" x2="' + f(g1[0]) + '" y2="' + f(g1[1]) + '">' +
      '<stop offset="0" stop-color="' + th.driveSide + '"/><stop offset=".55" stop-color="' + th.driveSide + '"/><stop offset="1" stop-color="' + th.driveSide + '" stop-opacity="0"/></linearGradient>' +
      '</defs>';

    // Driveway leading into the bay (fades away to the front right)
    var DY0 = 1.45, DY1 = 4.0, DX1 = 10.6;
    s += poly([[BW, DY1, 0], [DX1, DY1, 0], [DX1, DY1, -0.3], [BW, DY1, -0.3]], 'url(#' + id + '-ds)');
    s += poly([[BW - 0.01, DY0, 0], [DX1, DY0, 0], [DX1, DY1, 0], [BW - 0.01, DY1, 0]], 'url(#' + id + '-dr)');

    // Bay slab
    s += poly([[0, BD, 0], [BW, BD, 0], [BW, BD, -0.3], [0, BD, -0.3]], th.floorLeft);
    s += poly([[BW, DY1, 0], [BW, BD, 0], [BW, BD, -0.3], [BW, DY1, -0.3]], th.floorRight);
    s += poly([[0, 0, 0], [BW, 0, 0], [BW, BD, 0], [0, BD, 0]], th.floorTop);
    var g = '';
    for (var i = 1; i < BW; i++) { var a = P(i, 0, 0), b = P(i, BD, 0); g += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); }
    for (var j = 1; j < BD; j++) { var c = P(0, j, 0), d = P(BW, j, 0); g += 'M' + f(c[0]) + ' ' + f(c[1]) + 'L' + f(d[0]) + ' ' + f(d[1]); }
    s += '<path d="' + g + '" stroke="' + th.grid + '" stroke-width="1" fill="none"/>';

    // Bay guide lines and stop bar
    s += line([1.05, 1.62, 0], [BW, 1.62, 0], th.mark, 2) + line([1.05, 3.83, 0], [BW, 3.83, 0], th.mark, 2);
    s += line([1.6, 1.85, 0], [1.6, 3.6, 0], th.mark, 3);

    // Drain grate down the middle of the bay
    s += poly([[1.5, 2.6, 0], [6.3, 2.6, 0], [6.3, 2.86, 0], [1.5, 2.86, 0]], th.drain);
    var sl = '';
    for (var x = 1.62; x < 6.25; x += 0.17) { var p0 = P(x, 2.64, 0), p1 = P(x, 2.82, 0); sl += 'M' + f(p0[0]) + ' ' + f(p0[1]) + 'L' + f(p1[0]) + ' ' + f(p1[1]); }
    s += '<path d="' + sl + '" stroke="' + th.drainSlot + '" stroke-width="1.2" fill="none" opacity=".55"/>';

    // Back walls with a tiled splash band
    s += poly([[0, 0, 0], [BW, 0, 0], [BW, 0, WALL], [0, 0, WALL]], th.wallA);
    s += poly([[0, 0, 0], [0, BD, 0], [0, BD, WALL], [0, 0, WALL]], th.wallB);
    var tl = '';
    for (var tx = 0.45; tx < BW; tx += 0.45) { var q0 = P(tx, 0, 0), q1 = P(tx, 0, 1.35); tl += 'M' + f(q0[0]) + ' ' + f(q0[1]) + 'L' + f(q1[0]) + ' ' + f(q1[1]); }
    for (var ty = 0.45; ty < BD; ty += 0.45) { var r0 = P(0, ty, 0), r1 = P(0, ty, 1.35); tl += 'M' + f(r0[0]) + ' ' + f(r0[1]) + 'L' + f(r1[0]) + ' ' + f(r1[1]); }
    [0.45, 0.9, 1.35].forEach(function (z) {
      var a1 = P(0, 0, z), b1 = P(BW, 0, z), c1 = P(0, BD, z);
      tl += 'M' + f(c1[0]) + ' ' + f(c1[1]) + 'L' + f(a1[0]) + ' ' + f(a1[1]) + 'L' + f(b1[0]) + ' ' + f(b1[1]);
    });
    s += '<path d="' + tl + '" stroke="' + th.tile + '" stroke-width="1" fill="none"/>';
    s += poly([[-0.16, -0.16, WALL], [BW, -0.16, WALL], [BW, 0, WALL], [0, 0, WALL], [0, BD, WALL], [-0.16, BD, WALL]], th.wallCap);
    s += poly([[-0.16, BD, 0], [0, BD, 0], [0, BD, WALL], [-0.16, BD, WALL]], th.wallEnd);
    s += poly([[BW, -0.16, 0], [BW, 0, 0], [BW, 0, WALL], [BW, -0.16, WALL]], th.wallEnd);

    // Bay sign on the back wall
    s += poly([[1.85, 0, 1.66], [4.75, 0, 1.66], [4.75, 0, 2.12], [1.85, 0, 2.12]], th.plate);
    var o = P(2.1, 0, 1.78);
    s += '<text transform="matrix(' + C.toFixed(4) + ' ' + S + ' 0 1 ' + f(o[0]) + ' ' + f(o[1]) + ')" fill="' + th.plateText +
      '" font-size="10.5" font-weight="700" letter-spacing="1.8" style="font-family:var(--ao-font,system-ui,sans-serif)">WASH BAY 1</text>';

    // Buckets in the back corner
    s += floorEllipse(0.62, 0.95, 0.3, th.shadow) + cyl(0.62, 0.95, 0, 0.42, 0.22, 'url(#' + id + '-bk)', th.bucketTop);
    var bt = P(0.62, 0.95, 0.42);
    s += '<ellipse cx="' + f(bt[0]) + '" cy="' + f(bt[1]) + '" rx="' + f(0.17 * K * U) + '" ry="' + f(0.17 * 0.7071 * U) + '" fill="' + th.foam + '" opacity=".9"/>';
    s += floorEllipse(1.12, 0.58, 0.28, th.shadow) + cyl(1.12, 0.58, 0, 0.36, 0.2, 'url(#' + id + '-bk)', th.bucketTop);
    var bt2 = P(1.12, 0.58, 0.36);
    s += '<ellipse cx="' + f(bt2[0]) + '" cy="' + f(bt2[1]) + '" rx="' + f(0.15 * K * U) + '" ry="' + f(0.15 * 0.7071 * U) + '" fill="' + th.bucketIn + '"/>';

    // Pressure washer with a hose reel against the left wall
    s += floorEllipse(0.4, 4.0, 0.45, th.shadow);
    s += box(0.06, 3.6, 0, 0.6, 0.75, 0.95, th.washer);
    s += poly(ringY(0.665, 3.97, 0.52, 0.27, 18), th.reel);
    s += poly(ringY(0.67, 3.97, 0.52, 0.09, 12), th.reelHub);
    var led = P(0.36, 4.35, 0.82);
    s += '<circle cx="' + f(led[0]) + '" cy="' + f(led[1]) + '" r="2" fill="' + ACCENT + '"/>';

    // Bay camera on a bracket, back wall, right end
    s += box(6.28, 0, 2.2, 0.14, 0.26, 0.08, th.cam);
    s += box(6.12, 0.18, 1.98, 0.46, 0.44, 0.26, th.cam);
    var rec = P(6.2, 0.62, 2.18);
    s += '<circle class="cw-rec" cx="' + f(rec[0]) + '" cy="' + f(rec[1]) + '" r="2" fill="' + th.rec + '"/>';
    return s;
  }

  /* ---------- the car ---------- */
  var FOAM = (function () {
    var a = [];
    for (var i = 0; i < 26; i++) {
      var side = i % 3 !== 0;
      a.push(side
        ? { dx: 0.3 + frac(i * 0.618) * 2.9, y: 'side', z: 0.32 + frac(i * 0.414) * 0.46, r: 2.4 + 3 * frac(i * 0.93), k: i / 26 }
        : { dx: 0.2 + frac(i * 0.29) * 3.1, y: 'top', yy: 0.25 + frac(i * 0.77) * 1.25, r: 2.6 + 3 * frac(i * 0.57), k: i / 26 });
    }
    return a;
  })();

  function carShadow(st, th) {
    var x0 = st.carX, x1 = x0 + CAR_L, op = st.carA * (1 - 0.45 * st.carZ / LIFT);
    return poly([[x0 - 0.12, CAR_Y0 - 0.04, 0], [x1 + 0.14, CAR_Y0 - 0.04, 0], [x1 + 0.14, CAR_Y1 + 0.14, 0], [x0 - 0.12, CAR_Y1 + 0.14, 0]], th.shadow,
      ' opacity="' + op.toFixed(3) + '"');
  }

  function car(st, th0) {
    // act 2 car: same body in the second paint; lifting is a pure vertical shift in this projection
    var th = st.act2 ? Object.assign({}, th0, th0.car2) : th0;
    var x0 = st.carX, x1 = x0 + CAR_L, y0 = CAR_Y0, y1 = CAR_Y1;
    var yc0 = y0 + 0.14, yc1 = y1 - 0.14, a = x0 + 0.8, b = x0 + 1.35, c = x0 + 2.5, d = x0 + 2.98;
    var s = '<g opacity="' + st.carA.toFixed(3) + '"' + (st.carZ > 0.001 ? ' transform="translate(0 ' + f(-st.carZ * U) + ')"' : '') + '>';

    // lower body + bumpers
    s += box(x0, y0, ZB, CAR_L, CAR_W, ZT - ZB, [th.carTop, th.carLeft, th.carRight]);
    s += poly([[x0, y1, ZB], [x1, y1, ZB], [x1, y1, ZB + 0.1], [x0, y1, ZB + 0.1]], th.bumper);
    s += poly([[x1, y0, ZB], [x1, y1, ZB], [x1, y1, ZB + 0.1], [x1, y0, ZB + 0.1]], th.bumper);
    // rear: tail lights and plate
    s += poly([[x1 + 0.005, y0 + 0.12, 0.6], [x1 + 0.005, y0 + 0.44, 0.6], [x1 + 0.005, y0 + 0.44, 0.72], [x1 + 0.005, y0 + 0.12, 0.72]], th.tail);
    s += poly([[x1 + 0.005, y1 - 0.44, 0.6], [x1 + 0.005, y1 - 0.12, 0.6], [x1 + 0.005, y1 - 0.12, 0.72], [x1 + 0.005, y1 - 0.44, 0.72]], th.tail);
    var ym = (y0 + y1) / 2;
    s += poly([[x1 + 0.005, ym - 0.24, 0.38], [x1 + 0.005, ym + 0.24, 0.38], [x1 + 0.005, ym + 0.24, 0.52], [x1 + 0.005, ym - 0.24, 0.52]], th.plateCar);

    // cabin: windscreen, roof, rear screen, side glass
    s += poly([[a, yc0, ZT], [b, yc0, ZC], [b, yc1, ZC], [a, yc1, ZT]], th.glassSlope);
    s += poly([[a + 0.12, yc0 + 0.35, ZT + 0.11], [a + 0.22, yc0 + 0.35, ZT + 0.2], [a + 0.36, yc1 - 0.25, ZC - 0.05], [a + 0.26, yc1 - 0.25, ZC - 0.14]], th.glassHi);
    s += poly([[b, yc0, ZC], [c, yc0, ZC], [c, yc1, ZC], [b, yc1, ZC]], th.roof);
    s += poly([[c, yc0, ZC], [d, yc0, ZT], [d, yc1, ZT], [c, yc1, ZC]], th.glassSlope);
    s += poly([[a, yc1, ZT], [b, yc1, ZC], [c, yc1, ZC], [d, yc1, ZT]], th.trim);
    var open = st.door > 0.01;
    var fwin = [[a + 0.1, yc1, ZT + 0.05], [b + 0.03, yc1, ZC - 0.06], [x0 + 1.76, yc1, ZC - 0.06], [x0 + 1.76, yc1, ZT + 0.05]];
    var rwin = [[x0 + 1.84, yc1, ZT + 0.05], [x0 + 1.84, yc1, ZC - 0.06], [c - 0.02, yc1, ZC - 0.06], [d - 0.12, yc1, ZT + 0.05]];
    s += poly(fwin, open ? th.interior : th.glass) + poly(rwin, open ? th.interior : th.glass);
    if (!open) {
      s += poly([[a + 0.2, yc1, ZT + 0.08], [a + 0.32, yc1, ZT + 0.08], [b + 0.12, yc1, ZC - 0.09], [b, yc1, ZC - 0.09]], th.glassHi);
    }

    // doors: seams and handles, or open with the interior showing
    if (!open) {
      [0.9, 1.8, 2.65].forEach(function (k) { s += line([x0 + k, y1 + 0.003, ZB + 0.1], [x0 + k, y1 + 0.003, ZT - 0.01], th.trim, 1.1); });
      s += line([x0 + 1.52, y1 + 0.004, 0.69], [x0 + 1.7, y1 + 0.004, 0.69], th.hub, 1.6, ' stroke-linecap="round"');
      s += line([x0 + 2.4, y1 + 0.004, 0.69], [x0 + 2.58, y1 + 0.004, 0.69], th.hub, 1.6, ' stroke-linecap="round"');
    } else {
      s += poly([[x0 + 0.9, y1, ZB + 0.1], [x0 + 2.65, y1, ZB + 0.1], [x0 + 2.65, y1, ZT], [x0 + 0.9, y1, ZT]], th.interior);
      // seats seen through the openings
      s += box(x0 + 1.3, y0 + 0.35, 0.42, 0.3, 1.05, 0.12, [th.seat, th.doorInner, th.doorInner]);
      s += poly([[x0 + 1.32, yc1 - 0.2, 0.54], [x0 + 1.52, yc1 - 0.2, 0.54], [x0 + 1.42, yc1 - 0.2, 1.1], [x0 + 1.24, yc1 - 0.2, 1.1]], th.seat);
      s += box(x0 + 2.15, y0 + 0.3, 0.42, 0.42, 1.15, 0.12, [th.seat, th.doorInner, th.doorInner]);
      s += poly([[x0 + 2.42, yc1 - 0.2, 0.54], [x0 + 2.6, yc1 - 0.2, 0.54], [x0 + 2.52, yc1 - 0.2, 1.06], [x0 + 2.36, yc1 - 0.2, 1.06]], th.seat);
    }

    // foam and rinse shine on the body
    if (st.foam > 0 && st.rinse > 0) {
      FOAM.forEach(function (fm) {
        if (st.foam < fm.k) return;
        var al = clamp01((st.foam - fm.k) * 8) * st.rinse * 0.92;
        var p = fm.y === 'side' ? P(x0 + fm.dx, y1 + 0.01, fm.z) : P(x0 + fm.dx, y0 + fm.yy, fm.dx > 0.8 && fm.dx < 2.98 ? (fm.dx > 1.35 && fm.dx < 2.5 ? ZC : ZT + 0.12) : ZT);
        s += '<g fill="' + th.foam + '" opacity="' + al.toFixed(3) + '"><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(fm.r) + '"/>' +
          '<circle cx="' + f(p[0] + fm.r * 0.9) + '" cy="' + f(p[1] + fm.r * 0.35) + '" r="' + f(fm.r * 0.72) + '"/>' +
          '<circle cx="' + f(p[0] - fm.r * 0.8) + '" cy="' + f(p[1] + fm.r * 0.45) + '" r="' + f(fm.r * 0.6) + '"/></g>';
      });
    }
    if (st.shine >= 0) {
      var sx = x0 - 0.4 + st.shine * (CAR_L + 0.8), sa = Math.max(x0, sx - 0.45), sb = Math.min(x1, sx);
      if (sb > sa) s += poly([[sa, y1 + 0.01, ZB + 0.12], [sb, y1 + 0.01, ZB + 0.12], [sb, y1 + 0.01, ZT - 0.04], [sa, y1 + 0.01, ZT - 0.04]], '#FFFFFF', ' opacity=".32"');
    }

    // wheels
    [x0 + 0.78, x0 + 2.78].forEach(function (cx) {
      s += poly(ringX(cx, y1 + 0.012, 0.32, 0.32, 20), th.tire);
      s += poly(ringX(cx, y1 + 0.016, 0.32, 0.15, 14), th.hub);
      for (var k = 0; k < 3; k++) {
        var ang = -st.wheel + k * Math.PI * 2 / 3;
        s += line([cx, y1 + 0.018, 0.32], [cx + 0.14 * Math.cos(ang), y1 + 0.018, 0.32 + 0.14 * Math.sin(ang)], th.tire, 1.4);
      }
    });

    // open door panels (front, then rear)
    if (open) {
      [[x0 + 0.9, 0.9], [x0 + 1.8, 0.85]].forEach(function (dr) {
        var hx = dr[0], L = dr[1], ex = hx + L * Math.cos(st.door), ey = y1 + L * Math.sin(st.door);
        var outer = Math.cos(st.door) - Math.sin(st.door) > 0;
        s += poly([[hx, y1, ZB + 0.1], [ex, ey, ZB + 0.1], [ex, ey, ZT], [hx, y1, ZT]], outer ? th.carLeft : th.doorInner);
        s += poly([[hx, y1, ZT], [ex, ey, ZT], [ex, ey, ZT + 0.4], [hx, y1, ZT + 0.46]], outer ? th.glass : th.glassSlope, ' stroke="' + th.trim + '" stroke-width="2.2" stroke-linejoin="round"');
        if (!outer) s += line([lerp(hx, ex, 0.25), lerp(y1, ey, 0.25), 0.55], [lerp(hx, ex, 0.75), lerp(y1, ey, 0.75), 0.55], th.seat, 2.2, ' stroke-linecap="round"');
      });
    }
    return s + '</g>';
  }

  function carBox(st) {
    var x0 = st.carX, x1 = x0 + CAR_L, xs = [], ys = [];
    [[x0, CAR_Y0, ZB], [x1, CAR_Y0, ZB], [x0, CAR_Y1, 0], [x1, CAR_Y1, 0], [x1, CAR_Y0, ZT], [x0, CAR_Y0, ZT],
      [x0 + 1.35, CAR_Y0 + 0.14, ZC], [x0 + 2.5, CAR_Y0 + 0.14, ZC], [x0 + 1.35, CAR_Y1 - 0.14, ZC]].forEach(function (q) {
      var p = P(q[0], q[1], q[2] + st.carZ); xs.push(p[0]); ys.push(p[1]);
    });
    return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
  }

  /* ---------- the lift (act 2) ---------- */
  function padQuad(z) { var x0 = PAD[0], y0 = PAD[1], x1 = x0 + PAD[2], y1 = y0 + PAD[3]; return [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; }

  // floor: the pad lying flush when retracted, else the open pit it rose from
  function liftBase(st, th) {
    return st.padZ < 0.02 ? poly(padQuad(0), th.liftTop, ' stroke="' + th.liftEdge + '" stroke-width="1"') : poly(padQuad(0), th.liftPit);
  }

  // scissor arms in one plane (y), from the pit up to the underside of the pad
  function scissor(st, th, y) {
    var zb = st.padZ - PAD_H;
    if (zb < 0.03) return '';
    var xc = PAD[0] + PAD[2] / 2, hs = Math.sqrt(Math.max(SCISSOR * SCISSOR - zb * zb, 0)) / 2, ex = ' stroke-linecap="round"';
    var pv = P(xc, y, zb / 2);
    return line([xc - hs - 0.1, y, 0.02], [xc + hs + 0.1, y, 0.02], th.liftArm, 3.4, ex) +
      line([xc - hs, y, 0.04], [xc + hs, y, zb], th.liftArm, 3, ex) + line([xc + hs, y, 0.04], [xc - hs, y, zb], th.liftArm, 3, ex) +
      '<circle cx="' + f(pv[0]) + '" cy="' + f(pv[1]) + '" r="2.6" fill="' + th.liftRight + '" stroke="' + th.liftArm + '" stroke-width="1.2"/>';
  }

  function pad(st, th) {
    if (st.padZ < 0.02) return '';
    var h = Math.min(PAD_H, st.padZ);
    return box(PAD[0], PAD[1], st.padZ - h, PAD[2], PAD[3], h, [th.liftTop, th.liftLeft, th.liftRight]);
  }

  /* ---------- worker, hose and water ---------- */
  // nozzle tip: held at the car (act 1), or raised up towards the underside of the lifted car (act 2)
  function hand(st) {
    var u = st.up;
    return [st.wx - 0.02 + 0.24 * u, st.wy - 0.36 - 0.12 * st.lean - 0.06 * u, 0.72 + 0.33 * u + st.bob];
  }

  function hose(st, th) {
    var o = P(0.67, 3.97, 0.3), a = P(0.95, 4.35, 0), bx = st.wx + 0.12, by = st.wy + 0.2, b = P(bx, by, 0);
    var c1 = P(1.7, 4.95, 0), c2 = P(bx - 0.5, by + 0.45, 0), h = hand(st), hp = P(h[0], h[1], h[2]);
    var mid = P(st.wx + 0.05, st.wy - 0.05, 0.45 + st.bob);
    return '<path d="M' + f(o[0]) + ' ' + f(o[1]) + 'Q' + f(a[0] - 4) + ' ' + f(o[1] + 4) + ' ' + f(a[0]) + ' ' + f(a[1]) +
      'C' + f(c1[0]) + ' ' + f(c1[1]) + ' ' + f(c2[0]) + ' ' + f(c2[1]) + ' ' + f(b[0]) + ' ' + f(b[1]) +
      'Q' + f(mid[0]) + ' ' + f(mid[1]) + ' ' + f(hp[0]) + ' ' + f(hp[1]) + '" stroke="' + th.hose + '" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function worker(st, th, id) {
    var x = st.wx, y = st.wy, z0 = st.bob, s = floorEllipse(x, y, 0.3, th.shadow);
    // nozzle (held towards the car)
    var hn = hand(st), n0 = P(x - 0.02, y - 0.16, 0.62 + z0), n1 = P(hn[0], hn[1], hn[2]);
    s += '<line x1="' + f(n0[0]) + '" y1="' + f(n0[1]) + '" x2="' + f(n1[0]) + '" y2="' + f(n1[1]) + '" stroke="' + th.hose + '" stroke-width="3" stroke-linecap="round"/>';
    s += cyl(x, y, z0, 0.98, 0.23, 'url(#' + id + '-wb)', th.workerTop);
    var h = P(x, y - 0.3 * st.lean, z0 + 1.2 - 0.18 * st.lean), hr = 0.2 * K * U;
    s += '<circle cx="' + f(h[0]) + '" cy="' + f(h[1]) + '" r="' + f(hr) + '" fill="' + th.skin + '"/>';
    s += '<path d="M' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'A' + f(hr) + ' ' + f(hr) + ' 0 0 1 ' + f(h[0] + hr) + ' ' + f(h[1] - hr * 0.1) +
      'Q' + f(h[0]) + ' ' + f(h[1] - hr * 0.55) + ' ' + f(h[0] - hr) + ' ' + f(h[1] - hr * 0.1) + 'Z" fill="' + th.hair + '"/>';
    return s;
  }

  function spray(st, th) {
    if (st.spray <= 0.001) return '';
    var x0 = st.carX, x1 = x0 + CAR_L, h = hand(st), s = '', mx = 0, mz = 0, n = 34;
    for (var i = 0; i < n; i++) {
      var tz = 0.36 + frac(i * 0.71) * 0.8, tx = Math.max(x0 + 0.2, Math.min(x1 - 0.2, st.wx - 0.6 + frac(i * 0.37) * 1.2));
      var ty = tz > ZT ? CAR_Y1 - 0.13 : CAR_Y1 + 0.02;
      var p = frac(st.t * 1.8 + i * 0.618), q = Math.max(0, p - 0.09);
      var A = [lerp(h[0], tx, p), lerp(h[1], ty, p), lerp(h[2], tz, p) + 0.12 * Math.sin(Math.PI * p)];
      var B = [lerp(h[0], tx, q), lerp(h[1], ty, q), lerp(h[2], tz, q) + 0.12 * Math.sin(Math.PI * q)];
      var al = st.spray * (p < 0.12 ? p / 0.12 : 1) * (p > 0.86 ? (1 - p) / 0.14 : 1);
      s += line(B, A, i % 2 ? th.water1 : th.water2, 2.1, ' stroke-linecap="round" opacity="' + al.toFixed(3) + '"');
      if (p > 0.8) { var sp = P(tx, ty + 0.04, tz); s += '<circle cx="' + f(sp[0] + (frac(i * 0.33) - 0.5) * 10) + '" cy="' + f(sp[1] - (p - 0.8) * 30) + '" r="1.6" fill="' + th.water1 + '" opacity="' + (al * 0.9).toFixed(3) + '"/>'; }
      mx += tx; mz += tz;
    }
    var m = P(mx / n, CAR_Y1 + 0.05, mz / n);
    s = '<ellipse cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" rx="' + f(24 + 3 * Math.sin(st.t * 7)) + '" ry="15" fill="' + th.mist + '" opacity="' + st.spray.toFixed(3) + '"/>' + s;
    return s;
  }

  // act 2: a fan of jets from the raised nozzle up to the sill; they vanish under the car (drawn before it)
  function underSpray(st, th) {
    if (st.uspray <= 0.001) return '';
    var x0 = st.carX, x1 = x0 + CAR_L, h = hand(st), zt = st.carZ + ZB, s = '';
    var lo = Math.max(x0 + 0.2, st.wx - 1.0), hi = Math.min(x1 - 0.2, st.wx + 0.55);
    var c0 = P(h[0], h[1], h[2]), c1 = P(lo, CAR_Y1 - 0.05, zt + 0.1), c2 = P(hi, CAR_Y1 - 0.05, zt + 0.1);
    s += '<polygon points="' + f(c0[0]) + ',' + f(c0[1]) + ' ' + f(c1[0]) + ',' + f(c1[1]) + ' ' + f(c2[0]) + ',' + f(c2[1]) + '" fill="' + th.mist + '" opacity="' +
      (st.uspray * (0.85 + 0.15 * Math.sin(st.t * 9))).toFixed(3) + '"/>';
    for (var i = 0; i < 34; i++) {
      var tx = lerp(lo, hi, frac(i * 0.37)), ty = CAR_Y1 - 0.1 - frac(i * 0.53) * 0.45;
      var p = frac(st.t * 1.9 + i * 0.618), q = Math.max(0, p - 0.16);
      var A = [lerp(h[0], tx, p), lerp(h[1], ty, p), lerp(h[2], zt, p) + 0.08 * Math.sin(Math.PI * p)];
      var B = [lerp(h[0], tx, q), lerp(h[1], ty, q), lerp(h[2], zt, q) + 0.08 * Math.sin(Math.PI * q)];
      var al = st.uspray * (p < 0.1 ? p / 0.1 : 1);
      s += line(B, A, i % 2 ? th.water1 : th.water2, 2.3, ' stroke-linecap="round" opacity="' + al.toFixed(3) + '"');
    }
    return s;
  }

  // act 2, in front of the car: mist and splash where the jets meet the sill, run-off dripping from it
  function underDrips(st, th) {
    var s = '', x0 = st.carX, zs = st.carZ + ZB, i, p;
    if (st.uspray > 0.001) {
      var m = P(st.wx - 0.2, CAR_Y1 + 0.02, zs - 0.02);
      s += '<ellipse cx="' + f(m[0]) + '" cy="' + f(m[1]) + '" rx="' + f(30 + 3 * Math.sin(st.t * 7)) + '" ry="13" fill="' + th.mist + '" opacity="' + st.uspray.toFixed(3) + '"/>';
      for (i = 0; i < 12; i++) {
        p = frac(st.t * 2.3 + i * 0.41);
        var e = P(Math.max(x0 + 0.25, st.wx - 0.95 + frac(i * 0.37) * 1.45), CAR_Y1 + 0.02, zs);
        s += '<circle cx="' + f(e[0] + (frac(i * 0.33) - 0.5) * 16 * p) + '" cy="' + f(e[1] + 4 + p * p * 20) + '" r="1.6" fill="' + th.water1 + '" opacity="' + (st.uspray * (1 - p) * 0.9).toFixed(3) + '"/>';
      }
    }
    if (st.drip > 0.001) {
      for (i = 0; i < 12; i++) {
        var x = x0 + 0.3 + frac(i * 0.618) * (CAR_L - 0.6), z;
        p = frac(st.t * 1.15 + i * 0.29); z = zs * (1 - p * p);
        var al = st.drip * (p < 0.08 ? p / 0.08 : 1) * (p > 0.86 ? (1 - p) / 0.14 : 1);
        s += line([x, CAR_Y1 + 0.03, Math.min(zs, z + 0.13)], [x, CAR_Y1 + 0.03, z], i % 2 ? th.water1 : th.water2, 1.7, ' stroke-linecap="round" opacity="' + al.toFixed(3) + '"');
      }
    }
    return s;
  }

  function innerMist(st, th) {
    if (st.mist <= 0.001) return '';
    var x0 = st.carX, h = [st.wx - 0.05, st.wy - 0.5, 0.86], s = '';
    for (var i = 0; i < 12; i++) {
      var tx = x0 + 1.0 + frac(i * 0.37) * 1.55, tz = 0.72 + frac(i * 0.71) * 0.42, ty = CAR_Y1 - 0.45;
      var p = frac(st.t * 2.1 + i * 0.618), q = Math.max(0, p - 0.08);
      var A = [lerp(h[0], tx, p), lerp(h[1], ty, p), lerp(h[2], tz, p)], B = [lerp(h[0], tx, q), lerp(h[1], ty, q), lerp(h[2], tz, q)];
      var al = st.mist * (p < 0.15 ? p / 0.15 : 1) * (p > 0.8 ? (1 - p) / 0.2 : 1);
      s += line(B, A, th.water2, 1.5, ' stroke-linecap="round" opacity="' + al.toFixed(3) + '"');
    }
    return s;
  }

  function sparkles(st, th, id) {
    var x0 = st.carX, s = '', t = st.t;
    if (t > 9.0 && t < 10.0) {
      [[0.45, CAR_Y1 + 0.01, 0.7], [1.15, CAR_Y1 - 0.13, 1.18], [2.0, (CAR_Y0 + CAR_Y1) / 2, ZC], [3.1, CAR_Y1 + 0.01, 0.55],
        [3.2, CAR_Y0 + 0.4, ZT], [0.5, CAR_Y0 + 0.9, ZT]].forEach(function (q, j) {
        var u = seg(t, 9.0 + 0.1 * j, 9.45 + 0.1 * j);
        if (u > 0 && u < 1) s += star(P(x0 + q[0], q[1], q[2]), 8 * Math.sin(Math.PI * u), th.sparkle, th.sparkleEdge, 1);
      });
    }
    if (t > 10.9 && t < 12.5) {
      var w = seg(t, 10.9, 11.1) * (1 - seg(t, 12.2, 12.5));
      for (var j = 0; j < 7; j++) {
        var u2 = frac((t - 10.9) / 1.1 + j * 0.37);
        s += star(P(x0 + 1.05 + 0.24 * j, CAR_Y1 - 0.34, 0.86 + 0.3 * frac(j * 0.53)), 6.5 * Math.sin(Math.PI * u2), th.sparkle, th.sparkleEdge, w);
      }
    }
    if (t > 25.6 && t < 26.7) {   // act 2: a clean underside, glints along the sill of the raised car
      [0.35, 1.25, 2.2, 3.05].forEach(function (dx, j) {
        var u3 = seg(t, 25.6 + 0.13 * j, 26.1 + 0.13 * j);
        if (u3 > 0 && u3 < 1) s += star(P(x0 + dx, CAR_Y1 + 0.01, st.carZ + ZB + 0.06), 7.5 * Math.sin(Math.PI * u3), th.sparkle, th.sparkleEdge, 1);
      });
    }
    return s ? '<g filter="url(#' + id + '-glow)">' + s + '</g>' : '';
  }

  /* ---------- camera view ---------- */
  function hull(points) {
    var p = points.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cross(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [];
    p.forEach(function (q) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    for (var i = p.length - 1; i >= 0; i--) { var q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    up.pop(); lo.pop();
    return lo.concat(up);
  }

  function footprint(st, th, id) {
    var pp = pts(FOOT.map(function (q) { return [q[0], q[1], 0]; })), a = st.cone, s = '';
    s += '<polygon points="' + pp + '" fill="' + th.footIdle + '" opacity="' + (1 - a).toFixed(3) + '"/>';
    s += '<polygon points="' + pp + '" fill="' + th.footOn + '" opacity="' + a.toFixed(3) + '"/>';
    s += '<polygon points="' + pp + '" fill="none" stroke="' + th.coneIdleEdge + '" stroke-width="1.4" stroke-dasharray="6 5" opacity="' + (1 - a).toFixed(3) + '"/>';
    if (a > 0.01) s += '<polygon points="' + pp + '" fill="none" stroke="' + th.coneOnEdge + '" stroke-width="2" stroke-dasharray="6 5" opacity="' + a.toFixed(3) + '" filter="url(#' + id + '-glow)"/>';
    return s;
  }

  function fan(st, th, id) {
    var L = P(LENS[0], LENS[1], LENS[2]), corners = FOOT.map(function (q) { return P(q[0], q[1], 0); });
    var hp = hull([L].concat(corners)).map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ');
    var a = st.cone, s = '';
    s += '<polygon points="' + hp + '" fill="' + th.coneIdle + '" opacity="' + (1 - a).toFixed(3) + '"/>';
    s += '<polygon points="' + hp + '" fill="' + th.coneOn + '" opacity="' + a.toFixed(3) + '"/>';
    var hl = hull([L].concat(corners)), li = 0, e = '';
    hl.forEach(function (p, i) { if (p === L) li = i; });
    [hl[(li + 1) % hl.length], hl[(li + hl.length - 1) % hl.length]].forEach(function (p) { e += 'M' + f(L[0]) + ' ' + f(L[1]) + 'L' + f(p[0]) + ' ' + f(p[1]); });
    s += '<path d="' + e + '" stroke="' + th.coneIdleEdge + '" stroke-width="1" fill="none" opacity="' + ((1 - a) * 0.8).toFixed(3) + '"/>';
    if (a > 0.01) s += '<path d="' + e + '" stroke="' + th.coneOnEdge + '" stroke-width="1.3" fill="none" opacity="' + (a * 0.7).toFixed(3) + '"/>';
    // lens ring
    s += '<circle cx="' + f(L[0]) + '" cy="' + f(L[1]) + '" r="4.4" fill="' + th.lens + '" stroke="' + th.lensIdle + '" stroke-width="1.6"/>';
    if (a > 0.01) s += '<circle cx="' + f(L[0]) + '" cy="' + f(L[1]) + '" r="4.4" fill="none" stroke="' + ACCENT + '" stroke-width="1.8" opacity="' + a.toFixed(3) + '" filter="url(#' + id + '-glow)"/>';
    return s;
  }

  function bbox(st) {
    if (st.boxA <= 0.001) return '';
    var b = carBox(st), pad = 7, k = 1 + 0.16 * (1 - st.snap);
    var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, hw = (b.x1 - b.x0) / 2 * k + pad, hh = (b.y1 - b.y0) / 2 * k + pad;
    var X0 = cx - hw, X1 = cx + hw, Y0 = cy - hh, Y1 = cy + hh, L = 13;
    var s = '<g opacity="' + st.boxA.toFixed(3) + '">';
    s += '<rect x="' + f(X0) + '" y="' + f(Y0) + '" width="' + f(X1 - X0) + '" height="' + f(Y1 - Y0) + '" rx="3" fill="none" stroke="' + ACCENT + '" stroke-width="1.4" stroke-opacity=".85"/>';
    s += '<path d="M' + f(X0) + ' ' + f(Y0 + L) + 'V' + f(Y0) + 'H' + f(X0 + L) + 'M' + f(X1 - L) + ' ' + f(Y0) + 'H' + f(X1) + 'V' + f(Y0 + L) +
      'M' + f(X1) + ' ' + f(Y1 - L) + 'V' + f(Y1) + 'H' + f(X1 - L) + 'M' + f(X0 + L) + ' ' + f(Y1) + 'H' + f(X0) + 'V' + f(Y1 - L) +
      '" fill="none" stroke="' + ACCENT + '" stroke-width="3.2" stroke-linecap="round"/>';
    return s + '</g>';
  }

  function puddles(st, th) {
    var s = '';
    [[st.puddle, [[2.6, 4.05, 0.42], [4.2, 3.95, 0.5], [5.9, 2.9, 0.38], [1.7, 2.5, 0.3]]],
      [st.puddle2, [[3.0, 3.95, 0.4], [4.3, 3.9, 0.46], [3.6, 2.75, 0.36], [5.3, 3.3, 0.3]]]].forEach(function (set) {
      if (set[0] <= 0.001) return;
      set[1].forEach(function (q) {
        var p = P(q[0], q[1], 0);
        s += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + f(q[2] * K * U * 1.4) + '" ry="' + f(q[2] * 0.7071 * U) + '" fill="' + th.puddle + '" opacity="' + set[0].toFixed(3) + '"/>';
      });
    });
    return s;
  }

  function buildDynamic(st, th, id) {
    var hasCar = st.carA > 0;
    return liftBase(st, th) + puddles(st, th) + footprint(st, th, id) + (hasCar ? carShadow(st, th) : '') +
      scissor(st, th, ARMS[0]) + scissor(st, th, ARMS[1]) + pad(st, th) + underSpray(st, th) +
      (hasCar ? car(st, th) : '') + underDrips(st, th) + hose(st, th) +
      spray(st, th) + worker(st, th, id) + innerMist(st, th) + fan(st, th, id) + bbox(st) + sparkles(st, th, id);
  }

  function viewBox() {
    var xs = [], ys = [];
    [[-0.16, -0.16, WALL + 0.1], [BW, -0.16, WALL + 0.1], [-0.16, BD, WALL + 0.1], [0, BD, -0.3], [BW, BD, -0.3],
      [10.6, 1.45, -0.3], [10.6, 4.0, -0.3], [START_X + CAR_L, CAR_Y0, ZT], [START_X + CAR_L, CAR_Y1, 0]].forEach(function (q) {
      var p = P(q[0], q[1], q[2]); xs.push(p[0]); ys.push(p[1]);
    });
    var pad = 14, x = Math.min.apply(null, xs) - pad, y = Math.min.apply(null, ys) - pad;
    return [f(x), f(y), f(Math.max.apply(null, xs) + pad - x), f(Math.max.apply(null, ys) + pad - y)].join(' ');
  }

  /* ---------- styles ---------- */
  var cssDone = false;
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    var st = document.createElement('style');
    st.textContent =
      ':where(.cw-wrap){position:relative;width:100%;aspect-ratio:16/8;display:grid;grid-template-columns:minmax(200px,25%) minmax(0,1fr);grid-template-rows:minmax(0,1fr);align-items:center;gap:clamp(16px,2.6vw,36px);font-family:var(--ao-font,inherit)}' +
      ':where(.cw-stage){position:relative;align-self:stretch;min-width:0;min-height:0}' +
      ':where(.cw-stage) svg{position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}' +
      ':where(.cw-panel){background:var(--ao-card-bg,#FFFFFF);color:var(--ao-card-fg,#17120F);border:1px solid var(--ao-card-border,#E3DED6);border-radius:12px;padding:20px 22px 22px;' +
      'box-shadow:0 1px 1px rgba(23,18,15,.04),0 10px 24px -12px rgba(23,18,15,.22)}' +
      ':where(.cw-head){display:flex;align-items:center;gap:9px;margin:0 0 16px;font-weight:650;font-size:14px;line-height:1.2;letter-spacing:-.005em}' +
      ':where(.cw-dot){width:8px;height:8px;border-radius:50%;flex:none;background:currentColor;opacity:.4;transition:background-color .35s,opacity .35s,box-shadow .35s}' +
      ':where(.cw-wrap.is-counting) .cw-dot{background:var(--ao-accent,#E8722A);opacity:1;box-shadow:0 0 0 4px color-mix(in srgb,var(--ao-accent,#E8722A) 22%,transparent)}' +
      ':where(.cw-label){margin:0;font-size:13.5px;line-height:1.3;color:var(--ao-card-muted,#5E534B)}' +
      ':where(.cw-num){margin:8px 0 0;font:700 clamp(44px,5vw,68px)/.95 var(--ao-mono,ui-monospace,monospace);letter-spacing:-.04em;font-variant-numeric:tabular-nums;transform-origin:0 70%;display:inline-block}' +
      ':where(.cw-num.is-pop){animation:cw-pop .55s cubic-bezier(.2,.9,.3,1.35)}' +
      ':where(.cw-rule){height:1px;background:var(--ao-card-border,#E3DED6);margin:18px 0 16px}' +
      ':where(.cw-svc){margin:6px 0 0;font-weight:750;font-size:clamp(20px,2vw,26px);line-height:1.15;letter-spacing:-.015em;min-height:1.15em;white-space:nowrap}' +
      ':where(.cw-svc.is-empty){color:var(--ao-card-muted,#5E534B);font-weight:500}' +
      ':where(.cw-caret){display:inline-block;width:2px;height:.92em;margin-left:3px;vertical-align:-.1em;background:var(--ao-accent,#E8722A);animation:cw-blink .9s steps(2,start) infinite}' +
      ':where(.cw-compact){grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);aspect-ratio:4/5;align-items:stretch;gap:14px}' +
      ':where(.cw-compact) .cw-panel{display:grid;grid-template-columns:1fr 1fr;column-gap:16px;padding:14px 16px 16px}' +
      ':where(.cw-compact) .cw-head{grid-column:1 / -1;margin-bottom:10px}' +
      ':where(.cw-compact) .cw-rule{display:none}' +
      ':where(.cw-compact) .cw-num{font-size:40px}' +
      ':where(.cw-compact) .cw-svc{font-size:19px;margin-top:10px}' +
      '.cw-rec{animation:cw-blink 1.6s steps(2,start) infinite}' +
      '@keyframes cw-pop{0%{transform:scale(1)}35%{transform:scale(1.16);color:var(--ao-accent,#E8722A)}100%{transform:scale(1)}}' +
      '@keyframes cw-blink{to{visibility:hidden}}' +
      '@media (prefers-reduced-motion:reduce){.cw-rec,.cw-caret{animation:none}}';
    document.head.appendChild(st);
  }

  /* ---------- mount ---------- */
  var seq = 0;
  function mount(el, opts) {
    opts = opts || {};
    injectCSS();
    var id = 'cw' + (++seq);
    var th = Object.assign({}, THEMES[opts.theme || el.getAttribute('data-theme') || 'light'] || THEMES.light, opts.colors || {});
    el.classList.add('cw-wrap');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'A carwash bay watched by a camera. A car drives in and a worker washes it outside and inside: the camera counts it, ' +
      'one car counted today, service type inner wash. A second car drives onto the lift, is raised and washed underneath: two cars counted today, service type under wash.');
    el.innerHTML =
      '<div class="cw-panel" aria-hidden="true">' +
        '<p class="cw-head"><span class="cw-dot"></span>Wash bay 1 camera</p>' +
        '<div><p class="cw-label">Cars counted today</p><p class="cw-num">0</p></div>' +
        '<div class="cw-rule"></div>' +
        '<div><p class="cw-label">Service type</p><p class="cw-svc is-empty">&mdash;</p></div>' +
      '</div>' +
      '<div class="cw-stage" aria-hidden="true"><svg viewBox="' + viewBox() + '" preserveAspectRatio="xMidYMid meet">' +
        buildStatic(id, th) + '<g class="cw-dyn"></g></svg></div>';
    var dyn = el.querySelector('.cw-dyn'), numEl = el.querySelector('.cw-num'), svcEl = el.querySelector('.cw-svc');
    var shown = { count: -1, svc: -1, svcText: '', typing: null, counting: null };

    function paint(t, live) {
      var st = state(t);
      dyn.innerHTML = buildDynamic(st, th, id);
      if (st.count !== shown.count) {
        numEl.textContent = String(st.count);
        if (live && st.count > shown.count && shown.count >= 0) { numEl.classList.remove('is-pop'); void numEl.offsetWidth; numEl.classList.add('is-pop'); }
        shown.count = st.count;
      }
      if (st.svc !== shown.svc || st.typing !== shown.typing || st.svcText !== shown.svcText) {
        if (st.svc === 0) { svcEl.innerHTML = '&mdash;'; svcEl.classList.add('is-empty'); }
        else {
          svcEl.classList.remove('is-empty');
          svcEl.textContent = st.svcText.slice(0, st.svc);
          if (st.typing && live) svcEl.insertAdjacentHTML('beforeend', '<span class="cw-caret"></span>');
        }
        shown.svc = st.svc; shown.typing = st.typing; shown.svcText = st.svcText;
      }
      if (st.counting !== shown.counting) { el.classList.toggle('is-counting', st.counting); shown.counting = st.counting; }
    }

    var ro = new ResizeObserver(function (en) { el.classList.toggle('cw-compact', en[0].contentRect.width < 620); });
    ro.observe(el);

    var q = global.location && /[?&]cwt=([\d.]+)/.exec(global.location.search);
    var seek = opts.seek != null ? opts.seek : q ? parseFloat(q[1]) : null;
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seek != null || reduce) {
      paint(seek != null ? seek % LOOP : 11.7, false);
      return { destroy: function () { ro.disconnect(); }, seek: function (t) { paint(t % LOOP, false); } };
    }

    var lt = 0, last = 0, raf = 0, running = false;
    paint(0, false);
    function step(now) {
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
      lt = (lt + dt) % LOOP;
      paint(lt, true);
      raf = requestAnimationFrame(step);
    }
    function start() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(step); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    var io = new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 });
    io.observe(el);
    return { destroy: function () { stop(); io.disconnect(); ro.disconnect(); }, seek: function (t) { lt = t % LOOP; } };
  }

  function mountAll(sel) {
    document.querySelectorAll(sel || '[data-carwash]').forEach(function (el) {
      if (!el.__cw) el.__cw = mount(el);
    });
  }

  global.AfrigenticCarwash = { mount: mount, mountAll: mountAll, themes: THEMES };
})(window);

export default window.AfrigenticCarwash;
