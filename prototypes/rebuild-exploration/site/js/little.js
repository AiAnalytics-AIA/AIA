/* A map on its own, outside the study: in the report, in the small pictures and under a table of one's own.
 * It looks for the turn at which nothing hides anything, gives every name a free side of its summit,
 * and glides to the new places when the numbers change. It computes no result. */
(function () {
  'use strict';
  const X = window.AIA, { h, calm } = X, Chart = window.Chart, all = new Set();
  /* where a banner may hang: side, length of the pole, price */
  const POLES = [[1, 22, 0], [1, 44, .3], [-1, 22, .4], [-1, 44, .6], [1, 66, .9], [-1, 66, 1.1]];
  const again = () => { for (const m of all) if (m.host.isConnected) m.draw(); else all.delete(m); };
  let onPaper = false; for (const [e, y] of [['beforeprint', true], ['afterprint', false]]) addEventListener(e, () => { onPaper = y; again(); });   // printed on white, whatever the screen looks like
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', again); new MutationObserver(again).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.fonts?.ready.then(() => { for (const m of all) if (m.host.isConnected) m.resize(); });   // names change their width once their typeface is here

  class LittleMap {
    constructor(host, { label, paper = false, size = .17, head = 34, foot = size * 1.4, l = 12, r = 12, t = 8, b = 14, onpick, onover } = {}) {
      Object.assign(this, { host, paper, size, head, foot, pad: { l, r, t, b } }); this.items = new Map(); this.turn = this.turnTo = 0; this.raf = 0;
      this.cv = h('canvas', label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }); this.names = h('div.names', { 'aria-hidden': true }); host.append(this.cv, this.names);
      this.chart = new Chart(this.cv, {}); this.chart.size = size; this.chart.over = () => this.lay(); this.chart.under = g => this.tie(g); all.add(this); new ResizeObserver(() => this.resize()).observe(host);
      if (onpick) { let was; const find = e => { const r = this.cv.getBoundingClientRect(); return this.chart.hit(this.items.values(), e.clientX - r.left, e.clientY - r.top)?.to.id ?? null; }; this.cv.addEventListener('pointermove', e => { const k = find(e); this.cv.style.cursor = k == null ? '' : 'pointer'; if (k !== was) { was = k; this.hot(k); onover?.(k); } }); this.cv.addEventListener('pointerleave', () => { if (was != null) { was = null; this.hot(null); onover?.(null); } }); this.cv.addEventListener('click', e => { const k = find(e); if (k != null) onpick(k); }); }
    }
    hot(id) { for (const [k, i] of this.items) i.el?.classList.toggle('hot', k === id); }
    /* a dashed line on the water between two islands the text is talking about */
    tie(g) { const [a, b] = (this.link || []).map(k => this.items.get(k)); if (!a || !b) return; const c = this.chart, p = c.place(a.x, a.y), q = c.place(b.x, b.y); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.setLineDash([2, 6]); g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke(); g.setLineDash([]); g.lineCap = 'butt'; }
    /* list: [{ id, name, note, x, y, v, won, sel }], a name only where the map should show one;
     * `line` lines the islands up as they come, for a table whose distances say nothing */
    show(list, line = false) {
      const gone = new Set(this.items.keys()), n = list.length, gap = Math.min(.44, 2.7 / n); this.line = line; this.chart.size = line ? Math.min(this.size, gap * .4) : this.size;
      list.forEach((d, j) => { gone.delete(d.id); const to = line ? { ...d, x: (j - (n - 1) / 2) * gap, y: 0 } : d; let i = this.items.get(d.id); if (!i) { i = { x: to.x, y: to.y, v: to.v, el: d.name && this.tag(d) }; this.items.set(d.id, i); } i.to = to; if (i.el) this.word(i); });
      for (const k of gone) { this.items.get(k).el?.remove(); this.items.delete(k); }
      this.aim(); this.kick();
    }
    tag(d) { const el = h('span.isl', h('i.pole'), h('i.cloth'), h('span.tag'), h('span.note')); el.dataset.id = d.id; this.names.append(el); return el; }
    word({ el, to }) { const [, , tag, note] = el.children; if (tag.textContent !== to.name) tag.textContent = to.name; if (note.textContent !== (to.note || '')) note.textContent = to.note || ''; el.classList.toggle('noted', !!to.note); el.classList.toggle('won', !!to.won); el.classList.toggle('sel', !!to.sel); el.classList.toggle('sunk', to.v < 0); }
    resize() { if (!this.host.clientWidth) return; this.chart.resize(); this.shown = false; this.aim(); this.jump(); this.draw(); }
    /* the frame, the turn and the free side of every name, for the places the islands are heading to */
    aim() {
      const c = this.chart, I = [...this.items.values()]; if (!I.length || !this.host.clientWidth) return; const keep = [c.S, c.cx, c.cy, c.turn], P = I.map(i => i.to), room = { head: this.head + (P.some(p => p.won) ? 36 : 0), foot: this.foot }; c.pad = this.pad; c.tilt = 1;
      if (this.line) { c.turn = 0; c.frame(P, this.head, c.size * 1.4); } else c.face(P, I.some(i => i.el) ? I.map(i => i.el?.offsetWidth || 0) : [], { ...room, keep: this.shown ? this.turnTo : null, spare: 4 });
      this.turnTo = c.turn + 2 * Math.PI * Math.round((this.turn - c.turn) / (2 * Math.PI)); this.fit = [c.S, c.cx, c.cy];
      const Q = I.filter(i => i.el).map(i => { const [x, y] = c.place(i.to.x, i.to.y, i.to.v), w = i.el.offsetWidth; return { i, x, y, b: c.place(i.to.x, i.to.y, 0)[1], w, h: i.el.offsetHeight, at: i.spot, only: i.to.won && POLES.map(([s, up, p]) => [s * (w / 2 + 1), -up, p]) }; });
      if (Q.length) Chart.tags(Q, 4, c.w - 4, 4, [[-9e3, c.h - 3, 9e3, 9e3]]); for (const q of Q) { if (!q.i.spot) { q.i.sx = q.to[0]; q.i.sy = q.to[1]; } q.i.spot = q.to; q.i.el.classList.toggle('left', !!q.only && q.to[0] < 0); q.i.el.classList.toggle('front', q.front); if (q.only) q.i.el.style.setProperty('--pole', -q.to[1] + 'px'); }
      [c.S, c.cx, c.cy, c.turn] = keep; if (!this.shown) { this.jump(); this.shown = true; }
    }
    jump() { const c = this.chart; if (!this.fit) return; [c.S, c.cx, c.cy] = this.fit; this.turn = this.turnTo; for (const i of this.items.values()) { i.x = i.to.x; i.y = i.to.y; i.v = i.to.v; if (i.spot) [i.sx, i.sy] = i.spot; } }
    kick() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(n => this.tick(n)); } }
    tick(now) {
      const dt = Math.min(.034, (now - this.last) / 1000 || .016), f = calm.matches ? 0 : 15, c = this.chart; this.last = now; let moving = false; const go = (o, k, to, eps) => { moving = Chart.spring(o, k, to, eps, f, dt) || moving; };
      for (const i of this.items.values()) { go(i, 'x', i.to.x, 6e-4); go(i, 'y', i.to.y, 6e-4); go(i, 'v', i.to.v, .15); if (i.spot) { go(i, 'sx', i.spot[0], .3); go(i, 'sy', i.spot[1], .3); } } go(this, 'turn', this.turnTo, .002); if (this.fit) { go(c, 'S', this.fit[0], .2); go(c, 'cx', this.fit[1], .2); go(c, 'cy', this.fit[2], .2); }
      this.draw(); this.raf = moving ? requestAnimationFrame(n => this.tick(n)) : 0;
    }
    draw() { const c = this.chart; if (!this.items.size || !this.host.clientWidth) return; const L = X.LOOKS; c.look = X.isDark() && !onPaper ? L.dark : this.paper ? L.paper : L.light; c.turn = this.turn; c.pts = [...this.items.values()].map(i => ({ x: i.x, y: i.y, v: i.v })); c.draw(); }
    lay() {
      const c = this.chart; for (const i of this.items.values()) {
        if (!i.el || !i.spot) continue; const [x, y] = c.place(i.x, i.y, i.v), w = i.el.offsetWidth, hh = i.el.offsetHeight, won = i.to.won, a = won ? x + Math.sign(i.spot[0]) * (w / 2 + 1) : Math.max(w / 2 + 2, Math.min(c.w - w / 2 - 2, x + i.sx)), b = y + i.sy;
        i.el.style.transform = `translate(${a.toFixed(1)}px,${b.toFixed(1)}px) translate(-50%,-100%)`; if (won) { c.pin(x, y); continue; }
        const to = [Math.max(a - w / 2 + 7, Math.min(a + w / 2 - 7, x)), Math.max(b - hh + 5, Math.min(b, y))]; c.pin(x, y, Math.hypot(to[0] - x, to[1] - y) > 3 ? to : null);
      }
    }
  }
  X.LittleMap = LittleMap;
})();
