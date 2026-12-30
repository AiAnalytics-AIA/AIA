/* The stage: puts a map on screen and keeps it moving smoothly.
 * It never computes a result. It takes heights and places from the kernel and eases towards them. */
(function () {
  'use strict';
  const { S, T, h, svg, icon, t, tp, $, calm, clamp, lever, value, vector, exploring, row, order, floor, ceil, need, people, scores, track, setTrial, open } = window.AIA, A = window.AiaModel, Chart = window.Chart, hx = Chart.hex;
  const LOOKS = {
    light: { shoal: hx('#5fb3c2'), line: hx('#bfe3ea'), lineA: .75, shade: hx('#04303a'), shadeA: .5, wall: hx('#6b3a35'), edge: hx('#ffffff'), edgeA: .55, ghost: hx('#ffffff'), land: ['#fbf6ec', '#f8ead6', '#f6dabd', '#f3c6a2', '#efaf89', '#ea9774', '#e27f65', '#d66859', '#c5524f', '#b03f48', '#982f43', '#7f233e'].map(hx) },
    dark: { shoal: hx('#2f7f90'), line: hx('#7cc7d6'), lineA: .6, shade: hx('#000608'), shadeA: .6, wall: hx('#20141a'), edge: hx('#ffffff'), edgeA: .28, ghost: hx('#ffffff'), land: ['#d9cfbf', '#dcc7ae', '#debc9b', '#dfae88', '#dd9d77', '#d98b69', '#d2785d', '#c66453', '#b5524c', '#a14247', '#8a3542', '#732b3d'].map(hx) } };
  LOOKS.paper = { ...LOOKS.light, shoal: hx('#8cc7d2'), line: hx('#0f6577'), lineA: .6, shade: hx('#123b45'), shadeA: .35, ghost: hx('#0f6577') };
  const isDark = () => { const a = document.documentElement.getAttribute('data-theme'); return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const BUY = ['P0', 'REN', 'REN2', 'SPOT'], cap = s => s[0].toUpperCase() + s.slice(1);
  const mean8 = a => a.reduce((s, x) => s + x, 0) / a.length;
  /* the price at which a site starts to pay off, rounded up to a whole step of the lever; null when no price in range does */
  const crossing = (V, M) => { const j = M.findIndex(m => m > 0); return j < 0 ? null : j === 0 ? V[0] : Math.ceil((V[j - 1] + (V[j] - V[j - 1]) * M[j - 1] / (M[j - 1] - M[j])) / 5) * 5; };
  /* "up to 14%", "from 18 to 19 months": the stretch of a lever along which one site wins */
  function reach(L, V, a, b, last) {
    const time = L.unit === 'mon' || L.unit === 'wait', f = x => time ? t(`${T.num(x)}\u00a0${x === 1 ? 'měsíce' : 'měsíců'}`, T.months(x)) : T.fmt(x, L.unit), at = x => time ? t(`${T.num(x)}\u00a0${x === 1 ? 'měsíci' : 'měsících'}`, T.months(x)) : T.fmt(x, L.unit);
    return a === b ? t(`jen při ${at(V[a])}`, `only at ${f(V[a])}`) : a === 0 ? t(`do ${f(V[b])}`, `up to ${f(V[b])}`) : b === last ? t(`od ${f(V[a])}`, `from ${f(V[a])}`) : t(`od ${T.fmt(V[a], L.unit).replace(/[^\d]+$/, '')} do ${f(V[b])}`, `from ${f(V[a])} to ${f(V[b])}`);
  }

  /* four quarters, one for each condition of the rule; a closed ring meets it */
  const ring = ok => svg(20, 20, ok.map((y, i) => { const a = (i * 90 + 8 - 90) * Math.PI / 180, b = (i * 90 + 82 - 90) * Math.PI / 180, p = q => `${(10 + 7.5 * Math.cos(q)).toFixed(2)} ${(10 + 7.5 * Math.sin(q)).toFixed(2)}`; return `<path class="${y ? 'yes' : 'no'}" d="M${p(a)}A7.5 7.5 0 0 1 ${p(b)}"/>`; }).join('') + (ok.every(Boolean) ? '<circle cx="10" cy="10" r="3.2"/>' : ''), 'ring');

  class Stage {
    constructor(host) {
      this.host = host; this.cv = h('canvas', { 'aria-hidden': true }); this.names = h('div.names');
      host.firstElementChild.after(this.cv, this.names);   // after the "What if" field, the order a keyboard walks them in
      this.chart = new Chart(this.cv, LOOKS[isDark() ? 'dark' : 'light']); this.items = new Map(); this.sea = 0; this.seaTo = 0; this.kind = ''; this.turn = this.turnTo = 0; this.tilt = 1; this.raf = 0; this.fit = null; this.intro = null; this.staff = 0; this.far = 1; this.lens = {};
      this.chart.under = g => this.drawUnder(g); this.chart.over = g => this.drawOver(g);
      this.pointer(); this.gaugeParts(); new ResizeObserver(() => this.resize()).observe(host);
      const look = () => { this.chart.look = LOOKS[isDark() ? 'dark' : 'light']; this.kick(); }; matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look); new MutationObserver(look).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    /* the card on the right covers this much; what it leaves free belongs to the map */
    card() { return innerWidth >= 1000 && window.AIA.card() ? $('#panel').offsetWidth + 16 : 0; }
    free() { return this.host.clientWidth - this.card(); }
    gauged() { return S.q === 3 && !S.play && S.tilt === 1; }
    /* room for the field above, for the water gauge on the left and for the legend below, which steps over the buttons where both do not fit side by side;
     * on the map of people the odd voice stands far out and low, so the legend gets more */
    low() { return innerWidth >= 760 && this.host.clientHeight < 420; }   // a phone on its side: the field and the gauge stand beside the map, not above it
    pads() { if (this.low()) return { l: 292, r: 12, t: 12, b: 42 }; const w = this.host.clientWidth, phone = innerWidth < 760, m = phone ? 6 : 28, lift = !phone && w < (innerWidth < 1000 ? 780 : this.card() ? 730 : 860); this.host.classList.toggle('lift', lift); return { l: m + (this.gauged() ? phone ? 62 : 136 : 0), r: m + this.card(), t: phone ? 62 : 92, b: (phone ? 44 : lift ? 156 : 104) + (this.now?.kind === 'people' ? phone ? 18 : 36 : 0) }; }
    resize() { if (!this.host.clientWidth) return; const st = getComputedStyle(this.host); this.under = st.position === 'sticky' ? parseFloat(st.getPropertyValue('--top')) - parseFloat(st.top) : 0; this.chart.resize();   // so much of the map's top goes under the menu when the page is scrolled on a small screen
      this.refit(true); this.draw(); }
    /* what should be on the map now */
    scene() {
      if (S.play) { const f = S.play.list[S.play.i]; if (f) { const all = clamp(mean8(f.save) - mean8([...S.live.hgt]), -230, 230); return { kind: 'futures', step: 20, sea: -all, items: f.save.map((v, k) => ({ id: k, name: T.sites[k].n, x: S.live.pos[2 * k], y: S.live.pos[2 * k + 1], v: clamp(v, -230, 300), real: v })) }; } }
      if (S.q === 5 && S.flip) { const D = people({ flip: true, fix: S.approved.fix || S.preview === 'scale' }); if (D) return { kind: 'people', step: 20, size: .125, sea: 0, items: T.people.map((p, i) => ({ id: 'p' + i, who: i, name: tp(T.badge[i]), full: tp(p), x: D.pos[2 * i], y: D.pos[2 * i + 1], v: (D.hgt[i] - 75) * 10, real: D.hgt[i] })) }; }
      if (S.q === 5) { const D = S.eyes >= 0 ? people({ eyes: S.eyes, fix: S.approved.fix || S.preview === 'scale' }) || scores() : scores(); if (D) return { kind: 'scores', step: 20, sea: 0, rings: S.eyes < 0 && D.moves, items: T.sites.map((s, k) => ({ id: k, name: s.n, x: D.pos[2 * k], y: D.pos[2 * k + 1], v: (D.hgt[k] - 50) * 5, real: D.hgt[k] })) }; }
      const buying = Object.keys(S.trial).some(k => BUY.includes(k)), sea = buying ? mean8([...S.base.hgt]) - mean8([...S.live.hgt]) : 0;
      return { kind: 'futures', step: 20, sea, items: T.sites.map((s, k) => ({ id: k, name: s.n, x: S.live.pos[2 * k], y: S.live.pos[2 * k + 1], v: S.live.hgt[k], real: S.live.hgt[k] })) };
    }
    /* what the open question adds to the map */
    ask4(s) {
      if (S.play || s.kind !== 'futures') return {};
      if (S.q === 1) return { top: order(S.live)[0] };
      if (S.q === 2) { const id = window.AIA.eyed(), { L, hits, values } = track(id), wins = {}, n = hits.length; hits.forEach((q, j) => { if (q.pick >= 0) { const w = wins[q.pick] ||= [j, j]; w[1] = j; } }); if (innerWidth < 760) { const far = Object.keys(wins).filter(k => +k !== S.live.pick).sort((a, b) => wins[b][1] - wins[b][0] - wins[a][1] + wins[a][0]); for (const k of far.slice(S.live.pick >= 0 ? 0 : 1)) delete wins[k]; }   // a phone has room for one flag, the raised one or a waiting one
        for (const k in wins) wins[k] = wins[k][0] === 0 && wins[k][1] === n - 1 ? null : reach(L, values, ...wins[k], n - 1); return { id, wins }; }
      if (S.q === 3) { const { L, hits, values, stale } = track('P0'); if (hits.length === values.length && hits[0].mean) this.price = { L, values, mean: hits.map(q => mean8(q.mean)), from: T.sites.map((_, k) => crossing(values, hits.map(q => q.mean[k]))) }; const P = this.price; if (P) P.shift = s.sea + mean8([...S.live.hgt]); return P ? { from: P.from, stale } : {}; }
      if (S.q === 4) { const J = need('joint', '', { rank: 1 }); if (J) this.J = J; const a = S.main, t4 = this.J && T.sites.map((_, k) => this.J[a * 8 + k]), best = t4 && t4.map((p, k) => [k === a ? 9 : p, k]).sort((x, y) => x[0] - y[0])[0][1]; return t4 ? { ties: t4, best } : {}; }
      return {};
    }
    /* what a name tag says besides the name: only what the open question is about */
    words(d, s) {
      const v = d.real, k = d.id, L = this.lens;
      if (s.kind === 'people') return { val: t(`shoda ${T.num(v)} ze 100`, `agreement ${T.num(v)} of 100`) };
      if (s.kind === 'scores') return { num: T.num(v), val: t(`${T.num(v)} bodů ze 100`, `${T.num(v)} points of 100`) };
      if (S.play) return { num: (v < 0 ? '\u2212' : '+') + T.num(Math.abs(v)), lost: v < 0, val: t(`${v < 0 ? 'prodělá' : 'ušetří'} ${T.num(Math.abs(v))} mil. EUR`, `${v < 0 ? 'loses' : 'saves'} EUR ${T.num(Math.abs(v))} million`) };
      const q = row(S.live, k), ok = A.tests(q), out = { ok, flag: S.live.pick === k ? 'won' : '', val: t(`průměr ${T.mio(v, 0)}`, `average ${T.mio(v, 0)}`) }; if (out.flag && innerWidth >= 760) out.note = t('volba pravidla', 'the rule’s pick');
      if (S.q === 1 && S.live.pick < 0 && L.top === k && q.med > 0 && innerWidth >= 760) out.note = !ok[2] ? t(`včas jen ${floor(q.ontime)} ze 100`, `on time only ${floor(q.ontime)} of 100`) : !ok[1] ? t(`velká ztráta ${ceil(q.loss)} ze 100`, `big loss ${ceil(q.loss)} of 100`) : !ok[0] ? t(`levnější jen ${floor(q.beat)} ze 100`, `cheaper only ${floor(q.beat)} of 100`) : t('drahá investice', 'costly to build');
      if (S.q === 2 && L.wins?.[k]) { out.note = out.flag ? t(`drží ${L.wins[k]}`, `holds ${L.wins[k]}`) : t(`výhra ${L.wins[k]}`, `wins ${L.wins[k]}`); out.flag ||= 'would'; }
      if (S.q === 3 && L.from) { const x = L.from[k], e = x == null ? '' : T.num(x); out.ok = null; out.num = x == null || innerWidth < 760 ? '' : t(`od ${e}`, `from ${e}`); if (x != null) out.val = t(`vyplatí se od ${T.fmt(x, 'eurt')}`, `pays off from ${T.fmt(x, 'eurt')}`); }
      if (S.q === 4 && L.ties) { out.ok = null; if (k === S.main) { if (!out.flag) out.note = t('hlavní lokalita', 'main site'); } else { out.num = T.num(L.ties[k] * 100); out.val = t(`prodělá spolu ${T.ve(T.num(L.ties[k] * 100))}${T.num(L.ties[k] * 100)} ze 100`, `loses along in ${T.num(L.ties[k] * 100)} of 100`); if (k === L.best) out.note = t('nejlepší záloha', 'best backup'); } }
      return out;
    }
    /* The frame is set by the approved version, so the map does not jump about while a lever moves. Direction means nothing,
     * so whenever the frame changes shape the map looks for the turn at which nothing hides anything; a turn made by hand stays.
     * Only land that would grow out of the picture moves the view back; within one film it then stays there. */
    refit(now) {
      const w = this.host.clientWidth, hh = this.host.clientHeight; if (!w || !hh || !this.now) return; const c = this.chart, kind = this.now.kind, keep = [c.S, c.cx, c.cy, c.turn, c.tilt], still = kind === 'futures' ? T.sites.map((_, k) => ({ x: S.base.pos[2 * k], y: S.base.pos[2 * k + 1], v: S.base.hgt[k] })) : this.now.items;
      c.pad = this.pads(); c.tilt = 1; const room = { head: innerWidth < 760 ? 82 : 40, foot: c.size * 1.4 }, shape = [kind, w, hh, c.pad.l, c.pad.r, c.pad.b].join();
      if (shape !== this.shape) {
        const other = (this.shape || '').split(',')[0], fresh = !other || (other !== kind && (kind === 'people' || other === 'people')); if (other !== kind) this.byHand = false; this.shape = shape;
        if (!this.byHand) { const to = c.face(still, this.now.items.map(d => d.name.length * 7.3 + (d.who != null ? 18 : 40)), { ...room, keep: fresh ? null : this.turnTo, spare: 4 }); this.turnTo = to + 2 * Math.PI * Math.round((this.turn - to) / (2 * Math.PI)); if (fresh) this.turn = this.turnTo; }
      }
      c.turn = this.turnTo; c.tilt = S.tilt; c.frame(still.map(p => ({ ...p, v: S.tilt ? p.v : 0 })), room.head, room.foot); this.gaugeTo = c.S; this.gaugeS ||= c.S; if (kind === 'futures') { const z = c.widen(this.now.items, this.now.sea, room.head, room.foot, S.play ? this.far : 1); this.far = S.play ? z : 1; } this.fit = [c.S, c.cx, c.cy]; this.arrange(); [c.S, c.cx, c.cy, c.turn, c.tilt] = keep; c.angle();
      if (now) { [c.S, c.cx, c.cy] = this.fit; this.gaugeS = this.gaugeTo; this.turn = this.turnTo; for (const i of this.items.values()) if (i.spot) { i.sx = i.spot[0]; i.sy = i.spot[1]; } }
    }
    update() {
      if (this.wantPlay != null && !S.play) { const w = this.wantPlay; this.wantPlay = null; this.play(w); if (S.play) return; }
      const s = this.scene(); if (!s) return; this.now = s; this.lens = this.ask4(s); const fresh = s.kind !== this.kind && (s.kind === 'people' || this.kind === 'people');
      if (fresh || !this.items.size) { this.items.forEach(i => i.el.remove()); this.items.clear(); }
      const gone = new Set(this.items.keys());
      s.items.forEach(d => {
        gone.delete(d.id); let i = this.items.get(d.id);
        if (!i) { i = { id: d.id, x: d.x, y: d.y, v: fresh ? -40 : d.v, dx: 0, dy: 0, dv: 0, tie: 0, el: this.label(d) }; this.items.set(d.id, i); }
        i.to = d; this.paint(i, s);
      });
      gone.forEach(k => { this.items.get(k).el.remove(); this.items.delete(k); });
      this.seaTo = s.sea; const same = this.kind === s.kind; this.kind = s.kind; this.chart.step = s.step; this.chart.size = s.size || .17; this.rings = s.rings || null; this.refit(!same && !this.chart.pts.length);
      this.chart.ghost = s.kind === 'futures' && !S.play && exploring() ? this.chart.shore(T.sites.map((_, k) => ({ x: S.base.pos[2 * k], y: S.base.pos[2 * k + 1], v: S.base.hgt[k] }))) : null;
      const p = s.kind === 'futures' && !S.play ? S.live.pick : -1; if (p !== this.flagged) { if (p >= 0 && this.flagged !== undefined && !calm.matches) this.wave = { id: p, t: performance.now() + 60 }; this.flagged = p; }
      this.gaugeText(); this.kick();
    }
    label(d) {
      const el = h('button.isl', { type: 'button' }, h('i.pole'), h('i.cloth'), h('span.tag'), h('span.note'), h('span.val')); el.addEventListener('click', () => { if (this.pulled) return; if (d.who != null) { S.flip = false; S.eyes = d.who; window.AIA.structure(true); return; } if (S.q === 5) return; if (S.q === 4) { S.main = d.id; window.AIA.structure(true); window.AIA.refreshAll(); if (!S.panel || S.panel === 'inbox') return; } open('site', { site: d.id }); });
      el.addEventListener('keydown', e => { if (e.key === 'ArrowUp' && d.who == null && S.q !== 5) { e.preventDefault(); this.nudge(d.id); } }); el.addEventListener('pointerdown', e => { if (d.who == null && S.q !== 5) this.press(e, d.id); }); el.addEventListener('pointerenter', () => this.kick()); el.addEventListener('pointerleave', () => this.kick()); this.names.append(el); return el;
    }
    paint(i, s) {
      const d = i.to, el = i.el, fut = s.kind === 'futures', w = this.words(d, s), [, , tag, note, val] = el.children, sig = [d.name, w.ok, w.num].join();
      if (i.sig !== sig) { i.sig = sig; const n = i.sig && tag.querySelector('b'); if (n && w.num && i.shape === [d.name, w.ok].join()) n.textContent = w.num; else tag.replaceChildren(...(w.ok ? [ring(w.ok)] : []), document.createTextNode(d.name), ...(w.num ? [h('b', w.num)] : [])); i.shape = [d.name, w.ok].join(); }
      if (note.textContent !== (w.note || '')) note.textContent = w.note || ''; if (val.textContent !== w.val) val.textContent = w.val; i.flag = w.flag || '';
      const cls = { sunk: d.v < 0, sel: fut && ((['site', 'ifs', 'trace'].includes(S.panel) && S.site === d.id) || (S.q === 4 && S.main === d.id)), lost: !!w.lost, won: w.flag === 'won', would: w.flag === 'would', noted: !!w.note }; for (const c in cls) el.classList.toggle(c, cls[c]);
      const r = fut && !S.play && w.ok; el.setAttribute('aria-label', r ? t(`${d.name}, ${T.countries[T.sites[d.id].c][0]}. V průměru ušetří ${T.mio(d.real, 0)}. Splňuje ${r.filter(Boolean).length} ze 4 podmínek pravidla.${w.note ? ` ${cap(w.note)}.` : ''}`, `${d.name}, ${T.countries[T.sites[d.id].c][1]}. Saves ${T.mio(d.real, 0)} on average. Meets ${r.filter(Boolean).length} of the rule’s 4 conditions.${w.note ? ` ${cap(w.note)}.` : ''}`) : `${d.full || d.name}, ${w.val}${w.note ? ', ' + w.note : ''}`);
    }
    kick() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(n => this.tick(n)); } }
    /* one frame: every island, the water, the turn and the frame move a step on their springs */
    tick(now) {
      const dt = Math.min(.034, (now - this.last) / 1000 || .016); this.last = now; const w = S.play ? 11 : 17, c = this.chart, jump = calm.matches; let moving = false;
      const ease = (o, k, to, eps, f = w) => { moving = Chart.spring(o, k, to, eps, jump ? 0 : f, dt) || moving; };
      const ties = S.q === 4 && this.lens.ties;
      for (const i of this.items.values()) { ease(i, 'x', i.to.x, 6e-4); ease(i, 'y', i.to.y, 6e-4); ease(i, 'v', i.to.v + (this.pull && this.pull.id === i.id ? this.pull.lift : 0), .15); if (i.spot) { ease(i, 'sx', i.spot[0], .3); ease(i, 'sy', i.spot[1], .3); } ease(i, 'tie', ties && i.id !== S.main ? ties[i.id] : 0, .004); }
      ease(this, 'sea', this.seaTo, .15); ease(this, 'tilt', S.tilt, .002); ease(this, 'turn', this.turnTo, .002, 9); ease(this, 'staff', this.gauged() && this.price ? 1 : 0, .004);
      if (this.fit) { ease(c, 'S', this.fit[0], .2, 11); ease(c, 'cx', this.fit[1], .2, 11); ease(c, 'cy', this.fit[2], .2, 11); ease(this, 'gaugeS', this.gaugeTo, .2, 11); }
      if (this.intro) { const p = (now - this.intro) / 1150; if (p >= 1 || jump) { this.intro = null; c.reveal = 1e3; this.host.classList.remove('building'); } else { c.reveal = p * p * (3 - 2 * p) * 9.4; moving = true; } }
      if (this.wave) { if (now - this.wave.t > 1300) this.wave = null; else moving = true; }
      this.at = now; this.draw(); this.raf = moving || (this.pull && this.pull.on) ? requestAnimationFrame(n => this.tick(n)) : 0;
    }
    draw() {
      const c = this.chart; c.tilt = this.tilt; c.turn = this.turn; c.sea = this.sea; c.pts = [...this.items.values()].map(i => ({ x: i.x, y: i.y, v: i.v })); if (!c.pts.length) return;
      c.rings = this.rings && S.tilt < .5 ? [...this.items.values()].map(i => ({ x: i.x, y: i.y, r: this.rings[i.id] })) : null; this.host.classList.toggle('gauging', this.gauged()); c.draw();
    }
    /* on the water, under the land: who loses together, and the ring that runs out when a flag lands */
    drawUnder(g) {
      const c = this.chart; this.ties(g, .72);
      const w = this.wave, at = w && this.items.get(w.id); if (at) { const [x, y] = c.place(at.x, at.y); for (const n of [0, 1]) { const p = (this.at - w.t - n * 190) / 1000; if (p <= 0 || p >= 1) continue; const r = c.size * c.S * (1.1 + 2.3 * (1 - (1 - p) ** 3)); g.beginPath(); g.ellipse(x, y, r, r * c.st, 0, 0, 7); g.lineWidth = 2.4 * (1 - p) + .4; g.strokeStyle = `rgba(255,255,255,${.8 * (1 - p)})`; g.stroke(); } }
    }
    ties(g, ink) {
      const c = this.chart, main = this.items.get(S.main); if (!main) return; const [x, y] = c.place(main.x, main.y);
      for (const i of this.items.values()) { if (i === main || !(i.tie > .02)) continue; const [a, b] = c.place(i.x, i.y), p = clamp((i.tie - .3) / .7, 0, 1); g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.lineWidth = 1.4 + 9.6 * p ** 1.8; g.strokeStyle = `rgba(255,255,255,${ink * Math.min(1, i.tie * 3)})`; g.stroke(); }
    }
    /* over the land: the water gauge, then a pin in each summit with a thread to its name */
    drawOver(g) { this.ties(g, .2); this.gauge(g); if (!this.intro) this.lay(); }
    /* each name looks for a free side of its summit; worked out for the place the map is heading to, and it stays put unless that clearly helps */
    arrange() {
      const c = this.chart, phone = innerWidth < 760, sea = c.sea; c.sea = this.seaTo;
      const P = [...this.items.values()].map(i => { const [x, y] = c.place(i.to.x, i.to.y, i.to.v), w = i.el.offsetWidth, h = i.el.offsetHeight; return { i, x, y, b: c.place(i.to.x, i.to.y, 0)[1], w, h, at: i.spot, only: i.flag && [[1, 22, 0], [1, 12, .5], [-1, 12, 1], [1, 44, .3], [-1, 22, .6], [-1, 44, .8], [1, 70, 1], [-1, 70, 1.3], [1, 88, 1.5], [-1, 88, 1.8]].map(([side, up, c]) => [side * (w / 2 + 1), -up, c]) }; });
      const busy = []; if (this.gauged() && this.price) { this.gaugeSpot(); const x = this.gx, w = this.now3.offsetWidth, m = this.mark3.offsetWidth, y = this.levelY(value('P0')), z = this.markAt(y); busy.push([0, y - 20, x + 14 + w + 4, y + 20], [0, z - 17, x + 14 + m + 4, z + 17], [0, 0, x + 14 + 36, c.h]); }
      if (this.low()) busy.push([0, 0, 336, 64]);
      Chart.tags(P, 4, this.free() - 4, this.low() ? 8 : phone ? Math.max(70, this.under + 6) : $('#over .try') ? 102 : 68, busy); c.sea = sea; for (const p of P) { if (!p.i.spot) { p.i.sx = p.to[0]; p.i.sy = p.to[1]; } p.i.spot = p.to; p.i.el.classList.toggle('left', !!p.only && p.to[0] < 0); p.i.el.classList.toggle('front', p.front); if (p.only) p.i.el.style.setProperty('--pole', -p.to[1] + 'px'); }
    }
    lay() {
      const c = this.chart, W = this.free();
      for (const i of this.items.values()) {
        const [x, y] = c.place(i.x, i.y, i.v), w = i.el.offsetWidth, h = i.el.offsetHeight; if (!i.spot) continue; let a = x + (i.flag ? Math.sign(i.spot[0]) * (w / 2 + 1) : i.sx), b = y + i.sy; if (!i.flag) a = clamp(a, w / 2 + 4, W - w / 2 - 4);
        i.el.style.transform = `translate(${a.toFixed(1)}px,${b.toFixed(1)}px) translate(-50%,-100%)`; if (i.flag) { c.pin(x, y); continue; }
        const to = [clamp(x, a - w / 2 + 7, a + w / 2 - 7), clamp(y, b - h + 5, b)]; c.pin(x, y, Math.hypot(to[0] - x, to[1] - y) > 3 ? to : null);
      }
    }

    /* ---- the water gauge: the price of buying on, read as the height of the water ---- */
    gaugeParts() {
      this.now3 = h('span.level', { role: 'slider', tabindex: 0, 'aria-orientation': 'vertical', title: t('Táhněte nahoru nebo dolů', 'Drag up or down') }, h('b'), icon('arrows-vertical')); this.mark3 = h('button.mark', { type: 'button', onclick: () => window.AIA.TRY.flood() }); this.names.append(this.mark3, this.now3); const E = this.now3;
      E.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); E.setPointerCapture(e.pointerId); E.focus({ preventScroll: true }); this.grip = { y: e.clientY, from: this.levelY(value('P0')) }; S.drag = { id: 'P0' }; document.body.classList.add('dragging-up'); });
      E.addEventListener('pointermove', e => { const q = this.grip; if (q) setTrial('P0', this.priceAt(q.from + e.clientY - q.y)); });
      const end = () => { if (!this.grip) return; this.grip = null; S.drag = null; S.tried.flood = true; document.body.classList.remove('dragging-up'); window.AIA.refreshAll(); window.AIA.structure(); }; E.addEventListener('pointerup', end); E.addEventListener('pointercancel', end);
      E.addEventListener('keydown', e => { const L = lever('P0'), n = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1, PageUp: -10, PageDown: 10 }[e.key]; if (n) { e.preventDefault(); setTrial('P0', value('P0') + n * L.step); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); setTrial('P0', e.key === 'Home' ? L.min : L.max); } });   // up lifts the water, which means a lower price
    }
    gaugeText() {
      const on = this.gauged() && !!this.price; this.now3.hidden = this.mark3.hidden = !on; if (!on) return; const x = value('P0'), s = T.fmt(x, 'eurt'), L = lever('P0'), E = this.now3, b = innerWidth < 760 ? T.num(x) : s; if (E.firstChild.textContent !== b) E.firstChild.textContent = b;
      E.setAttribute('aria-label', t('Hladina: cena Hanshinu', 'Water level: the Hanshin price')); E.title = t('Táhněte nahoru nebo dolů', 'Drag up or down'); E.setAttribute('aria-valuemin', L.min); E.setAttribute('aria-valuemax', L.max); E.setAttribute('aria-valuenow', x); E.setAttribute('aria-valuetext', s);
      const m = t(`průměr 2025: ${T.num(1296)}`, `2025 average: ${T.num(1296)}`); if (this.mark3.getAttribute('aria-label') !== m) { this.mark3.replaceChildren(h('span.long', t('průměr ', '')), h('span', '2025'), h('span.long', t('', ' average') + ': ' + T.num(1296))); this.mark3.setAttribute('aria-label', m); this.mark3.title = t('Zvednout hladinu na cenu roku 2025', 'Raise the water to the 2025 price'); }
    }
    /* millions of saving, counted from the water of the approved version, at which this price puts the water */
    levelOf(x) { const { values: V, mean: M, shift } = this.price, n = V.length; let j = 1; while (j < n - 1 && V[j] < x) j++; return shift - (M[j - 1] + (M[j] - M[j - 1]) * (x - V[j - 1]) / (V[j] - V[j - 1])); }
    rise(z) { return z * this.gaugeS * 0.00335 * this.chart.ct; }   // the gauge keeps its scale when the view steps back, so the handle stays under the finger
    levelY(x) { return this.gy - this.rise(this.levelOf(x)); }
    priceAt(y) { const L = lever('P0'); let a = L.min, b = L.max; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (this.levelY(m) < y) a = m; else b = m; } return Math.round((a + b) / 2 / L.step) * L.step; }
    gaugeSpot() { const c = this.chart, L = lever('P0'), p = c.pad; this.gx = innerWidth < 760 ? 18 : 36; this.gy = p.t + 14 + (c.h - p.t - p.b) / 2 + this.rise(this.levelOf(L.min) + this.levelOf(L.max)) / 2; }
    markAt(level) { const y = this.levelY(1296); return Math.abs(y - level) >= 34 ? y : value('P0') < 1296 ? level + 34 : level - 34; }
    gauge(g) {
      const a = clamp(this.staff, 0, 1); if (a < .01 || !this.price) return; this.gaugeSpot(); const c = this.chart, L = lever('P0'), phone = innerWidth < 760, x = this.gx;
      const top = this.levelY(L.min) - 12, foot = this.levelY(L.max) + 26, sea = this.gy - this.rise(this.sea), w = phone ? 6 : 7, dark = isDark(), ink = '#0b3c47', y3 = this.levelY(1296), yn = this.grip ? this.levelY(value('P0')) : sea, my = this.markAt(yn); g.save(); g.globalAlpha = a;
      g.fillStyle = dark ? '#d9cfbf' : '#fbf6ec'; g.fillRect(x - w, top, 2 * w, foot - top); g.fillStyle = 'rgba(107,58,53,.28)'; g.fillRect(x + w - 3, top, 3, foot - top);
      g.font = `500 13px "IBM Plex Sans", system-ui, sans-serif`; g.textBaseline = 'middle';
      for (let p = L.min; p <= L.max; p += 50) { const y = this.levelY(p), whole = p % 100 === 0; g.fillStyle = ink; g.fillRect(whole ? x - w : x - w, y - .9, whole ? 2 * w : w, 1.8); if (p % 200 === 100 && Math.abs(y - yn) > (phone ? 28 : 24) && Math.abs(y - my) > 22) { g.fillStyle = dark ? '#a9c3ca' : '#d5e9ed'; g.fillText(T.num(p), x + w + 8, y); } }
      if (foot > sea) { g.fillStyle = dark ? 'rgba(11,32,39,.66)' : 'rgba(15,101,119,.62)'; g.fillRect(x - w - 1, sea, 2 * w + 2, foot - sea + 1); } g.strokeStyle = 'rgba(255,255,255,.8)'; for (const [r, o] of [[w + 7, 1], [w + 14, .5]]) { g.globalAlpha = a * o; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, sea, r, r * .42, 0, 0, 7); g.stroke(); }
      g.globalAlpha = a; g.fillStyle = '#fff'; g.fillRect(x - w - 5, y3 - 1.2, 2 * w + 12, 2.4); g.restore();
      this.now3.style.transform = `translate(${x + w + 7}px,${yn.toFixed(1)}px) translateY(-50%)`; this.mark3.style.transform = `translate(${x + w + 7}px,${my.toFixed(1)}px) translateY(-50%)`;
    }

    /* ---- hands on the map ---- */
    hit(x, y) { return this.chart.hit(this.items.values(), x, y); }
    pointer() {
      const cv = this.cv; let turn = null;
      cv.addEventListener('pointerdown', e => { this.skip(); const r = cv.getBoundingClientRect(), i = this.hit(e.clientX - r.left, e.clientY - r.top); if (i && this.kind === 'futures' && !S.play) return this.press(e, i.id); if (i && this.kind === 'people') { i.el.click(); return; } if (e.pointerType === 'touch') return; turn = { x: e.clientX, from: this.turnTo }; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', e => { if (turn) { this.byHand = true; this.turnTo = turn.from - (e.clientX - turn.x) * .006; this.refit(); this.turn = this.turnTo; this.kick(); return; } const r = cv.getBoundingClientRect(), i = this.hit(e.clientX - r.left, e.clientY - r.top); cv.style.cursor = i ? 'pointer' : 'grab'; this.items.forEach(k => k.el.classList.toggle('hot', k === i)); });
      cv.addEventListener('pointerleave', () => this.items.forEach(k => k.el.classList.remove('hot'))); const end = () => { turn = null; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
      addEventListener('pointermove', e => { const p = this.pull; if (!p || !p.on) return; const d = p.y - e.clientY; if (Math.abs(d) > 5) { p.moved = true; this.host.classList.add('pulling'); } if (p.moved) { p.lift = d > 0 ? 95 * (1 - Math.exp(-d / 130)) : 0; this.kick(); } });
      addEventListener('pointerup', () => { const p = this.pull; if (!p || !p.on) return; p.on = false; this.pull = null; this.host.classList.remove('pulling'); this.kick(); if (p.moved && p.lift > 12) { this.pulled = true; setTimeout(() => { this.pulled = false; }, 60); this.ask(p.id); } else if (p.canvas) this.items.get(p.id)?.el.click(); });
    }
    press(e, id) { if (S.play || e.button) return; this.pull = { id, y: e.clientY, lift: 0, on: true, moved: false, canvas: e.target === this.cv }; if (e.pointerType === 'touch' && e.target === this.cv) this.pull.on = true; }
    nudge(id) { this.pull = { id, lift: 60 }; this.kick(); setTimeout(() => { this.pull = null; this.kick(); this.ask(id); }, calm.matches ? 0 : 210); }
    ask(id) { S.tried.pull = true; open('ifs', { site: id }); }

    /* ---- one future after another ---- */
    play(lost = -1) {
      const v = vector(), key = lost < 0 ? 'any' : 'lost' + lost, got = need('futures', key, { count: 60, lost, from: 0, rank: 1 }, v); if (!got) { this.wantPlay = lost; return; }
      this.wantPlay = null; S.play = { list: got, i: 0, on: !calm.matches, lost, seen: 1 }; window.AIA.structure(true); this.update(); this.beat(); this.clear('.play');
    }
    /* on a phone, what opens at the foot of the screen first lets the page move up, so that it does not lie on the map */
    clear(what) { const e = $('#over ' + what); if (innerWidth >= 760 || !e) return; const over = this.host.getBoundingClientRect().bottom - e.getBoundingClientRect().top; if (over > 0) scrollBy({ top: over, behavior: calm.matches ? 'auto' : 'smooth' }); }
    beat() { clearTimeout(this.clock); if (S.play && S.play.on) this.clock = setTimeout(() => { if (!S.play) return; if (S.play.i + 1 >= S.play.list.length) { S.play.on = false; window.AIA.structure(true); return; } this.next(); this.beat(); }, 1250); }
    next() { const p = S.play; p.i = (p.i + 1) % p.list.length; p.seen = Math.max(p.seen, p.i + 1); this.update(); window.AIA.refresh($('#over')); }
    stop() { clearTimeout(this.clock); this.update(); }
    build() { if (calm.matches) return; this.intro = performance.now() + 60; this.chart.reveal = 0; this.host.classList.add('building'); this.kick(); }
    skip() { if (this.intro) this.intro = -1e9; }
  }
  Object.assign(window.AIA, { Stage, LOOKS, ring, isDark });
})();
