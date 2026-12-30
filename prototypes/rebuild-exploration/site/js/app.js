/* The study: one state, one scenario, one kernel.
 *
 * Whatever a person does (drags a number, previews a proposal, accepts one) ends as one scenario vector.
 * The worker computes it, and everything on screen (sentence, table, map, report) reads the same result.
 */
(function () {
  'use strict';
  const A = window.AiaModel, T = window.AIA_TEXT, B = window.AIA_BASE, PEOPLE = window.AIA_PEOPLE, ICONS = window.AIA_ICONS;
  const t = (cs, en) => (T.lang ? en : T.glue(cs)), tp = p => (T.lang ? p[1] : T.glue(p[0])), $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
  T.lang = store.get('aia-lang') === 'en' ? 1 : 0;

  /* ------------------------------------------------------------------ small DOM helpers */
  let scope = null;
  function h(sel, props, ...kids) {
    const [tag, ...cls] = sel.split('.'), e = document.createElement(tag || 'div'); if (cls.length) e.className = cls.join(' ');
    if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) { kids.unshift(props); props = null; }
    for (const [k, v] of Object.entries(props || {})) { if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
    e.append(...kids.flat(9).filter(x => x != null && x !== false)); return e;
  }
  const svg = (w, hh, body, cls = '') => { const d = document.createElement('div'); d.innerHTML = `<svg class="${cls}" viewBox="0 0 ${w} ${hh}" aria-hidden="true">${body}</svg>`; return d.firstChild; };
  const icon = n => svg(256, 256, `<path d="${ICONS[n]}"/>`, 'ic');
  /* a part of the page that is rebuilt on structure changes and only refreshed on number changes */
  function mount(host, build) { const was = scope; scope = []; const kids = [build()].flat(9).filter(Boolean); host.replaceChildren(...kids); host._live = scope; scope = was; if (scope) scope.push(() => refresh(host)); refresh(host); }
  const refresh = host => { if (host && host._live) for (const f of host._live) f(); };
  const on = f => { scope.push(f); };
  const live = (fn, sel = 'span') => { const e = h(sel); on(() => { const s = fn(); if (e.textContent !== s) e.textContent = s; }); return e; };
  /* a number that rolls to its new value instead of jumping */
  function roll(e, x, f) {
    if (e._to === x && e._f === f.key) return; const from = e._at ?? x; e._to = x; e._f = f.key; cancelAnimationFrame(e._raf);
    if (calm.matches || document.hidden || from === x || S.drag) { e._at = x; e.textContent = f(x); return; }
    const t0 = performance.now(), go = now => { const p = clamp((now - t0) / 260, 0, 1), q = 1 - (1 - p) ** 3; e._at = p < 1 ? from + (x - from) * q : x; e.textContent = f(e._at); if (p < 1) e._raf = requestAnimationFrame(go); }; go(t0);
  }

  /* ------------------------------------------------------------------ state */
  const S = {
    view: 'study', q: 1, trial: {}, preview: null, panel: 'inbox', site: -1, metric: 'med', main: 6, eyes: -1, flip: false, tilt: 1, play: null, drag: null,
    approved: { in: {}, off: A.OFF.slice(), known: {}, fix: false, drop: [], states: {}, version: 3, log: [] }, done: {}, undo: null, tried: {}, seal: { print: B.print, version: 3 }, base: null, live: null };
  const PROPOSALS = {
    letter: { off: { 6: 0 }, known: { 6: 1 } }, price: { in: { P0: [1610, 1694, 1780] } }, scale: { fix: true }, conflict: { drop: [11] }, carbon: { states: { EUA0: 'ok' } } };
  const SMALL = ['price', 'scale', 'conflict', 'carbon'];

  const offSites = id => T.levers[id].off.filter(k => !S.approved.known[k]);
  const approvedMid = id => { const x = S.approved.in[id] ?? A.BASE[id]; return x[1]; };
  function lever(id) {
    const L = T.levers[id], I = T.input[id], range = L.off ? null : S.approved.in[id] ?? A.BASE[id];
    const now = L.off ? S.approved.off[offSites(id)[0]] : id === 'REN2' && range[1] < 0 ? approvedMid('REN') : id === 'OVER' && range[1] < -5 ? .17 : range[1];
    return { ...L, id, at: A.AT[id], off: L.off && offSites(id), name: L.name || I.name, unit: id === 'OVER' ? 'pct' : L.unit || I.unit, note: L.note, input: I, now, lo: range && range[0] < range[2] ? range[0] : null, hi: range && range[0] < range[2] ? range[2] : null };
  }
  const value = id => S.trial[id] ?? lever(id).now;
  function vector(trial = S.trial, preview = S.preview) {
    const inp = { ...S.approved.in }, off = S.approved.off.slice(), p = preview && PROPOSALS[preview];
    if (p) { Object.assign(inp, p.in); for (const k in p.off) off[k] = p.off[k]; }
    for (const [id, x] of Object.entries(trial)) { if (T.levers[id].off) { for (const k of offSites(id)) if (!(p && p.off && k in p.off)) off[k] = x; } else inp[id] = x; }
    return A.pack(inp, off);
  }
  const exploring = () => Object.keys(S.trial).length > 0 || !!S.preview;
  const row = (r, k) => A.site(r.res, k);
  const order = r => Array.from({ length: 8 }, (_, k) => k).sort((a, b) => r.res[b * 10] - r.res[a * 10]);
  const dry = r => order(r).filter(k => r.res[k * 10 + 3] > 0);     // the islands above water: cheaper than buying on average
  const floor = p => Math.floor(p * 100 + 1e-9), ceil = p => Math.ceil(p * 100 - 1e-9);   // counts out of 100 never contradict the rule

  /* ------------------------------------------------------------------ the worker: newest solve first, slower questions behind it */
  let worker = null, waiting = null, sent = 0, alive = false; const cache = new Map(), asked = new Set();
  const keyOf = v => Array.prototype.join.call(v);
  const BASEKEY = keyOf(A.pack());
  const unpack = o => ({ ...o, res: Float64Array.from(o.res), pos: Float64Array.from(o.pos), hgt: Float64Array.from(o.hgt) });
  S.base = S.live = { ...unpack(B.solve), key: BASEKEY };
  for (const [k, v] of Object.entries(B.tracks)) cache.set(`track|${k}|${BASEKEY}`, v);
  cache.set(`joint|${BASEKEY}`, B.joint); cache.set(`effects|${BASEKEY}`, B.effects); B.spread.forEach((s, k) => cache.set(`spread|${k}|${BASEKEY}`, s));
  for (const [k, v] of Object.entries(B.people)) cache.set('people|' + k, { ...v, pos: Float64Array.from(v.pos), hgt: Float64Array.from(v.hgt) });

  function start() {
    const bin = Uint8Array.from(atob(window.AIA_KERNEL), c => c.charCodeAt(0));
    try { worker = new Worker('js/worker.js'); } catch { return dead(); }
    worker.onerror = dead; worker.onmessage = e => {
      const m = e.data;
      if (m.kind === 'ready') { alive = true; document.body.classList.add('alive'); if (keyOf(vector()) !== S.live.key) solve(); refreshAll(); return; }
      if (m.kind === 'solve') {
        const k = waiting; waiting = null; S.ms = m.ms; const r = { res: m.res, pick: m.pick, pos: m.pos, hgt: m.hgt, gap: m.gap, fit: m.fit, key: k };
        cache.set('solve|' + k, r); if (k === keyOf(vector())) take(r); else solve(); return;
      }
      cache.set(m.key, m.value); if (m.done) asked.delete(m.key); later(refreshAll);
    };
    worker.postMessage({ kind: 'load', bytes: bin, people: PEOPLE });
  }
  function dead() { if (alive) return; document.body.classList.add('still'); refreshAll(); }
  function solve() {
    const v = vector(), k = keyOf(v); if (k === S.live.key) { take(S.live); return; }
    const known = cache.get('solve|' + k) || (k === BASEKEY && { ...unpack(B.solve), key: k }); if (known) { take(known); return; }
    if (waiting || !alive) return; waiting = k; worker.postMessage({ kind: 'solve', id: ++sent, v });
  }
  function take(r) { S.live = r; if (!exploring()) { S.base = r; const f = S.after; S.after = null; if (f) setTimeout(f); } refreshAll(); }
  /* the answer if it is known; otherwise ask for it and come back */
  function need(kind, id, msg, v = vector()) {
    const key = id === '' ? `${kind}|${keyOf(v)}` : `${kind}|${id}|${keyOf(v)}`; if (cache.has(key) && !asked.has(key)) return cache.get(key);
    if (!asked.has(key) && alive) { asked.add(key); worker.postMessage({ kind, key, v, ...msg }); } return cache.get(key);
  }
  /* a table of one's own: the newest replaces whatever still waits */
  const ownTable = how => { if (alive) worker.postMessage({ kind: 'table', key: 'own', rank: 0, how }); };
  let queued = 0; const later = f => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; f(); }); };
  function forget(prefix) { for (const k of [...asked]) if (k.startsWith(prefix)) { asked.delete(k); cache.delete(k); worker.postMessage({ kind: 'drop', key: k }); } }

  const stepsOf = L => Array.from({ length: Math.round((L.max - L.min) / L.step) + 1 }, (_, i) => +(L.min + i * L.step).toFixed(6));
  const coarse = (L, most = 41) => { const all = stepsOf(L); if (all.length <= most) return all; const j = Math.ceil(all.length / most); return all.filter((_, i) => i % j === 0); };
  const wire = L => ({ id: L.id, off: L.off || null, at: L.at });
  /* the same scenario with this one lever left out: where the rule's choice changes along it */
  function track(id) {
    const L = lever(id), { [id]: _, ...rest } = S.trial, v = vector(rest), w = v.slice(); if (!L.off) w.fill(0, L.at * 3, L.at * 3 + 3); else for (const k of L.off) w[144 + k] = 0;
    const base = keyOf(v) === BASEKEY, key = base ? `track|${id}|${BASEKEY}` : `track|${id}|${keyOf(w)}`;
    if (cache.has(key) && !asked.has(key)) return { L, values: coarse(L), hits: cache.get(key) };
    if (S.drag) return { L, values: coarse(L), hits: cache.get(key) || S['old' + id] || [] , stale: true };
    if (!asked.has(key) && alive) { forget(`track|${id}|`); asked.add(key); worker.postMessage({ kind: 'track', key, v, lever: wire(L), values: coarse(L), full: id === 'P0', rank: 3 }); }
    return { L, values: coarse(L), hits: cache.get(key) || [], stale: true };
  }

  /* ------------------------------------------------------------------ what people do */
  function setTrial(id, x) { const L = lever(id); x = clamp(+x.toFixed(6), L.min, L.max); if (Math.abs(x - L.now) < L.step / 2 && L.lo == null) delete S.trial[id]; else S.trial[id] = x; S.preview = null; stopPlay(); solve(); structure(); }
  function clearTrial() { S.trial = {}; S.preview = null; solve(); structure(); }
  function snapshot() { return JSON.parse(JSON.stringify({ approved: S.approved, done: S.done })); }
  function apply(id) { const p = PROPOSALS[id], a = S.approved; Object.assign(a.in, p.in); for (const k in p.off) a.off[k] = p.off[k]; Object.assign(a.known, p.known); if (p.fix) a.fix = true; if (p.drop) a.drop = [...new Set([...a.drop, ...p.drop])]; Object.assign(a.states, p.states); a.version = S.seal.version + 1; a.log.push({ id }); S.done[id] = 'yes'; }
  function accept(ids) {
    const before = snapshot(), was = S.base.pick; ids.forEach(apply); S.preview = null; S.trial = {}; S.undo = before; S.tried.letter ||= ids.includes('letter'); if (S.panel === 'people' && S.eyes === 11 && S.approved.drop.includes(11)) S.eyes = -1; structure(true);
    S.after = () => { const p = S.base.pick; toast(p !== was ? (p < 0 ? t('Přijato. Pravidlo teď nevybírá žádnou lokalitu.', 'Accepted. The rule now picks no site.') : t(`Přijato. Pravidlo teď vybírá ${T.sites[p].a}.`, `Accepted. The rule now picks ${T.sites[p].n}.`)) : t('Přijato. Verdikt zůstává.', 'Accepted. The verdict stays.'), t('Vrátit', 'Undo'), undo); };
    solve();
  }
  function undo() { if (!S.undo) return; Object.assign(S, S.undo); S.undo = null; S.trial = {}; S.preview = null; structure(true); solve(); toast(t('Vráceno zpět.', 'Undone.')); }
  function go(view) { S.view = view; if (view !== 'study') stopPlay(); const id = '#' + view; if (location.hash !== id) history.replaceState(null, '', id); structure(true); if (view === 'study') { stage.resize(); } else { const m = $('#' + view); m.scrollTop = 0; m.focus({ preventScroll: true }); } if (innerWidth < 1000) scrollTo(0, 0); }
  function ask(q) { if (S.q === q) return; S.q = q; S.called = false; stopPlay(); if (q !== 5) { S.eyes = -1; S.flip = false; } structure(true); }
  let opener = null;                                // where the keyboard goes back to when a card is closed
  function open(panel, extra = {}) { const e = document.activeElement; if (e && e !== document.body && !$('#panel').contains(e)) opener = e; Object.assign(S, extra); if (panel === 'inbox') { S.shut = false; S.called = true; } S.panel = panel; structure(); }
  /* on a wide screen the night's proposals step aside when the map itself is the answer; a click on "Proposals" calls them back.
   * While the film runs, every card steps aside and comes back after it */
  const card = () => innerWidth >= 1000 && (S.play || (S.panel === 'inbox' && !S.called && S.q > 2)) ? null : S.panel;
  function closePanel() { if (S.panel === 'inbox') S.shut = true; S.called = false; S.panel = !S.shut && Object.keys(PROPOSALS).some(p => !S.done[p]) ? 'inbox' : null; S.site = -1; S.preview = null; solve(); structure(); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); opener = null; }
  /* Escape takes back the last thing: the film, then the what-if, then the card */
  addEventListener('keydown', e => { if (e.key !== 'Escape' || e.defaultPrevented || S.view !== 'study' || /^(input|textarea|select)$/i.test(e.target.tagName)) return; if (S.play) { stopPlay(); structure(true); refreshAll(); } else if (S.help) { S.help = false; structure(true); } else if (exploring()) clearTrial(); else if (S.panel && S.panel !== 'inbox') closePanel(); });

  let toastTimer = 0;
  function toast(text, action, f) { const e = $('#toast'); e.replaceChildren(h('span', text), ...(action ? [h('button.plain', { onclick: () => { e.classList.remove('on'); f(); } }, action)] : [])); e.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('on'), 7000); }

  /* ------------------------------------------------------------------ the answers: a sentence is a list of words, levers and results */
  const inOf = (x, en) => () => t(T.ve(x), en);     // the little word before a number belongs to the number: v 75, ve 14
  const R = (k, m, x, f, en) => ({ res: [k, m], x, f, pre: en && inOf(x, en) }), V = id => ({ lever: id });
  const lead = s => ({ lead: s });                 // the short answer up front; the report leaves it out, its heading has already said it
  const fMio = x => T.mio(x), fInt = x => T.num(x); fMio.key = 'mio'; fInt.key = 'int';
  function verdict(r) {                             // the first question, for any result
    const top = order(r)[0], p = r.pick;
    if (p >= 0) { const s = row(r, p), n = T.sites[p]; return { sig: 'win' + p + (top !== p), parts: [lead(t(`${n.a}. `, `${n.n}. `)), t('Proti dalšímu nákupu ušetří ', 'Compared with buying on, it saves '), R(p, 'med', s.med, fMio), t(' a výroba začne včas ', ', and production starts on time '), R(p, 'ontime', floor(s.ontime), fInt, 'in '), t(' ze 100 budoucností.', ' of 100 futures.'), top !== p && t(` ${T.sites[top].n} šetří víc, ale nesplňuje pravidlo.`, ` ${T.sites[top].n} saves more but does not meet the rule.`)] }; }
    const s = row(r, top), n = T.sites[top]; if (s.med <= 0) return { sig: 'sunk', parts: [lead(t('Žádnou. ', 'None. ')), t('Za těchto předpokladů vyjde levněji dál nakupovat.', 'Under these assumptions it is cheaper to keep buying.')] };
    const head = [lead(t('Zatím žádnou. ', 'None yet. ')), t('Nejvíc ušetří ', '') + n.n + t(', ', ' saves the most, '), R(top, 'med', s.med, fMio), t(', ale ', ', but ')];
    if (s.ontime < .8) return { sig: 'late' + top, parts: [...head, t('včas začne vyrábět jen ', 'it starts on time '), R(top, 'ontime', floor(s.ontime), fInt, 'in only '), t(' ze 100 budoucností. Pravidlo chce 80.', ' of 100 futures. The rule asks for 80.')] };
    if (s.loss > .1) return { sig: 'loss' + top, parts: [...head, t('přes 20 mil. EUR prodělá ', 'it loses over EUR 20 million '), R(top, 'loss', ceil(s.loss), fInt, 'in '), t(' ze 100 budoucností. Pravidlo dovolí 10.', ' of 100 futures. The rule allows 10.')] };
    if (s.beat < .75) return { sig: 'beat' + top, parts: [...head, t('levnější než nákup je jen ', 'it beats buying '), R(top, 'beat', floor(s.beat), fInt, 'in only '), t(' ze 100 budoucností. Pravidlo chce 75.', ' of 100 futures. The rule asks for 75.')] };
    return { sig: 'inv' + top, parts: [...head, t('investice vychází na ', 'the investment comes to '), R(top, 'invest', s.invest, fMio), t('. Pravidlo dovolí 175.', '. The rule allows 175.')] };
  }
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + t(' a ', ' and ') + a[a.length - 1];
  function edge(id, side = -1) {                    // the furthest value, coming from one end, at which the rule still picks a site
    const { hits, values, stale } = track(id); if (!hits.length || (stale && hits.length < values.length)) return undefined; let last = null;
    const seq = side < 0 ? hits.map((x, i) => i) : hits.map((x, i) => hits.length - 1 - i); for (const i of seq) { if (hits[i].pick < 0) break; last = values[i]; } return last;
  }
  const scores = () => { const how = { fix: S.approved.fix || S.preview === 'scale', drop: S.preview === 'conflict' ? [11] : S.approved.drop }; return people(how); };
  function people(how) { const key = `people|${how.flip ? 'flip' : how.eyes >= 0 ? 'eye' + how.eyes : 'all'}|${how.fix ? 1 : 0}|${how.flip || how.eyes >= 0 ? '' : (how.drop || []).join()}`; if (cache.has(key)) return cache.get(key); if (!asked.has(key) && alive) { asked.add(key); worker.postMessage({ kind: 'people', rank: 1, key, how: { ...how, tests: !(how.eyes >= 0) } }); } return null; }
  /* the site that loses least often together with the main one */
  function backup(J = need('joint', '', { rank: 1 })) { const a = S.main; if (!J) return null; const b = T.sites.map((_, k) => k).filter(k => k !== a).sort((x, y) => J[a * 8 + x] - J[a * 8 + y])[0]; return { a, b, p: Math.round(J[a * 8 + b] * 100) }; }
  const ANSWERS = {
    1: () => verdict(S.live),
    2: () => {
      const known = S.approved.known[6], win = S.live.pick;
      if (known) { const e = edge('WAIT'); return { sig: 'letter' + (e == null) + win, parts: win < 0 ? [t('Na dopisu úřadu. Pro Odrzycu kompenzace nechce, jenže když se rozhodne ', 'On the authority’s letter. It asks for no offsets in Odrzyca, but if the decision comes '), V('WAIT'), t(', lokalita termín nestihne.', ', the site misses its date.')] : [t('Na dopisu úřadu: pro Odrzycu kompenzace nechce, a proto pravidlo vybírá. Teď rozhoduje čas. ', 'On the authority’s letter: it asks for no offsets in Odrzyca, so the rule can pick. What matters now is time. '), e != null && { txt: t(`Rozhodnutí smí počkat nejvýš ${T.months(e)}.`, `The decision can wait ${T.months(e)} at most.`) }] }; }
      const e = edge('offB'); return { sig: 'chance' + (e != null), parts: [t('Na jednom nepodloženém úsudku: šanci ', 'On one unsupported judgement: a '), V('offB'), t(', že úřad uloží kompenzační opatření.', ' chance that the authority imposes offset measures.'), e != null && { txt: t(` Do ${T.fmt(e, 'pct')} by pravidlo lokalitu vybralo.`, ` Up to ${T.fmt(e, 'pct')} the rule would pick a site.`) }] };
    },
    3: () => {
      const n = dry(S.live), P = value('P0'), near = () => { const { hits, values } = track('P0'); const i = values.findIndex(x => x >= 1295); return hits[i]; }, low = near();
      const tail = P > 1300 && low ? { txt: low.count === 0 ? t(` Při průměrné ceně roku 2025, ${T.fmt(1296, 'eurt')}, by prodělaly všechny.`, ` At the average price of 2025, ${T.fmt(1296, 'eurt')}, all of them would lose.`) : t(` Při průměrné ceně roku 2025, ${T.fmt(1296, 'eurt')}, by ${low.count === 1 ? 'ušetřila jen jedna' : low.count < 5 ? `ušetřily jen ${low.count}` : `ušetřilo jen ${low.count}`}.`, ` At the average price of 2025, ${T.fmt(1296, 'eurt')}, only ${low.count === 1 ? 'one' : low.count} would save.`) } : null;
      if (n.length === 8) return { sig: 'all' + !!tail, parts: [lead(t('Ano, ', 'Yes, ')), t('v průměru ušetří všech osm lokalit. Stojí to ale na ceně Hanshinu, ', 'all eight sites save money on average. But it rests on the Hanshin price, '), V('P0'), '.', tail] };
      if (n.length === 0) return { sig: 'nobody', parts: [lead(t('Ne. ', 'No. ')), t('Při ceně Hanshinu ', 'At a Hanshin price of '), V('P0'), t(' prodělají všechny lokality a nákup vyjde levněji.', ' every site loses and buying is cheaper.')] };
      return { sig: 'some' + n.length + n.join('') + !!tail, parts: [lead(t('Jen někde. ', 'Only in places. ')), t('Při ceně Hanshinu ', 'At a Hanshin price of '), V('P0'), t(' ušetří ', ' '), n.length < 4 ? list(n.map(k => T.sites[k].n)) : t(`${n.length} z osmi lokalit`, `${n.length} of the eight sites`), t('.', n.length === 1 ? ' saves money.' : ' save money.'), tail] };
    },
    4: () => {
      const B = backup(), n = T.sites; if (!B) return { sig: 'wait4', parts: [t('Počítám…', 'Working it out…')] }; const { a, b, p } = B;
      return { sig: 'back' + a + b + (p >= 50), parts: [lead(p >= 50 ? t('Ne. ', 'No. ') : t('Jen zčásti. ', 'Only partly. ')), t(`Když prodělá ${n[a].n}, prodělá `, `When ${n[a].n} loses, so does its best possible backup, ${n[b].n}, `), { pair: b, x: p, f: fInt, pre: inOf(p, 'in ') }, t(` ze 100 takových případů i ${n[b].n}, její nejlepší možná záloha.`, ' of 100 such cases.').replace('její', a === 7 ? 'jejich' : [2, 3, 4, 5].includes(a) ? 'jeho' : 'její'), t(' Levný nákup je potopa: zaplaví všechny ostrovy najednou.', ' Cheap buying is a flood: it covers every island at once.')] };
    },
    5: () => {
      const D = scores(); if (!D) return { sig: 'wait5', parts: [t('Počítám…', 'Working it out…')] };
      if (S.eyes >= 0) { const E = people({ eyes: S.eyes, fix: S.approved.fix || S.preview === 'scale' }), H = (E || D).hgt, o = [...H.keys()].sort((a, b) => H[b] - H[a]); return { sig: 'eye' + S.eyes + o[0] + o[7], parts: [t(`Takhle to vidí ${tp(T.people[S.eyes])}. Nejvýš dává ${T.sites[o[0]].a}, nejníž ${T.sites[o[7]].a}.`, `This is how the ${tp(T.people[S.eyes])} sees it. ${T.sites[o[0]].n} comes out highest, ${T.sites[o[7]].n} lowest.`)] }; }
      const o = [...D.hgt.keys()].sort((a, b) => D.hgt[b] - D.hgt[a]), m = order(S.live)[0], who = S.approved.drop.length ? t('Jedenáct lidí', 'Eleven people') : t('Dvanáct lidí', 'Twelve people'), n = T.sites, bad = !S.approved.fix, kon = !S.approved.drop.length;
      const head = t(`${who} dává nejvýš ${n[o[0]].a} a ${n[o[1]].a}, model ${n[m].a}. `, `${who} put ${n[o[0]].n} and ${n[o[1]].n} on top, the model puts ${n[m].n}. `);
      const rest = bad && kon ? t('Dva hlasy vybočují: technolog 2 vyplnil stupnici obráceně a externí konzultant přidává lokalitám své agentury.', 'Two voices stand out: technologist 2 used the scale upside down, and the outside consultant favours the sites of their own agency.') : bad ? t('Jeden hlas vybočuje: technolog 2 vyplnil stupnici obráceně.', 'One voice stands out: technologist 2 used the scale upside down.') : kon ? t('Jeden hlas vybočuje: externí konzultant přidává lokalitám své agentury.', 'One voice stands out: the outside consultant favours the sites of their own agency.') : t('Lidé hodnotili šest věcí, model počítá jen úsporu proti nákupu.', 'People scored six things; the model only counts the saving against buying.');
      return { sig: 'people' + o[0] + o[1] + m + bad + kon, parts: [lead(t('Ne úplně. ', 'Not quite. ')), head, rest] };
    } };
  const QUESTIONS = { 1: ['Kterou lokalitu vybere pravidlo?', 'Which site does the rule pick?'], 2: ['Na čem ten výsledek stojí?', 'What does that result hang on?'], 3: ['Vyplatí se vůbec stavět?', 'Is building worth it at all?'], 4: ['Je některá lokalita zálohou jiné?', 'Is any site a backup for another?'], 5: ['Vidí to lidé stejně jako model?', 'Do people see it the way the model does?'] };
  const SHORT = {
    1: () => S.live.pick < 0 ? t('Zatím žádnou', 'None yet') : t(T.sites[S.live.pick].a, T.sites[S.live.pick].n),
    2: () => S.approved.known[6] ? t('Na dopisu úřadu a na čase', 'On the authority’s letter and on time') : t('Na šanci, že úřad uloží kompenzace', 'On the chance that offsets are imposed'),
    3: () => { const n = dry(S.live).length; return n === 8 ? t(`Ano, při ceně ${T.fmt(value('P0'), 'eurt')}`, `Yes, at ${T.fmt(value('P0'), 'eurt')}`) : n ? t(`Jen ${T.ve(n)}${n} z osmi lokalit`, `Only at ${n} of the eight sites`) : t('Ne, nákup vyjde levněji', 'No, buying is cheaper'); },
    4: () => { const B = backup(cache.get('joint|' + S.base.key) || cache.get('joint|' + BASEKEY)); return B.p >= 50 ? t('Ne, prodělají spolu', 'No, they lose together') : t('Jen zčásti', 'Only partly'); }, 5: () => t('Ne úplně', 'Not quite') };

  function sentence(q) {                            // builds the answer once per shape, then only rolls its numbers
    const p = h('p.answer'); let sig = null, els = [];
    on(() => {
      const a = ANSWERS[q](), parts = a.parts.filter(Boolean);
      if (a.sig !== sig) {
        sig = a.sig; const back = p.contains(document.activeElement) && document.activeElement.dataset.k, out = []; els = parts.map(word);
        els.forEach((e, i) => { const x = parts[i], next = parts[i + 1], cut = typeof x === 'object' && !x.lead && typeof next === 'string' && /^[.,;:]/.test(next); if (cut) { els[i + 1].textContent = next.slice(1); e = h('span.nb', e, next[0]); } out.push(e); });   // a number keeps the full stop or comma that follows it
        p.replaceChildren(...out); if (back) p.querySelector(`[data-k="${back}"]`)?.focus();
      }
      parts.forEach((x, i) => { const e = els[i]; if (x.txt) e.textContent = x.txt; else if (x.lever) paintLever(e, x.lever); else if (x.f) { const b = e.num || e; if (x.pre && e.firstChild.data !== x.pre()) e.firstChild.data = x.pre(); roll(b.lastChild || b, x.x, x.f); } });
    });
    return p;
  }
  function word(x) {
    if (x.pre) { const num = word({ ...x, pre: null }), e = h('span.nb', x.pre(), num); e.num = num; return e; }
    if (typeof x === 'string') return document.createTextNode(x); if (x.lead) return document.createTextNode(x.lead); if (x.txt) return h('span', x.txt);
    if (x.lever) { const id = x.lever, L = lever(id); return h('span.lever-word', { role: 'slider', tabindex: 0, 'data-k': id, 'data-lever': id, 'aria-label': tp(L.name), 'aria-valuemin': L.min, 'aria-valuemax': L.max, title: t('Táhněte do stran nebo použijte šipky', 'Drag sideways or use the arrow keys'), onpointerdown: e => grab(e, id), onkeydown: e => nudge(e, id) }, h('span'), icon('arrows-horizontal')); }
    if ('pair' in x) return h('span.num', h('span'));
    return h('button.num', { 'data-k': x.res.join('-'), title: t('Odkud to číslo je', 'Where this number comes from'), onclick: () => open('trace', { site: x.res[0], metric: x.res[1] }) }, h('span'));
  }
  function paintLever(e, id) { const L = lever(id), x = value(id), s = T.fmt(x, L.unit); e.setAttribute('aria-valuenow', x); e.setAttribute('aria-valuetext', s); if (e.firstChild.textContent !== s) e.firstChild.textContent = s; }
  function grab(e, id) { if (e.button) return; e.preventDefault(); const L = lever(id), wide = Math.min(420, innerWidth * .7), n = (L.max - L.min) / L.step; S.drag = { id, x: e.clientX, from: value(id), per: Math.max(2, wide / n), L }; e.currentTarget.focus({ preventScroll: true }); document.body.classList.add('dragging'); }
  addEventListener('pointermove', e => { const d = S.drag; if (!d || !d.L) return; const x = d.from + Math.round((e.clientX - d.x) / d.per) * d.L.step; if (Math.abs(x - value(d.id)) > d.L.step / 3) setTrial(d.id, x); });
  const letGo = () => { if (!S.drag) return; S.drag = null; document.body.classList.remove('dragging'); refreshAll(); };
  addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
  function nudge(e, id) { const L = lever(id), k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (k) { e.preventDefault(); setTrial(id, value(id) + k * L.step); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); setTrial(id, e.key === 'Home' ? L.min : L.max); } else if (e.key === 'Escape') clearTrial(); }

  window.AIA = { S, T, A, B, PEOPLE, PROPOSALS, SMALL, h, svg, icon, mount, refresh, on, live, roll, t, tp, $, calm, clamp, store, lever, value, vector, exploring, row, order, dry, floor, ceil, cache, need, ownTable, people, scores, track, edge, verdict, sentence, QUESTIONS, SHORT, ANSWERS, setTrial, clearTrial, accept, undo, go, ask, open, card, closePanel, toast, solve, start, wire, forget, keyOf, BASEKEY, list, fMio, fInt, later, isAlive: () => alive, isAsked: k => asked.has(k) };
  let stage, parts = [];
  window.AIA.boot = (st, ps) => { stage = st; parts = ps; };
  const refreshAll = window.AIA.refreshAll = () => { refresh($('#top')); if (S.view === 'study') { refresh($('#questions')); refresh($('#panel')); refresh($('#over')); stage && stage.update(); } else refresh($('#' + S.view)); };
  const structure = window.AIA.structure = force => { document.body.classList.toggle('trial-on', exploring()); parts.forEach(p => p(force)); if (stage && S.view === 'study') stage.update(); };
  function stopPlay() { if (S.play) { S.play = null; stage && stage.stop(); } }
  window.AIA.stopPlay = stopPlay;
})();
