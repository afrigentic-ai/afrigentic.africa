/* Afrigentic signal field
 * Road users (cars, matatus, boda bodas, buses, trucks, pedestrians) drift along lanes and cross a dashed
 * counting line, "Line A". Each crossing snaps a Burnt Orange box around the road user and adds to the count.
 * The visitor's pointer counts as a pedestrian too; a click on empty space sends a vehicle down the nearest lane.
 *
 * Markup: the parent section is position:relative; its content sits above (position:relative; z-index:1).
 *   <section class="cta" style="position:relative">
 *     <div data-signal data-theme="dark"></div>
 *     ...content...
 *   </section>
 * Options (data attributes or mount opts): theme "dark"|"light", line (0..1, x of Line A), readout "off",
 *   density (0.5..1.5), interactive "off".
 * API: AfrigenticSignal.mount(el, opts) -> { play, pause, destroy, count }
 */
(function () {
  'use strict';
  if (window.AfrigenticSignal) return;

  var ACCENT = '#E8722A';
  var THEMES = {
    dark: {
      glyph: [245, 237, 232], ember: [226, 158, 114],
      dot: 'rgba(245,237,232,0.045)', lane: [245, 237, 232, 0.05], kerb: [245, 237, 232, 0.085],
      line: 'rgba(232,114,42,0.78)', tagInk: '#17120F',
      fg: 'rgba(245,237,232,0.92)', muted: 'rgba(245,237,232,0.56)', base: 0.6
    },
    light: {
      glyph: [23, 18, 15], ember: [150, 84, 42],
      dot: 'rgba(23,18,15,0.07)', lane: [23, 18, 15, 0.06], kerb: [23, 18, 15, 0.1],
      line: 'rgba(206,92,26,0.85)', tagInk: '#17120F',
      fg: 'rgba(23,18,15,0.9)', muted: 'rgba(23,18,15,0.58)', base: 0.62
    }
  };

  // len and h are in glyph units (1 unit = 1px at scale 1); v is px/s at scale 1.
  var TYPES = {
    person: { label: 'person', len: 6, h: 13, v: [13, 22] },
    boda: { label: 'boda boda', len: 15, h: 13, v: [60, 88] },
    car: { label: 'car', len: 22, h: 10, v: [44, 70] },
    matatu: { label: 'matatu', len: 30, h: 12, v: [48, 74] },
    bus: { label: 'bus', len: 42, h: 15, v: [32, 48] },
    truck: { label: 'truck', len: 40, h: 15, v: [27, 40] }
  };
  var ROAD_POOL = ['car', 'car', 'car', 'car', 'matatu', 'matatu', 'matatu', 'boda', 'boda', 'boda', 'bus', 'truck'];
  var CLICK_POOL = ['car', 'matatu', 'boda', 'bus', 'truck', 'matatu', 'car'];
  var TALLY_ORDER = ['car', 'matatu', 'boda', 'bus', 'truck', 'person', 'you'];
  var TALLY_LABEL = { car: 'car', matatu: 'matatu', boda: 'boda', bus: 'bus', truck: 'truck', person: 'person', you: 'you' };
  var NF = new Intl.NumberFormat('en-KE');
  var MONO_FALLBACK = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  var CSS =
    ':where([data-signal],.afs-root){position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}' +
    '.afs-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}' +
    '.afs-readout{position:absolute;top:0;left:0;display:flex;flex-direction:column;gap:4px;pointer-events:none;white-space:nowrap;' +
      'font-family:var(--signal-mono,var(--mono,' + MONO_FALLBACK + '))}' +
    '.afs-readout[hidden]{display:none}' +
    '.afs-row{display:flex;align-items:baseline;gap:10px}' +
    '.afs-k{font-size:11px;line-height:1;letter-spacing:.02em;color:var(--afs-muted)}' +
    '.afs-n{font-size:19px;line-height:1;font-variant-numeric:tabular-nums;color:var(--afs-fg)}' +
    '.afs-tally{display:flex;gap:12px;font-size:10.5px;line-height:1;color:var(--afs-muted);font-variant-numeric:tabular-nums}' +
    '.afs-tally b{font-weight:400;color:var(--afs-fg);margin-left:4px}' +
    '.afs-readout.is-narrow{align-items:flex-end;text-align:right}' +
    '.afs-readout.is-narrow .afs-n{font-size:16px}' +
    '.afs-readout.is-narrow .afs-tally{display:none}';

  function injectCSS() {
    if (document.getElementById('afs-style')) return;
    var st = document.createElement('style');
    st.id = 'afs-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  function mount(el, opts) {
    if (!el || el.__afSignal) return el && el.__afSignal;
    opts = opts || {};
    injectCSS();

    var ds = el.dataset || {};
    var themeName = opts.theme || ds.theme || 'dark';
    var th = THEMES[themeName] || THEMES.dark;
    var lineAt = opts.line != null ? +opts.line : (ds.line ? +ds.line : null);
    var showReadout = opts.readout != null ? !!opts.readout : ds.readout !== 'off';
    var density = clamp(opts.density != null ? +opts.density : (ds.density ? +ds.density : 1), 0.4, 1.6);
    var interactive = opts.interactive != null ? !!opts.interactive : ds.interactive !== 'off';
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var parent = el.parentElement;
    if (parent && getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    if (!el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', 'true');
    el.classList.add('afs-root');
    el.style.setProperty('--afs-fg', th.fg);
    el.style.setProperty('--afs-muted', th.muted);

    var cv = document.createElement('canvas');
    cv.className = 'afs-canvas';
    el.appendChild(cv);
    var ctx = cv.getContext('2d');

    var ro = document.createElement('div');
    ro.className = 'afs-readout';
    ro.innerHTML = '<span class="afs-row"><span class="afs-k">Line A crossings</span><span class="afs-n">0</span></span><span class="afs-tally"></span>';
    if (!showReadout || reduce) ro.hidden = true;
    el.appendChild(ro);
    var roN = ro.querySelector('.afs-n'), roT = ro.querySelector('.afs-tally');

    var W = 0, H = 0, dpr = 1, s = 1, narrow = false, lineX = 0, lineTop = 0, lineBot = 0;
    var lanes = [], objs = [], boxes = [], ripples = [];
    var bg = null, mono = MONO_FALLBACK;
    var hits = 0, tally = { car: 0, matatu: 0, boda: 0, bus: 0, truck: 0, person: 0, you: 0 };
    var running = false, raf = 0, last = 0, dash = 0, visible = true;
    var ptr = { in: false, x: 0, y: 0, side: 0, lastT: 0, mouse: false };
    var hover = null;

    function readMono() {
      var cs = getComputedStyle(el);
      var v = (cs.getPropertyValue('--signal-mono') || cs.getPropertyValue('--mono') || '').trim();
      mono = v ? v + ', ' + MONO_FALLBACK : MONO_FALLBACK;
    }

    function calm(x) {
      if (narrow) return 0.32;
      return 0.26 + 0.74 * smooth(W * 0.3, W * 0.64, x);
    }

    /* ---------- layout ---------- */
    function layout() {
      var r = el.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      narrow = W < 700;
      s = narrow ? 0.84 : clamp(W / 1440 * 1.05, 0.82, 1.14);
      lineX = W * (lineAt != null ? lineAt : (narrow ? 0.86 : 0.7));
      lineTop = Math.max(narrow ? 50 : 60, H * (narrow ? 0.1 : 0.125));
      lineBot = H * 0.96;
      readMono();

      // lanes: footpath, then a block of three road lanes, repeated. Mostly left to right.
      lanes = [];
      var gRoad = Math.max(30, 35 * s), gPath = Math.max(24, 27 * s);
      var y = lineTop + 26 * s, k = 0, roadN = 0, pathN = 0;
      var unit = ['path', 'road', 'road', 'road'];
      while (true) {
        var kind = unit[k % unit.length];
        var g = kind === 'path' ? gPath : gRoad;
        if (y + 4 > lineBot) break;
        var dir;
        if (kind === 'road') { dir = (roadN % 3 === 2) ? -1 : 1; roadN++; }
        else { dir = (pathN % 2) ? -1 : 1; pathN++; }
        lanes.push({ kind: kind, y: y, dir: dir, g: g, objs: [] });
        y += g; k++;
      }

      // populate
      objs = []; boxes = []; ripples = []; hover = null;
      lanes.forEach(function (L) {
        var x = rand(-90, 40);
        while (x < W + 40) {
          addObj(L, L.kind === 'path' ? 'person' : pick(ROAD_POOL), x);
          x += spacing(L);
        }
      });

      buildBg();
      placeReadout();
    }

    function spacing(L) {
      var base = L.kind === 'path' ? rand(120, 330) : rand(170, 440);
      return base * s / density * (narrow ? 1.45 : 1);
    }

    function addObj(L, t, x) {
      var T = TYPES[t];
      var vb = rand(T.v[0], T.v[1]) * s * (narrow ? 0.78 : 0.9);
      var tint = t === 'person' ? Math.random() < 0.15 : (t === 'matatu' ? Math.random() < 0.6 : Math.random() < 0.22);
      var o = { t: t, L: L, x: x, y: L.y, dir: L.dir, vb: vb, v: vb, tint: tint, ph: rand(0, 6.28), hl: 0 };
      L.objs.push(o); objs.push(o);
      return o;
    }

    function removeObj(o) {
      var i = objs.indexOf(o); if (i >= 0) objs.splice(i, 1);
      var j = o.L.objs.indexOf(o); if (j >= 0) o.L.objs.splice(j, 1);
    }

    // entry x for a new object so it never overlaps the last one into the lane
    function entryX(L, t, extra) {
      var half = TYPES[t].len / 2 * s;
      var x = L.dir > 0 ? -half - 12 - (extra || 0) : W + half + 12 + (extra || 0);
      var trail = null, best = Infinity;
      for (var i = 0; i < L.objs.length; i++) {
        var p = L.objs[i].x * L.dir;
        if (p < best) { best = p; trail = L.objs[i]; }
      }
      if (trail) {
        var need = (TYPES[trail.t].len / 2 + TYPES[t].len / 2) * s + 18 * s;
        if ((trail.x - x) * L.dir < need) x = trail.x - L.dir * need;
      }
      return x;
    }

    function buildBg() {
      bg = document.createElement('canvas');
      bg.width = cv.width; bg.height = cv.height;
      var g = bg.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      // dot grid
      g.fillStyle = th.dot;
      for (var gx = 13; gx < W; gx += 26) for (var gy = 13; gy < H; gy += 26) { g.beginPath(); g.arc(gx, gy, 0.85, 0, Math.PI * 2); g.fill(); }
      // lane guides, fading in toward the counting line so the text side stays quiet
      function grad(c) {
        var gr = g.createLinearGradient(0, 0, W, 0);
        var lo = narrow ? c[3] * 0.6 : c[3] * 0.15;
        gr.addColorStop(0, rgba(c, lo));
        gr.addColorStop(narrow ? 1 : 0.62, rgba(c, narrow ? lo : c[3]));
        gr.addColorStop(1, rgba(c, narrow ? lo : c[3]));
        return gr;
      }
      var kerb = grad(th.kerb), lane = grad(th.lane);
      g.lineWidth = 1;
      for (var i = 0; i < lanes.length; i++) {
        var L = lanes[i];
        if (L.kind !== 'road') continue;
        var prev = lanes[i - 1], next = lanes[i + 1];
        var topY = Math.round(L.y - L.g * 0.72) + 0.5, botY = Math.round(L.y + L.g * 0.28) + 0.5;
        if (!prev || prev.kind !== 'road') { g.strokeStyle = kerb; g.setLineDash([]); g.beginPath(); g.moveTo(0, topY); g.lineTo(W, topY); g.stroke(); }
        if (!next || next.kind !== 'road') { g.strokeStyle = kerb; g.setLineDash([]); g.beginPath(); g.moveTo(0, botY); g.lineTo(W, botY); g.stroke(); }
        else { g.strokeStyle = lane; g.setLineDash([10, 12]); g.beginPath(); g.moveTo(0, botY); g.lineTo(W, botY); g.stroke(); }
      }
      g.setLineDash([]);
    }

    function placeReadout() {
      ro.classList.toggle('is-narrow', narrow);
      if (narrow) { ro.style.left = 'auto'; ro.style.right = '14px'; ro.style.top = '12px'; }
      else { ro.style.right = 'auto'; ro.style.left = Math.round(lineX + 16) + 'px'; ro.style.top = Math.round(lineTop - 34) + 'px'; }
    }

    function renderTally() {
      var html = '';
      TALLY_ORDER.forEach(function (k) {
        if (k === 'you' && !tally.you) return;
        html += '<span>' + TALLY_LABEL[k] + '<b>' + NF.format(tally[k]) + '</b></span>';
      });
      roT.innerHTML = html;
    }

    function count(t) {
      hits++; tally[t] = (tally[t] || 0) + 1;
      if (!ro.hidden) { roN.textContent = NF.format(hits); renderTally(); }
    }

    /* ---------- glyphs (side view, facing +x, origin at the ground under the centre) ---------- */
    function wheel(c, x, r, solid) {
      c.beginPath(); c.arc(x, -r, r, 0, Math.PI * 2);
      if (solid) c.fill(); else c.stroke();
    }

    function glyph(c, o, a) {
      var col = o.tint ? th.ember : th.glyph;
      var stroke = rgba(col, a), fill = rgba(col, a * 0.26), solid = rgba(col, a * 0.95);
      c.save();
      c.translate(o.x, o.y);
      c.scale(o.dir * s, s);
      c.lineWidth = (o.t === 'person' ? 1.35 : 1.2) / s;
      c.lineJoin = 'round'; c.lineCap = 'round';
      c.strokeStyle = stroke; c.fillStyle = fill;
      switch (o.t) {
        case 'car':
          c.beginPath();
          c.moveTo(-11, -2.4); c.lineTo(-11, -5.8); c.quadraticCurveTo(-11, -6.8, -9.8, -6.9);
          c.lineTo(-6.4, -7.1); c.lineTo(-3.6, -10.2); c.lineTo(3.4, -10.2); c.lineTo(6.9, -7.1);
          c.lineTo(10, -6.6); c.quadraticCurveTo(11, -6.4, 11, -5.5); c.lineTo(11, -2.4); c.closePath();
          c.fill(); c.stroke();
          c.beginPath(); c.moveTo(0, -9.8); c.lineTo(0, -7.2); c.stroke();
          c.fillStyle = solid; wheel(c, -6.6, 2.2, true); wheel(c, 6.6, 2.2, true);
          break;
        case 'matatu':
          c.beginPath();
          c.moveTo(-15, -2.4); c.lineTo(-15, -11.6); c.lineTo(9.4, -11.6); c.lineTo(15, -6.8); c.lineTo(15, -2.4); c.closePath();
          c.fill(); c.stroke();
          c.beginPath();
          for (var k = 0; k < 4; k++) c.rect(-13 + k * 5.3, -10, 3.7, 3);
          c.moveTo(10.2, -10.3); c.lineTo(13.4, -7.4);
          c.stroke();
          c.fillStyle = solid; wheel(c, -9.4, 2.3, true); wheel(c, 9.4, 2.3, true);
          break;
        case 'bus':
          c.beginPath();
          if (c.roundRect) c.roundRect(-21, -14.8, 42, 12.4, 1.8); else c.rect(-21, -14.8, 42, 12.4);
          c.fill(); c.stroke();
          c.beginPath(); c.rect(-19, -12.9, 37.4, 4.2);
          for (var b = 1; b < 7; b++) { c.moveTo(-19 + b * 5.35, -12.9); c.lineTo(-19 + b * 5.35, -8.7); }
          c.stroke();
          c.fillStyle = solid; wheel(c, -13.4, 2.4, true); wheel(c, 13.4, 2.4, true);
          break;
        case 'truck':
          c.beginPath(); c.rect(-20, -14.8, 28.4, 11.8); c.fill(); c.stroke();
          c.beginPath();
          c.moveTo(9.6, -3); c.lineTo(9.6, -10.6); c.lineTo(15.8, -10.6); c.lineTo(20, -6.6); c.lineTo(20, -3); c.closePath();
          c.fill(); c.stroke();
          c.beginPath(); c.moveTo(11.2, -9.6); c.lineTo(15.2, -9.6); c.lineTo(17.8, -7); c.lineTo(11.2, -7); c.closePath(); c.stroke();
          c.beginPath(); c.moveTo(-20, -3); c.lineTo(20, -3); c.stroke();
          c.fillStyle = solid; wheel(c, -14.6, 2.3, true); wheel(c, -9.2, 2.3, true); wheel(c, 15, 2.3, true);
          break;
        case 'boda':
          wheel(c, -5, 2.7, false); wheel(c, 5, 2.7, false);
          c.beginPath();
          c.moveTo(-5, -2.7); c.lineTo(-1.6, -6.3); c.lineTo(2.8, -6.3); c.lineTo(5, -2.7);
          c.moveTo(2.8, -6.3); c.lineTo(3.9, -8.6);
          c.moveTo(-1.3, -6.6); c.lineTo(0.1, -10.4);
          c.moveTo(0, -9.4); c.lineTo(3.7, -8.6);
          c.moveTo(-1.3, -6.6); c.lineTo(1.4, -4.4);
          c.stroke();
          c.fillStyle = solid; c.beginPath(); c.arc(0.6, -12.1, 1.75, 0, Math.PI * 2); c.fill();
          break;
        case 'person':
          var sw = Math.sin(o.ph) * 2.3;
          c.beginPath();
          c.moveTo(0, -9.9); c.lineTo(0, -5.2);
          c.moveTo(0, -5.2); c.lineTo(sw, 0);
          c.moveTo(0, -5.2); c.lineTo(-sw, 0);
          c.moveTo(0, -8.7); c.lineTo(-sw * 0.7, -5.8);
          c.moveTo(0, -8.7); c.lineTo(sw * 0.7, -5.8);
          c.stroke();
          c.fillStyle = solid; c.beginPath(); c.arc(0, -11.7, 1.65, 0, Math.PI * 2); c.fill();
          break;
      }
      c.restore();
    }

    function bounds(o) {
      var T = TYPES[o.t];
      return { cx: o.x, cy: o.y - T.h / 2 * s, w: T.len * s, h: T.h * s };
    }

    /* ---------- detection box ---------- */
    function tag(x, y, w, h, label, al) {
      ctx.font = '600 10px ' + mono;
      var tw = Math.ceil(ctx.measureText(label).width) + 8, th2 = 14;
      var lx = x, ly = y - th2;
      if (ly < lineTop + 6) ly = y + h + 1;
      if (lx + tw > W - 2) lx = x + w - tw;
      if (lx < 2) lx = 2;
      ctx.fillStyle = ACCENT; ctx.globalAlpha = al;
      ctx.fillRect(lx, ly, tw, th2);
      ctx.fillStyle = th.tagInk;
      ctx.fillText(label, lx + 4, ly + 10.2);
    }

    function box(cx, cy, w, h, label, t, still) {
      var al = still ? 1 : (t < 0.75 ? 1 : Math.max(0, 1 - (t - 0.75) / 0.45));
      if (al <= 0) return;
      var snap = still ? 1 : easeOut(t / 0.16);
      var k = 1 + 0.38 * (1 - snap), pad = 5;
      var bw = (w + pad * 2) * k, bh = (h + pad * 2) * k;
      var x = Math.round(cx - bw / 2) + 0.5, y = Math.round(cy - bh / 2) + 0.5;
      ctx.save();
      ctx.globalAlpha = al;
      ctx.strokeStyle = ACCENT; ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, Math.round(bw), Math.round(bh));
      tag(x - 0.75, y - 0.75, Math.round(bw) + 1.5, Math.round(bh) + 1.5, label, al);
      ctx.restore();
    }

    /* ---------- frame ---------- */
    function draw(still) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (bg) ctx.drawImage(bg, 0, 0, W, H);

      // Line A
      ctx.save();
      ctx.strokeStyle = th.line; ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 7]); ctx.lineDashOffset = -dash;
      ctx.beginPath(); ctx.moveTo(Math.round(lineX) + 0.5, lineTop); ctx.lineTo(Math.round(lineX) + 0.5, lineBot); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ACCENT;
      var mx = Math.round(lineX) - 6.5, my = lineTop - 16;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(mx, my, 14, 14, 2); ctx.fill(); } else ctx.fillRect(mx, my, 14, 14);
      ctx.fillStyle = th.tagInk; ctx.font = '700 9.5px ' + mono; ctx.textAlign = 'center';
      ctx.fillText('A', mx + 7, my + 10.5); ctx.textAlign = 'start';
      ctx.restore();

      // road users
      for (var i = 0; i < objs.length; i++) {
        var o = objs[i];
        var past = (o.x - lineX) * o.dir > 0;
        var a = th.base * calm(o.x) * (past ? 1 : 0.86);
        if (o.hl > 0) a = Math.min(1, a + 0.45 * Math.min(1, o.hl));
        if (o === hover) a = Math.min(1, a + 0.35);
        glyph(ctx, o, a);
      }

      // hover hint
      if (hover) {
        var hb = bounds(hover);
        ctx.save();
        ctx.strokeStyle = ACCENT; ctx.globalAlpha = 0.45; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.strokeRect(Math.round(hb.cx - hb.w / 2 - 4) + 0.5, Math.round(hb.cy - hb.h / 2 - 4) + 0.5, Math.round(hb.w + 8), Math.round(hb.h + 8));
        ctx.restore();
      }

      // detection boxes
      for (var j = 0; j < boxes.length; j++) {
        var B = boxes[j];
        if (B.you) box(B.x, B.y, 12, 24, 'you', B.t, still);
        else { var bb = bounds(B.o); box(bb.cx, bb.cy, bb.w, bb.h, TYPES[B.o.t].label, B.t, still); }
      }

      // click ripples
      for (var r = 0; r < ripples.length; r++) {
        var R = ripples[r], p = R.t / 0.6;
        ctx.save();
        ctx.globalAlpha = 0.55 * (1 - p); ctx.strokeStyle = ACCENT; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(R.x, R.y, 4 + 22 * easeOut(p), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    function step(now) {
      if (!running) return;
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      dash = (dash + dt * 7) % 13;

      for (var li = 0; li < lanes.length; li++) {
        var L = lanes[li], arr = L.objs;
        arr.sort(function (a, b) { return (b.x - a.x) * L.dir; });
        for (var i = 0; i < arr.length; i++) {
          var o = arr[i], target = o.vb;
          if (L.kind === 'road' && i > 0) {
            var lead = arr[i - 1];
            var gap = (lead.x - o.x) * L.dir - (TYPES[lead.t].len + TYPES[o.t].len) / 2 * s;
            var safe = 16 * s;
            if (gap < safe + 46 * s) target = Math.min(target, lead.v * (gap < safe ? 0.55 : 1));
          }
          o.v += (target - o.v) * Math.min(1, dt * 2.4);
          var px = o.x;
          o.x += o.v * L.dir * dt;
          if (o.t === 'person') o.ph += o.v * dt * 0.42;
          if (o.hl > 0) o.hl -= dt;
          if ((px - lineX) * (o.x - lineX) < 0) { count(o.t); boxes.push({ o: o, t: 0 }); }
        }
      }
      // recycle road users that have left the field
      for (var q = objs.length - 1; q >= 0; q--) {
        var u = objs[q], half = TYPES[u.t].len / 2 * s;
        if ((u.dir > 0 && u.x - half > W + 24) || (u.dir < 0 && u.x + half < -24)) {
          var Lu = u.L;
          removeObj(u);
          var t = Lu.kind === 'path' ? 'person' : pick(ROAD_POOL);
          addObj(Lu, t, entryX(Lu, t, rand(0, spacing(Lu) * 0.6)));
        }
      }
      for (var j = boxes.length - 1; j >= 0; j--) {
        var B = boxes[j];
        B.t += dt;
        if (B.you && ptr.in) { B.x = ptr.x; B.y = ptr.y; }
        if (B.t > 1.25) boxes.splice(j, 1);
      }
      for (var r = ripples.length - 1; r >= 0; r--) { ripples[r].t += dt; if (ripples[r].t > 0.6) ripples.splice(r, 1); }

      // hover target
      hover = null;
      if (ptr.in && ptr.mouse) {
        var best = 30 * 30;
        for (var h = 0; h < objs.length; h++) {
          var bb = bounds(objs[h]), dx = bb.cx - ptr.x, dy = bb.cy - ptr.y, d = dx * dx + dy * dy;
          if (d < best) { best = d; hover = objs[h]; }
        }
      }

      draw(false);
      raf = requestAnimationFrame(step);
    }

    function play() {
      if (running || reduce || !visible || document.hidden) return;
      running = true; last = 0;
      raf = requestAnimationFrame(step);
    }
    function pause() { running = false; cancelAnimationFrame(raf); }

    /* ---------- reduced motion: one still frame ---------- */
    function stillFrame() {
      layout();
      var roadLanes = lanes.filter(function (L) { return L.kind === 'road'; });
      var picks = [roadLanes[0], roadLanes[Math.floor(roadLanes.length / 2)], roadLanes[roadLanes.length - 1]];
      picks.forEach(function (L, n) {
        if (!L) return;
        var x = lineX + (n % 2 ? -6 : 8) * s;
        L.objs.slice().forEach(function (o) { if (Math.abs(o.x - x) < 90 * s) removeObj(o); });
        var o = addObj(L, ['matatu', 'car', 'boda'][n], x);
        boxes.push({ o: o, t: 0 });
      });
      draw(true);
    }

    /* ---------- pointer ---------- */
    function local(e) {
      var r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
    }
    function onMove(e) {
      var p = local(e);
      ptr.mouse = e.pointerType === 'mouse' || e.pointerType === 'pen';
      var inside = p.x >= 0 && p.y >= 0 && p.x <= p.w && p.y <= p.h;
      if (!inside) { ptr.in = false; ptr.side = 0; return; }
      ptr.in = true; ptr.x = p.x; ptr.y = p.y;
      var side = p.x < lineX - 7 ? -1 : (p.x > lineX + 7 ? 1 : ptr.side);
      if (ptr.side && side && side !== ptr.side && p.y > lineTop - 10 && p.y < lineBot + 10) {
        var now = performance.now();
        if (now - ptr.lastT > 550) {
          ptr.lastT = now;
          count('you');
          boxes.push({ you: true, x: p.x, y: p.y, t: 0 });
        }
      }
      ptr.side = side;
    }
    function onLeave() { ptr.in = false; ptr.side = 0; hover = null; }
    function onClick(e) {
      if (e.defaultPrevented || e.button > 0) return;
      var t = e.target;
      if (t && t.closest && t.closest('a,button,input,select,textarea,label,summary,[role="button"],[contenteditable]')) return;
      var sel = window.getSelection && window.getSelection();
      if (sel && String(sel).length) return;
      var p = local(e);
      var best = null, bd = Infinity;
      for (var i = 0; i < lanes.length; i++) {
        if (lanes[i].kind !== 'road') continue;
        var d = Math.abs(lanes[i].y - 6 * s - p.y);
        if (d < bd) { bd = d; best = lanes[i]; }
      }
      if (!best || best.objs.length > 12 || objs.length > 120) return;
      var type = pick(CLICK_POOL);
      var o = addObj(best, type, entryX(best, type, 0));
      o.hl = 3.2;
      ripples.push({ x: p.x, y: p.y, t: 0 });
      ripples.push({ x: best.dir > 0 ? 10 : W - 10, y: best.y - 6 * s, t: -0.12 });
    }

    /* ---------- lifecycle ---------- */
    var rObs = null, iObs = null, rt = 0;
    function onResize() {
      clearTimeout(rt);
      rt = setTimeout(function () {
        var r = el.getBoundingClientRect();
        if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
        if (reduce) stillFrame(); else { layout(); draw(false); }
      }, 140);
    }
    function onVis() { if (document.hidden) pause(); else play(); }

    if (reduce) {
      stillFrame();
    } else {
      layout();
      renderTally();
      draw(false);
      if (interactive && parent) {
        parent.addEventListener('pointermove', onMove, { passive: true });
        parent.addEventListener('pointerleave', onLeave, { passive: true });
        parent.addEventListener('click', onClick);
      }
      if ('IntersectionObserver' in window) {
        iObs = new IntersectionObserver(function (en) {
          visible = en[0].isIntersecting;
          if (visible) play(); else pause();
        }, { threshold: 0.01 });
        iObs.observe(parent || el);
      } else play();
      document.addEventListener('visibilitychange', onVis);
    }
    if ('ResizeObserver' in window) { rObs = new ResizeObserver(onResize); rObs.observe(el); }
    else window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { readMono(); if (!running) draw(reduce); });

    var api = {
      play: play,
      pause: pause,
      count: function () { return hits; },
      destroy: function () {
        pause();
        if (iObs) iObs.disconnect();
        if (rObs) rObs.disconnect(); else window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVis);
        if (parent) {
          parent.removeEventListener('pointermove', onMove);
          parent.removeEventListener('pointerleave', onLeave);
          parent.removeEventListener('click', onClick);
        }
        cv.remove(); ro.remove();
        el.classList.remove('afs-root');
        delete el.__afSignal;
      }
    };
    el.__afSignal = api;
    return api;
  }

  function mountAll(sel) {
    Array.prototype.forEach.call(document.querySelectorAll(sel || '[data-signal]'), function (el) { mount(el); });
  }

  window.AfrigenticSignal = { mount: mount, mountAll: mountAll, themes: THEMES };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountAll(); });
  else mountAll();
})();
