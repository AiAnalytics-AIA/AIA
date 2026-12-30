/* The landscape: a sociomap drawn as a laminated paper model standing in water.
 *
 * What it encodes (and nothing else):
 *   an island      one column of the table (a site, or a person)
 *   its height     how well it serves the question; one plate = one step
 *   the water      the alternative it is measured against
 *   distance       how alike two islands come out; direction means nothing
 * Between islands there is nothing to read, so there is water.
 *
 * Drawn on a 2D canvas. Seen from above without perspective, whatever is higher is always nearer,
 * so painting the plates from the lowest to the highest is exact and needs no 3D library.
 */
(function () {
  'use strict';
  const W = 168, H = 112;                         // grid the surface is sampled on
  const X0 = -1.62, X1 = 1.62, Y0 = -1.08, Y1 = 1.08;
  const DX = (X1 - X0) / (W - 1), DY = (Y1 - Y0) / (H - 1);
  const BED = -46;                                // the sea bed, below the approved water level
  const field = new Float32Array(W * H);
  const EX = new Float32Array(W * H * 2), EY = new Float32Array(W * H * 2), NEXT = new Int32Array(W * H * 2).fill(-1);
  // which edge a contour enters and leaves a cell by, for the 16 corner cases (inside always on the same hand)
  const CASES = [[], [3, 0], [0, 1], [3, 1], [1, 2], [3, 0, 1, 2], [0, 2], [3, 2], [2, 3], [2, 0], [0, 1, 2, 3], [2, 1], [1, 3], [1, 0], [0, 3], []];

  function solve(A, b, n) {                       // small dense linear system, Gaussian elimination
    for (let i = 0; i < n; i++) {
      let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
      for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
    }
    for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]; b[i] /= A[i][i]; }
    return b;
  }
  // the shape of one island: a broad top, steep sides, a long shallow foot
  const hill = (d2, s2) => { const r = d2 / s2, q = 1 / (1 + r * Math.sqrt(r)); return q * Math.sqrt(q); };

  function surface(pts, size, bed = BED) {        // pts: [{x, y, v}]
    const n = pts.length, s2 = size * size;
    const c = solve(pts.map(a => pts.map(b => hill((a.x - b.x) ** 2 + (a.y - b.y) ** 2, s2))), pts.map(p => Math.max(p.v, bed + 1) - bed), n);
    for (let j = 0, k = 0; j < H; j++) {
      const y = Y0 + j * DY;
      for (let i = 0; i < W; i++, k++) {
        if (!i || !j || i === W - 1 || j === H - 1) { field[k] = bed; continue; }
        const x = X0 + i * DX; let h = bed;
        for (let q = 0; q < n; q++) { const a = x - pts[q].x, b = y - pts[q].y; h += c[q] * hill(a * a + b * b, s2); }
        field[k] = h;
      }
    }
  }
  function contour(level) {                       // closed loops of the region above a level, as flat [x, y, x, y, ...]
    const starts = [], V = W * H;
    for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
      const k = j * W + i, a = field[k], b = field[k + 1], c = field[k + W + 1], d = field[k + W];
      const code = (a >= level ? 1 : 0) | (b >= level ? 2 : 0) | (c >= level ? 4 : 0) | (d >= level ? 8 : 0);
      if (code === 0 || code === 15) continue;
      const seg = CASES[code];
      for (let s = 0; s < seg.length; s++) {
        const e = seg[s]; let id, t;
        if (e === 0) { id = k; t = (level - a) / (b - a); EX[id] = X0 + (i + t) * DX; EY[id] = Y0 + j * DY; }
        else if (e === 1) { id = V + k + 1; t = (level - b) / (c - b); EX[id] = X0 + (i + 1) * DX; EY[id] = Y0 + (j + t) * DY; }
        else if (e === 2) { id = k + W; t = (level - d) / (c - d); EX[id] = X0 + (i + t) * DX; EY[id] = Y0 + (j + 1) * DY; }
        else { id = V + k; t = (level - a) / (d - a); EX[id] = X0 + i * DX; EY[id] = Y0 + (j + t) * DY; }
        if (s % 2 === 0) { starts.push(id); seg.from = id; } else NEXT[seg.from] = id;
      }
    }
    const loops = [];
    for (const s of starts) {
      if (NEXT[s] < 0) continue;
      const loop = []; let e = s;
      while (NEXT[e] >= 0) { loop.push(EX[e], EY[e]); const n = NEXT[e]; NEXT[e] = -1; e = n; }
      if (loop.length > 6) loops.push(loop);
    }
    return loops;
  }

  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  class Chart {
    constructor(canvas, look) {
      this.cv = canvas; this.g = canvas.getContext('2d'); this.look = look;
      this.pts = [];            // [{x, y, v}]: place on the map, height above the water
      this.tilt = 1;            // 1 seen from the side, 0 from straight above
      this.turn = 0;            // free: direction on the map means nothing
      this.reveal = 1e3;        // how many plates have been laid down
      this.explode = 0;         // pixels of air between plates
      this.step = 20;           // height of one plate
      this.size = 0.17;         // radius of an island on its own
      this.sea = 0;             // how far the water stands above the approved level
      this.ghost = null;        // coastline of the approved version
      this.under = this.over = null;   // what the open question adds: drawn on the water, and over everything
      this.rings = null;        // [{x, y, r}]: where an island lands when the people who look are drawn again
      this.S = 300; this.cx = this.cy = 0; this.pad = { l: 0, r: 0, t: 0, b: 0 };
      this.resize();
    }
    resize() {
      const r = this.cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      this.w = Math.max(1, r.width); this.h = Math.max(1, r.height); this.dpr = d; this.cv.width = Math.round(this.w * d); this.cv.height = Math.round(this.h * d); this.angle();
    }
    angle() { const th = Math.PI / 2 - this.tilt * 0.76; this.st = Math.sin(th); this.ct = Math.cos(th); }
    rot(x, y) { const a = this.turn, c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; }
    /* scale and centre so that these islands, their peaks and their labels fill the free part of the stage */
    frame(pts = this.pts, head = 34, foot = this.size * 1.75) {
      this.angle(); const p = this.pad, w = this.w - p.l - p.r, h = this.h - p.t - p.b; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const q of pts) { const [X, Y] = this.rot(q.x, q.y); x0 = Math.min(x0, X - foot); x1 = Math.max(x1, X + foot); y0 = Math.min(y0, Y * this.st - Math.max(foot * this.st, Math.max(0, q.v) * 0.00335 * this.ct)); y1 = Math.max(y1, (Y + foot) * this.st); }
      this.S = Math.max(40, Math.min(w / (x1 - x0), (h - head) / (y1 - y0))); this.cx = p.l + w / 2 - (x0 + x1) / 2 * this.S; this.cy = p.t + head + (h - head) / 2 - (y0 + y1) / 2 * this.S;
    }
    /* A try-out or a single future can grow out of that frame: the water falls and the feet of the islands go down with it.
     * Then the view steps back, just enough and never more than `least`. Returns how far it had to go. */
    widen(pts, sea, head, foot, most = 1, least = .72) {
      this.angle(); const p = this.pad, k = 0.00335 * this.ct, top = p.t + head, low = this.h - p.b, mid = p.l + (this.w - p.l - p.r) / 2, half = (top + low) / 2; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const q of pts) { const [X, Y] = this.rot(q.x, q.y); x0 = Math.min(x0, X - foot); x1 = Math.max(x1, X + foot); y0 = Math.min(y0, Y * this.st - k * (q.v + sea)); y1 = Math.max(y1, (Y + foot) * this.st - k * sea); }
      const z = Math.max(least, Math.min(most, (low - top) / this.S / (y1 - y0), (this.w - p.l - p.r) / this.S / (x1 - x0))), S = this.S *= z, hold = (c, a, b) => Math.min(b, Math.max(a, c));
      this.cx = hold(mid - (mid - this.cx) * z, p.l - S * x0, this.w - p.r - S * x1); this.cy = hold(half - (half - this.cy) * z, top - S * y0, low - S * y1); return z;
    }
    /* Direction means nothing, so the map may stand at any turn. This finds the one that fills the frame with land and
     * leaves every summit and every name in the clear. The turn it has now (`keep`) gives way only to a plain gain. */
    face(pts, names = [], { head = 34, foot = this.size * 1.75, keep = null, spare = 2.2 } = {}) {
      const turns = Array.from({ length: 36 }, (_, i) => i * Math.PI / 18); if (keep != null) turns.push(keep);
      const tries = turns.map(a => { this.turn = a; this.frame(pts, head, foot); return { a, S: this.S, cost: this.crowd(pts, names) }; }), most = Math.max(...tries.map(q => q.S));
      for (const q of tries) q.cost += (most / q.S - 1) * 9; const now = tries[tries.length - 1], best = tries.reduce((x, q) => q.cost < x.cost ? q : x), to = keep != null && now.cost < best.cost + spare ? now : best;
      this.turn = to.a; this.frame(pts, head, foot); this.tried = tries; return to.a;
    }
    /* how much the islands and names of this view stand in each other's way */
    crowd(pts, names) {
      const R = this.size * this.S * 1.2, P = pts.map((p, i) => { const [x, y] = this.place(p.x, p.y, p.v); return { x, y, b: this.place(p.x, p.y, 0)[1], w: names[i] || 0, h: 26 }; }); let s = names.length ? Chart.tags(P, this.pad.l, this.w - this.pad.r, 0) : 0;
      for (const p of P) for (const q of P) if (q.b > p.b + .5) { const side = Math.abs(p.x - q.x) / R; if (side < 1) { const hid = Math.max(0, p.b - q.y) / Math.max(12, p.b - p.y); s += 2.4 * (1 - side) * Math.min(1.6, hid) ** 2; } }
      return s;
    }
    /* Names: each looks for a free side of its own summit. P holds the summits on screen with the size of each name;
     * `at` is where the name stands now, `only` limits it to given places (a banner hangs on its pole), `busy` are boxes to keep out of.
     * Returns what is left in the way. */
    static tags(P, x0, x1, y0, busy = []) {
      const order = [...P].sort((a, b) => b.b - a.b); for (const p of P) p.sides = p.only || [[0, -9, 0], [p.w / 2 - 9, -9, .3], [9 - p.w / 2, -9, .3], [p.w / 2 + 10, p.h / 2, .45], [-p.w / 2 - 10, p.h / 2, .45], [0, -34, .8], [p.w / 2 - 9, -34, .9], [9 - p.w / 2, -34, .9], [0, p.h + 11, .9], [p.w / 2 + 6, p.h + 7, 1], [-p.w / 2 - 6, p.h + 7, 1]];
      const pole = (f, fy, r, rx, ry) => f.only && Math.abs(f.x - rx) < r.w / 2 + 5 && ry - r.h < f.y - 4 && ry > fy - f.h;   // a name across a banner's pole: avoided, and if there is no other room, the name goes in front
      const price = (p, [dx, dy, c]) => {
        const x = p.x + dx, y = p.y + dy; const out = Math.max(x0 - x + p.w / 2, x + p.w / 2 - x1); let s = c; if (out > 0) s += p.only ? 9 + out / 3 : 3 + out / 5; if (y - p.h < y0) s += p.only ? 6 + (y0 - y + p.h) / 3 : 3.5 + (y0 - y + p.h) / 5;
        for (const [a, b, c, d] of busy) { const ox = Math.min(c, x + p.w / 2) - Math.max(a, x - p.w / 2), oy = Math.min(d, y) - Math.max(b, y - p.h); if (ox > 0 && oy > 0) s += 2 + ox * oy / 160; }
        if (p.at && (Math.abs(p.at[0] - dx) > 3 || Math.abs(p.at[1] - dy) > 3)) s += .5;
        for (const q of P) { if (q === p) continue; if (Math.abs(q.x - x) < p.w / 2 + 5 && q.y > y - p.h - 3 && q.y < y + 4) s += 1.7; if (q.to) { if (pole(p, y, q, q.x + q.to[0], q.y + q.to[1]) || pole(q, q.y + q.to[1], p, x, y)) s += 1.1; const ox = (p.w + q.w) / 2 + 3 - Math.abs(q.x + q.to[0] - x), oy = (p.h + q.h) / 2 + 2 - Math.abs(q.y + q.to[1] - q.h / 2 - y + p.h / 2); if (ox > 0 && oy > 0) s += 1.5 + ox * oy / 160; } }
        return s;
      };
      /* Each name in turn takes the side that disturbs least, until nobody wants to move. */
      let least = 1e9, won = null; const settle = (turn, held, side) => {
        let left = 0, moved = true; P.forEach((p, i) => { p.to = held ? won[i] : null; }); if (held) held.to = side;
        for (let n = 0; n < 6 && moved; n++) { left = 0; moved = false; for (const p of turn) { if (p === held && n < 2) { left += price(p, side); moved = true; continue; } let best = null; for (const q of p.sides) { const c = price(p, q); if (!best || c < best[0]) best = [c, q]; } if (p.to !== best[1]) { p.to = best[1]; moved = true; } left += best[0]; } }
        if (left < least - .01) { least = left; won = P.map(p => p.to); }
      };
      settle(order); settle([...order].reverse());   // from the front and from the back; the calmer result stays
      for (let n = 0; n < 3 && least > 4; n++) {       // crowded: the two names worst off try every other side while the rest makes room
        const was = least; P.forEach((p, i) => { p.to = won[i]; }); const worst = P.map(p => [price(p, p.to), p]).sort((a, b) => b[0] - a[0]).slice(0, 2);
        for (const [, p] of worst) for (const q of p.sides) if (q !== won[P.indexOf(p)]) settle(order, p, q); if (least > was - .01) break;
      }
      P.forEach((p, i) => { p.to = won[i]; }); for (const p of P) p.front = !p.only && P.some(q => q !== p && pole(q, q.y + q.to[1], p, p.x + p.to[0], p.y + p.to[1])); return least;
    }
    /* map units and a height above the water to pixels */
    place(x, y, z = 0) { const [X, Y] = this.rot(x, y); return [this.cx + X * this.S, this.cy + Y * this.S * this.st - this.rise(z) - this.rise(this.sea)]; }
    rise(z) { return z * this.S * 0.00335 * this.ct; }
    paths(loops) {
      return loops.map(l => {
        const p = new Path2D(), n = l.length / 2, q = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (let i = 0; i < n; i++) { const [a, b] = this.place(l[2 * i], l[2 * i + 1]); q.push(a, b); if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b; }
        p.moveTo((q[2 * n - 2] + q[0]) / 2, (q[2 * n - 1] + q[1]) / 2);
        for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quadraticCurveTo(q[2 * i], q[2 * i + 1], (q[2 * i] + q[2 * j]) / 2, (q[2 * i + 1] + q[2 * j + 1]) / 2); }
        p.closePath(); return { p, x0, x1, y0, y1 };
      });
    }
    draw() {
      const g = this.g, L = this.look, d = this.dpr, st = this.step;
      this.angle(); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, this.w, this.h);
      if (!this.pts.length) return;
      const bed = Math.min(BED, BED - this.sea, Math.min(...this.pts.map(p => p.v)) - 40); surface(this.pts, this.size, bed);
      const at = (dx, dy) => g.setTransform(d, 0, 0, d, dx * d, dy * d);
      // water: a shoal, then lines that follow the coast and thin out with depth
      if (L.shoal) {
        // land the water has taken is still there: it shows through, brighter the closer it lies to the surface
        if (bed < BED) for (let z = Math.ceil((bed + 8) / st) * st; z < -4; z += st) { const o = this.paths(contour(z)); at(0, -this.rise(z)); g.fillStyle = css(L.shoal, .16); g.lineWidth = 1; g.strokeStyle = css(L.line, .26); for (const q of o) { g.fill(q.p); g.stroke(q.p); } }
        at(0, 0);
        for (const [lv, a] of [[-34, .10], [-22, .13], [-10, .20]]) { g.fillStyle = css(L.shoal, a); for (const o of this.paths(contour(lv))) g.fill(o.p); }
        g.lineWidth = 1; for (const [lv, a] of [[-40, .14], [-34, .22], [-28, .30], [-22, .40], [-16, .52], [-10, .66], [-4.5, .85]]) { g.strokeStyle = css(L.line, a * L.lineA); for (const o of this.paths(contour(lv))) g.stroke(o.p); }
      }
      if (this.rings) { g.setLineDash([3, 4]); g.lineWidth = 1.2; g.strokeStyle = css(L.ghost, .85); for (const r of this.rings) { const [x, y] = this.place(r.x, r.y); g.beginPath(); g.ellipse(x, y, Math.max(3, r.r * this.S), Math.max(2, r.r * this.S * this.st), 0, 0, 7); g.stroke(); } g.setLineDash([]); }
      // where the coast of the approved version ran: visible only where the water has taken land
      if (this.ghost) { g.setLineDash([5, 5]); g.lineWidth = 1.4; g.strokeStyle = css(L.ghost, .9); at(0, this.rise(this.sea)); for (const o of this.paths(this.ghost)) g.stroke(o.p); g.setLineDash([]); at(0, 0); }
      if (this.under) { at(0, 0); this.under(g); }
      // land
      const top = Math.max(...this.pts.map(p => p.v)), n = Math.floor(top / st), plates = [];
      for (let k = 0; k <= n && k <= 40; k++) plates.push(this.paths(contour(k * st + .01)));
      const drop = this.reveal, zOf = k => { const t = Math.max(0, Math.min(1, drop - k)); return this.rise(k * st) + k * this.explode + (1 - t) * (1 - t) * 60; }, seen = k => drop > k;
      const thick = this.explode ? this.thick || 12 : this.rise(st), sh = this.S * 0.017;
      const shadow = (k, clip) => {                // everything above plate k throws its shadow on it, light from the north-west
        const lift = clip ? zOf(k) : 0;
        g.save(); if (clip) { at(0, -lift); const c = new Path2D(); for (const o of plates[k]) c.addPath(o.p); g.clip(c); }
        for (const [f, a] of [[1, .5], [.62, .5]]) { const u = new Path2D(); for (let m = Math.max(k + 1, clip ? 1 : 0); m < plates.length; m++) if (seen(m)) { const q = (m - k) * sh * f, off = new DOMMatrix([1, 0, 0, 1, q * 1.15, q * .62 * this.st]); for (const o of plates[m]) u.addPath(o.p, off); }
          at(0, -lift); g.fillStyle = css(L.shade, L.shadeA * a); g.fill(u); }
        g.restore();
      };
      const under = k => { for (const o of plates[k]) { at(0, -zOf(k)); const gr = g.createLinearGradient(0, o.y0, 0, o.y1); gr.addColorStop(0, css(L.shade, .34)); gr.addColorStop(.62, css(L.shade, .1)); gr.addColorStop(.92, css(L.shade, 0)); g.fillStyle = gr; g.fill(o.p); } };   // taken apart, a plate is dim at the back, where the next one hangs over it
      if (plates.length > 1 && !this.explode) shadow(0, false);
      for (let k = 0; k < plates.length; k++) {
        if (!seen(k)) break;
        const z = zOf(k), c = this.tint(k), t = k || this.explode ? thick : Math.min(3, thick * .3), dark = mix(c, L.wall, .34), lite = mix(c, L.wall, .12);
        g.globalAlpha = Math.min(1, (drop - k) * 3);
        for (const o of plates[k]) {
          if (t > .4) { const gr = g.createLinearGradient(o.x0, 0, o.x1, 0); gr.addColorStop(0, css(lite)); gr.addColorStop(.55, css(mix(lite, dark, .55))); gr.addColorStop(1, css(dark)); g.fillStyle = gr;
            for (let q = 0; q < t; q += 1.4) { at(0, -z + t - q); g.fill(o.p); } }
          at(0, -z); g.fillStyle = css(c); g.fill(o.p); g.strokeStyle = css(L.edge, L.edgeA); g.lineWidth = .8; g.stroke(o.p);
        }
        if (k + 1 < plates.length && seen(k + 1)) { if (this.explode) under(k); else shadow(k, true); }
        g.globalAlpha = 1;
      }
      g.setTransform(d, 0, 0, d, 0, 0);
      if (this.over) this.over(g);
    }
    /* a pin in the summit and a thread to its name, readable on paper and on water alike */
    pin(x, y, to) { const g = this.g; for (const [w, r, c] of [[3.6, 3.5, css(this.look.shade, .72)], [1.4, 1.9, '#fff']]) { if (to) { g.beginPath(); g.moveTo(x, y); g.lineTo(to[0], to[1]); g.lineWidth = w; g.strokeStyle = c; g.stroke(); } g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); } }
    /* the island under a point of the screen; where two overlap, the one nearer to the eye */
    hit(list, x, y) { const f = this.size * this.S; let best = null, by = -1; for (const i of list) { const [bx, b] = this.place(i.x, i.y, 0), [, ty] = this.place(i.x, i.y, Math.max(0, i.v)); if (Math.abs(x - bx) < f && y > ty - 12 && y < b + f * this.st && b > by) { best = i; by = b; } } return best; }
    shore(pts, level = 0) { surface(pts, this.size); return contour(level + 0.01); }
    tint(k) { const R = this.look.land; return R[Math.min(R.length - 1, k)]; }
  }
  /* a damped spring for whatever moves on a map: quick, heavy, with a slight overshoot. The speed is kept beside the value (x, dx);
   * it says whether there is still way to go. With no `force` it jumps. */
  Chart.spring = (o, k, to, eps, force, dt) => { const d = 'd' + k; if (!force) { o[k] = to; o[d] = 0; return false; } const v = o[d] || 0; o[d] = v + ((to - o[k]) * force * force - 1.56 * force * v) * dt; o[k] += o[d] * dt; if (Math.abs(to - o[k]) > eps || Math.abs(o[d]) > eps * 8) return true; o[k] = to; o[d] = 0; return false; };
  window.Chart = Chart; window.Chart.hex = hex;
})();
