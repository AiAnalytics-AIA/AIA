/* The calculation, as the page sees it: a thin layer over the kernel (kernel.c compiled to WebAssembly).
 *
 * The kernel owns every number. This file only decides what has to be recomputed, asks for it,
 * and reads the results back. It runs in a worker; nothing here touches the page.
 */
(function (root) {
  'use strict';
  const SITES = 8, FUTURES = 20000, SEED = 20270201;
  const IDS = ('P0 REN REN2 SPOT GROW VRAW VEN DEN VEUA EUA0 GEUA FREE VFX PERMIT EARLY RAMP MAINT MIX WGROW HAZUP PREOP HIRE CCZ CDE CPL '
    + 'OFCZ ODCZ OFPL ODPL PRET LIND REZO BRCO BRTI SPUR SPLA SPBU TRUCK WSEW OVER BUILD WAIT GRANT INFL RATE RESID CAPAC DEMAND').split(' ');
  const AT = Object.fromEntries(IDS.map((id, i) => [id, i]));
  const one = v => [v, v, v];
  /* low, most likely, high: the version approved on 21 December 2026 */
  const BASE = {
    P0: [1470, 1694, 1868], REN: [.12, .17, .22], REN2: one(-1), SPOT: [.2, .39, .6], GROW: [.01, .02, .03], VRAW: [.06, .10, .15],
    VEN: [.08, .15, .25], DEN: [-.02, .01, .03], VEUA: [.15, .2, .3], EUA0: [80, 89, 95], GEUA: [0, .03, .06], FREE: [0, .15, .3], VFX: [.02, .04, .06],
    PERMIT: [8, 9, 11], EARLY: [.1, .15, .2], RAMP: [.6, .75, .9], MAINT: [.02, .03, .04], MIX: [1.1, 1.25, 1.5], WGROW: [.02, .035, .05],
    HAZUP: [0, .1, .3], PREOP: [.03, .05, .08], HIRE: [3, 6, 9], CCZ: [.34, .34, .39], CDE: [.2, .22, .23], CPL: [.2, .22, .24],
    OFCZ: [3, 6.5, 15], ODCZ: [9, 12, 15], OFPL: [3, 4.5, 15], ODPL: [12, 15, 18], PRET: [6.7, 10, 14], LIND: [0, 3, 9], REZO: [0, 4, 12],
    BRCO: [3.2, 4.1, 5], BRTI: [12, 18, 30], SPUR: [1.9, 2.0, 2.8], SPLA: [6, 12, 24], SPBU: [14, 19, 24], TRUCK: [10, 20, 40], WSEW: [0, .5, 1],
    OVER: one(-9), BUILD: one(22), WAIT: one(0), GRANT: one(.5), INFL: one(.02), RATE: one(.08), RESID: one(.3), CAPAC: one(40000), DEMAND: one(34000)
  };
  const OFF = [.8, .2, .2, 0, 0, 0, .2, .8];          // chance that an authority imposes offset measures, site by site
  const RULE = { beat: .75, loss: .10, ontime: .80, invest: 175 };
  /* inputs that touch only some sites and no price: changing them recomputes only those */
  const LOCAL = { OFCZ: 7, ODCZ: 7, OFPL: 192, ODPL: 192, PRET: 18, LIND: 16, REZO: 32, BRCO: 32, BRTI: 32, SPUR: 64, SPLA: 64, SPBU: 64, TRUCK: 64, WSEW: 8, GRANT: 24, BUILD: 255, WAIT: 255, RESID: 255, CAPAC: 255 };
  const OUT = ['med', 'p05', 'p95', 'mean', 'beat', 'loss', 'ontime', 'investOk', 'invest', 'start'];

  /* a scenario as 152 numbers: 48 inputs x (low, likely, high), then the eight chances */
  function pack(change = {}, off = OFF) {
    const v = new Float64Array(152);
    IDS.forEach((id, i) => { const x = change[id] ?? BASE[id]; v.set(Array.isArray(x) ? x : one(x), i * 3); });
    v.set(off, 144); return v;
  }
  const site = (res, k) => { const o = {}; for (let i = 0; i < 10; i++) o[OUT[i]] = res[k * 10 + i]; return o; };
  const tests = s => [s.beat >= RULE.beat, s.loss <= RULE.loss, s.ontime >= RULE.ontime, s.invest <= RULE.invest];
  const passes = s => tests(s).every(Boolean);
  /* the client's rule: of the sites that meet all four conditions, the one with the highest median saving; otherwise none */
  function pick(res) { let b = -1; for (let k = 0; k < SITES; k++) if (passes(site(res, k)) && (b < 0 || res[k * 10] > res[b * 10])) b = k; return b; }

  /* turn, mirror and move layout X onto R without changing its size (direction on the map means nothing) */
  function align(X, R, m = X.length / 2) {
    let cx = 0, cy = 0, rx = 0, ry = 0; for (let i = 0; i < m; i++) { cx += X[2 * i]; cy += X[2 * i + 1]; rx += R[2 * i]; ry += R[2 * i + 1]; } cx /= m; cy /= m; rx /= m; ry /= m;
    let a = 0, b = 0, c = 0, d = 0; for (let i = 0; i < m; i++) { const x = X[2 * i] - cx, y = X[2 * i + 1] - cy, u = R[2 * i] - rx, v = R[2 * i + 1] - ry; a += x * u + y * v; b += x * v - y * u; c += x * u - y * v; d += x * v + y * u; }
    const n1 = Math.sqrt(a * a + b * b), n2 = Math.sqrt(c * c + d * d), f = n2 > n1, n = f ? n2 : n1, co = (f ? c : a) / n, si = (f ? d : b) / n, Z = new Float64Array(2 * m);
    for (let i = 0; i < m; i++) { const x = X[2 * i] - cx, y = (X[2 * i + 1] - cy) * (f ? -1 : 1); Z[2 * i] = co * x - si * y + rx; Z[2 * i + 1] = si * x + co * y + ry; }
    return Z;
  }

  class Model {
    static async load(bytes) { const { instance } = await WebAssembly.instantiate(bytes, {}); return new Model(instance.exports); }
    constructor(X) { this.X = X; this.last = null; this.n = 0; this.dirty = 511; X.init(SEED); }
    f64(p, n) { return new Float64Array(this.X.memory.buffer, p, n); }
    f32(p, n) { return new Float32Array(this.X.memory.buffer, p, n); }

    /* bring the sites in `mask` up to date for scenario v, doing as little work as possible */
    ensure(v, n = FUTURES, mask = 255) {
      const X = this.X; let d = this.dirty;
      if (!this.last || this.n !== n) d = 511;
      else {
        for (let i = 0; i < 48; i++) if (v[i * 3] !== this.last[i * 3] || v[i * 3 + 1] !== this.last[i * 3 + 1] || v[i * 3 + 2] !== this.last[i * 3 + 2]) d |= LOCAL[IDS[i]] ?? 511;
        for (let k = 0; k < 8; k++) if (v[144 + k] !== this.last[144 + k]) d |= 1 << k;
      }
      const go = d & (256 | mask);
      if (go) { this.f64(X.inputs(), 144).set(v.subarray(0, 144)); this.f64(X.offsets(), 8).set(v.subarray(144)); X.run(n, go); }
      this.last = v.slice(); this.n = n; this.dirty = d & ~go;
    }
    results() { return this.f64(this.X.results(), 80).slice(); }

    /* ---- the map of futures: every row is one future, every column a site ---- */
    setAnchor(P) { this.f64(this.X.anchor(), P.length).set(P); }
    layout(v, n = FUTURES) {
      this.ensure(v, n);
      if (!this.home) { const keep = v; this.ensure(pack(), FUTURES); this.X.mapFutures(FUTURES, 0); this.home = this.f64(this.X.places(), 16).slice(); this.ensure(keep, n); }
      this.setAnchor(this.home); this.X.mapFutures(n, 1);
      return { pos: this.f64(this.X.places(), 16).slice(), hgt: this.f64(this.X.heights(), 8).slice(), fit: this.f64(this.X.tests(), 8).slice(0, 2), gap: this.square(8) };
    }
    square(m) { const D = this.f64(this.X.gaps(), 144), o = new Float64Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) o[i * m + j] = D[i * 12 + j]; return o; }
    solve(v, n = FUTURES) { this.ensure(v, n); const res = this.results(); return { res, pick: pick(res), ...this.layout(v, n) }; }

    /* when a loses, how often does b lose too */
    joint(v) { this.ensure(v); this.X.joint(FUTURES); return this.f64(this.X.together(), 64).slice(); }
    /* the spread of one site's saving, in steps of 20 million EUR from -300 to 700 */
    spread(v, k) {
      this.ensure(v, FUTURES, 1 << k); const s = this.f32(this.X.savings() + k * FUTURES * 4, FUTURES), h = new Float64Array(50);
      for (let j = 0; j < FUTURES; j++) h[Math.max(0, Math.min(49, Math.floor((s[j] + 300) / 20)))]++;
      return h.map(c => c / FUTURES);
    }
    /* real futures to play back one by one; `lost` keeps only those in which that site loses */
    futures(v, count, lost = -1, from = 0) {
      this.ensure(v); const s = this.f32(this.X.savings(), 8 * FUTURES), out = [];
      for (let j = from; j < FUTURES && out.length < count; j++) {
        if (lost >= 0 && s[lost * FUTURES + j] >= 0) continue;
        const f = this.f64(this.X.future(j), 8).slice(); out.push({ j, save: Array.from({ length: 8 }, (_, k) => s[k * FUTURES + j]), price: f[0], later: f[4], renew: f[1], over: f[2], delay: f[3], offsets: f[5] });
      }
      return out;
    }

    /* along one input: what the rule would pick, and how many sites beat buying on average (the islands above water);
       `full` keeps every site's average too, for the water gauge */
    *track(v, set, values, full) {
      const out = []; for (const x of values) { this.ensure(set(v, x)); const r = this.results(), mean = Array.from({ length: SITES }, (_, k) => r[k * 10 + 3]), q = { pick: pick(r), count: mean.filter(m => m > 0).length }; if (full) q.mean = mean; out.push(q); yield out; } return out;
    }
    /* the smallest change of one input that makes one site meet the rule; null when none does */
    *seek(v, k, levers) {
      const out = [], ok = w => { this.ensure(w, FUTURES, 1 << k); return passes(site(this.results(), k)); };
      for (const L of levers) {
        let best = null;
        for (const end of [L.min, L.max]) {
          if (end === L.now) continue; yield out;
          if (!ok(L.set(v, end))) continue;
          let bad = L.now, good = end;
          for (let i = 0; i < 12 && Math.abs(good - bad) > L.step * 1.01; i++) { const m = L.min + Math.round(((good + bad) / 2 - L.min) / L.step) * L.step; if (m === bad || m === good) break; yield out; if (ok(L.set(v, m))) good = m; else bad = m; }
          const cost = Math.abs(good - L.now) / (L.max - L.min); if (!best || cost < best.cost) best = { id: L.id, to: good, cost };
        }
        if (best) out.push(best); yield out;
      }
      return out.sort((a, b) => a.cost - b.cost);
    }
    /* how far each uncertain input moves the results when it alone goes to its low and its high end */
    *effects(v, list, set) {
      const out = {};
      for (const [id, lo, hi] of list) { const r = []; for (const x of [lo, hi]) { this.ensure(set(v, id, x)); const s = this.results(); r.push({ med: Array.from({ length: 8 }, (_, k) => s[k * 10]), ontime: Array.from({ length: 8 }, (_, k) => s[k * 10 + 6]), beat: Array.from({ length: 8 }, (_, k) => s[k * 10 + 4]), loss: Array.from({ length: 8 }, (_, k) => s[k * 10 + 5]), pick: pick(s) }); yield out; } out[id] = r; }
      return out;
    }

    /* ---- maps of people's scores: the same engine, another table ---- */
    people(data, { flip = false, fix = false, drop = [], eyes = -1, tests: want = false } = {}) {
      const X = this.X, T = this.f64(X.cells(), 128 * 12), G = this.f64(X.weights(), 128), who = data.P.map((_, i) => i).filter(i => eyes >= 0 ? i === eyes : !drop.includes(i));
      const val = (p, c, s) => { const x = data.M[p][c][s]; return x == null ? -1e9 : ((fix && data.P[p] === 'TI2' ? 11 - x : x) - 1) / 9 * 100; };   // 1 to 10 becomes 0 to 100; a missing score stays missing
      let r = 0, m; T.fill(-1e9); G.fill(0);
      if (!flip) { m = 8; for (const p of who) for (let c = 0; c < 6; c++, r++) { for (let s = 0; s < 8; s++) T[r * 12 + s] = val(p, c, s); G[r] = 1; } }
      else { m = data.P.length; for (let c = 0; c < 6; c++) for (let s = 0; s < 8; s++, r++) { for (let p = 0; p < m; p++) T[r * 12 + p] = val(p, c, s); G[r] = 1; } }
      const key = flip ? 'peopleHome' : 'scoresHome';
      if (eyes >= 0 && this[key]) { this.setAnchor(this[key]); X.mapTable(r, m, 1); } else X.mapTable(r, m, 0);
      let pos = this.f64(X.places(), 2 * m).slice(); const hgt = this.f64(X.heights(), m).slice(), gap = this.square(m);
      if (!flip && this.home) pos = align(pos, this.home); else if (this[key]) pos = align(pos, this[key]);
      if (!this[key] && eyes < 0) this[key] = pos;
      const o = { pos, hgt, gap };
      if (flip) for (let i = 0; i < m; i++) { let s = 0; for (let j = 0; j < m; j++) s += gap[i * m + j]; o.hgt[i] = 100 - s / (m - 1); }
      if (want) { X.testChance(r, m, 0, 400); const t = this.f64(X.tests(), 8); o.chance = [t[2], t[5], t[3]]; if (!flip && eyes < 0) { X.testRedraw(who.length, 6, 8, 200); o.moves = this.f64(X.circles(), 8).slice(); } }
      return o;
    }
    /* ---- any table at all: rows look, columns are looked at. lo and hi are the worst and the best mark (lo may be the larger one);
       `from` is the layout on screen, so that the new one turns to match it ---- */
    table({ cells, lo, hi, from }) {
      const X = this.X, m = cells[0].length, r = cells.length, T = this.f64(X.cells(), 128 * 12), G = this.f64(X.weights(), 128); T.fill(-1e9); G.fill(0);
      cells.forEach((row, i) => { row.forEach((x, k) => { if (x != null) T[i * 12 + k] = (x - lo) / (hi - lo) * 100; }); G[i] = 1; });
      X.mapTable(r, m, 0); let pos = this.f64(X.places(), 2 * m).slice(); const hgt = this.f64(X.heights(), m).slice(), gap = this.square(m); if (from && from.length === 2 * m) pos = align(pos, from);
      X.testChance(r, m, 0, 400); const t = this.f64(X.tests(), 8); return { pos, hgt, gap, chance: [t[2], t[5], t[3]] };
    }
    testFutures(v) { this.layout(v); this.X.testChance(400, 8, FUTURES, 400); const t = this.f64(this.X.tests(), 8).slice(); return { stress: t[0], kept: t[1], asGood: t[2], best: t[3], mean: t[4] }; }

    /* SHA-256 over the inputs, all 480 000 results and the map */
    print(v) { this.dirty = 511; this.layout(v); return [...new Uint8Array(this.X.memory.buffer, this.X.fingerprint(FUTURES), 32)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  }
  root.AiaModel = { Model, IDS, AT, BASE, OFF, RULE, OUT, FUTURES, SEED, pack, site, tests, passes, pick, align };
})(typeof self !== 'undefined' ? self : globalThis);
