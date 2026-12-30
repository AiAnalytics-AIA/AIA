/* "What if…": one field instead of a menu.
 *
 * A typed sentence never changes a number by itself. It is turned into a command the screen already has
 * (move a lever, open a site, look through someone's eyes), and the person picks which one was meant.
 * Here a list of word stems does the reading; in the real product this is where AIVyzkumnik would.
 */
(function () {
  'use strict';
  const X = window.AIA, { S, T, h, icon, t, tp, $, clamp, lever, value, setTrial, clearTrial, go, ask, open, toast } = X, N = T.sites;
  const PART = [[/\b(o |na )?(desetin\w*|a tenth)/, 10], [/\b(petin\w*|a fifth)/, 20], [/\b(ctvrtin\w*|a quarter)/, 25], [/\b(tretin\w*|a third)/, 33], [/\b(polovin\w*|by half)/, 50]];
  const flat = s => PART.reduce((q, [r, x]) => q.replace(r, ` ${x} %`), s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u00a0\u202f]/g, ' ').replace(/\u2212/g, '-')).replace(/\s+/g, ' ').trim();

  /* the most telling word wins, so the general "Hanshin" comes last */
  const WORDS = [
    ['REN2', /\b(od|po|from|after)( roku| year)? ?2036|druh\w* prodlouz|second renewal/], ['REN', /prirazk|prodlouz|premium|renew/], ['SPOT', /\bspot/],
    ['offB', /kompenz|opatren|\burad|offset|authorit/], ['WAIT', /\bpock|odloz|odklad|\bceka|rozhod|\bwait|postpon|put(ting)? off|decid|decision/],
    ['PERMIT', /povolen|permit/], ['OVER', /prekroc|rozpoc|prodraz|investic|(levn|draz)\w+ stavb|stavb\w* (zlevn|zdraz|levn|draz)|overrun|budget|investment|(cheaper|dearer) building/], ['BUILD', /stavb|vystavb|stave|postav|najet|build|construct|start-?up/],
    ['MAINT', /udrzb|pojist|upkeep|insur|mainten/], ['WGROW', /rust mezd|mzdy rost|wage growth|wages grow/], ['MIX', /mzd|\bplat|wage|salar/], ['DEN', /energi|elektr|plyn|energy|power|\bgas/],
    ['GRANT', /pobidk|dotac|grant|incentive/], ['RAMP', /rozjezd|prvni\w* (6|sest)|first (6|six)|ramp/], ['GROW', /spotreb|\buse\b|demand/], ['P0', /hanshin|\bcen[auye]?\b|dodavatel|nakup|supplier|price|buying/]];
  const SITES = [/vrbic/, /lipov/, /kamen(ec|c)/, /wendel/, /lindena/, /eschf/, /odrzy/, /\bbor(y|u|ech|ach)\b/];
  const UP = /zdraz|draz|stoup|\brust|vzrost|\bvic|dele|delsi|dearer|more expensive|\brise|\brose|\bup\b|longer|more/, DOWN = /zlevn|levn|kles|sniz|\bmin|kratsi|rychle|cheap|drop|fell|fall|down|less|shorter|faster/;

  /* the first number in the sentence, forgiving about spaces, commas and units */
  function number(q) {
    if (/pul roku|half a year/.test(q)) return { x: 6 }; const m = q.match(/-?\d{1,3}(?:[ .,]\d{3})+(?!\d)|-?\d+(?:[.,]\d+)?/); if (!m) return /\brok\b|\ba year\b/.test(q) ? { x: 12 } : null;
    const grouped = /\d[ .,]\d{3}$/.test(m[0]), x = +(grouped ? m[0].replace(/[ .,]/g, '') : m[0].replace(',', '.')), rest = q.slice(m.index + m[0].length).trimStart();
    return { x: /^(let|rok|year)/.test(rest) ? x * 12 : x, pct: /^(%|proc|per ?cent)/.test(rest), by: /(^|\s)(o|by)$/.test(q.slice(0, m.index).trimEnd()) };
  }
  let end = false;                                 // the sentence asked for more than the lever can do
  function target(id, q) {
    end = false;
    const L = lever(id), n = number(q.replace(/(od|po|from|after|v roce|in)( roku| year)? ?20\d\d/, '')), now = L.now, sign = n && n.x < 0 ? 1 : DOWN.test(q) ? -1 : 1, fit = x => { end = x < L.min - L.step / 2 || x > L.max + L.step / 2; return clamp(Math.round((x - L.min) / L.step) * L.step + L.min, L.min, L.max); }, share = L.unit === 'pct' || L.unit === 'pct1';
    if (id === 'offB' && /neuloz|nechc|nechte|nepoz|zadn|\bbez\b|does not|doesn|didn|\bno\b|without/.test(q)) return 0;
    if (!n) return DOWN.test(q) ? L.lo ?? fit((now + L.min) / 2) : UP.test(q) ? L.hi ?? fit((now + L.max) / 2) : id === 'WAIT' ? 3 : null;   // a direction without a number: the end of the agreed range
    if (['REN', 'REN2', 'SPOT', 'OVER'].includes(id)) return fit((id === 'OVER' ? sign : 1) * Math.abs(n.x) / 100);   // these are already a share on top
    if (id === 'P0') return Math.abs(n.x) >= 500 ? fit(n.x) : fit(now * (1 + sign * n.x / 100));
    if (share) return fit(n.by ? now + sign * n.x / 100 : n.x / 100); if (L.unit === 'times') return fit(n.pct || n.x > 5 ? now * (1 + sign * n.x / 100) : n.x);
    return fit(n.by && id !== 'WAIT' ? now + sign * n.x : n.x);
  }
  const tryLever = (id, x) => { const L = lever(id); return { icon: 'sliders-horizontal', text: `${tp(L.name)}: ${T.fmt(x, L.unit)}`, sub: end ? t(`Dál páka nejde. Dnes ${T.fmt(L.now, L.unit)}.`, `The lever goes no further. Today ${T.fmt(L.now, L.unit)}.`) : t(`Dnes ${T.fmt(L.now, L.unit)}. Zkusit nanečisto.`, `Today ${T.fmt(L.now, L.unit)}. Try it without changing anything.`), run: () => { if (S.q === 5) ask(1); setTrial(id, x); } }; };
  const must = k => ({ icon: 'hand-grabbing', text: t(`Co by muselo platit, aby ${[0, 1, 6].includes(k) ? 'prošla' : k === 7 ? 'prošly' : k === 4 ? 'prošlo' : 'prošel'} ${N[k].n}`, `What would have to be true for ${N[k].n} to pass`), sub: t('Najde nejmenší změny, které stačí.', 'Finds the smallest changes that are enough.'), run: () => { if (S.q === 5) ask(1); X.stage.nudge(k); } });
  const card = k => ({ icon: 'map-pin', text: N[k].n, sub: t('Čtyři podmínky pravidla a rozdělení úspory.', 'The rule’s four conditions and the spread of the saving.'), run: () => { if (S.q === 5) ask(1); open('site', { site: k }); } });
  const backup = k => ({ icon: 'waves', text: t(`Kdo zastoupí ${N[k].a}, když prodělá`, `What stands in for ${N[k].n} when it loses`), sub: t('Otázka záloh.', 'The question of backups.'), run: () => { S.main = k; if (S.q === 4) { X.structure(true); X.refreshAll(); } else ask(4); } });
  const eyes = i => ({ icon: 'eye', text: t(`Jak to vidí ${tp(T.people[i])}`, `How the ${tp(T.people[i])} sees it`), sub: t('Mapa lokalit očima jednoho člověka.', 'The map of sites through one person’s eyes.'), run: () => { ask(5); S.flip = false; S.eyes = i; X.structure(true); X.refreshAll(); } });
  const DO = [
    [/dopis|\bopol|letter/, () => !S.done.letter && { icon: 'file-text', text: t('Co udělá dopis úřadu', 'What the authority’s letter does'), sub: t('Ukáže výsledek, nic nepřijme.', 'Shows the result, accepts nothing.'), run: () => X.TRY.letter() }],
    [/nesouhlas|shod|\bkdo s|agree|\blide|\btym|team|people/, () => ({ icon: 'users-three', text: t('Kdo se s kým shoduje', 'Who agrees with whom'), sub: t('Mapa dvanácti lidí.', 'The map of twelve people.'), run: () => { ask(5); S.eyes = -1; S.flip = true; X.structure(true); X.refreshAll(); } })],
    [/pust|budoucnost|prehra|play|future/, () => ({ icon: 'play', text: t('Pustit budoucnosti', 'Play the futures'), sub: t('Jednu po druhé na mapě.', 'One after another on the map.'), run: () => { if (S.q === 5) ask(1); X.stage.play(-1); } })],
    [/zprav|report/, () => ({ icon: 'file-text', text: t('Otevřít zprávu', 'Open the report'), run: () => go('report') })],
    [/predpoklad|vstup|assumption|input/, () => ({ icon: 'list-numbers', text: t('Všechny předpoklady', 'All assumptions'), run: () => go('inputs') })],
    [/jak cist|\bmap|how to read/, () => ({ icon: 'map-trifold', text: t('Jak číst mapu', 'How to read the map'), run: () => X.guideOpen() })],
    [/vrat|zpet|zrus|undo|reset|back/, () => X.exploring() && { icon: 'arrow-counter-clockwise', text: t('Vrátit schválenou verzi', 'Back to the approved version'), run: () => { clearTrial(); X.structure(true); } }]];

  function read(text) {
    const q = flat(text), out = []; if (!q) return [];
    const sites = SITES.map((r, k) => r.test(q) ? k : -1).filter(k => k >= 0), wants = /proc|\bjak\b|musel|proj|prosl|splni|uspe|vybra|vyhra|chosen|\bwin|\bwon|pass|why|how/.test(q), falls = /zaloh|nahrad|zastoup|vypad|prodel|backup|replac|fail|lose|lost/.test(q);
    if (!/dopis|letter/.test(q)) for (const [id, r] of WORDS) if (r.test(q) && T.levers[id] && !(sites.length && id === 'offB' && !/kompenz|offset|opatren/.test(q))) { const x = target(id, q); if (x != null) out.push(tryLever(id, x)); else if (id === 'P0') { const L = lever('P0'); out.push(tryLever('P0', L.lo), tryLever('P0', L.hi)); } if (out.length) break; }
    for (const k of sites) out.push(...(falls ? [backup(k), must(k)] : wants ? [must(k), card(k)] : [card(k), must(k), backup(k)]));
    T.people.forEach((p, i) => { if (S.approved.drop.includes(i)) return; const words = flat(tp(p)).split(' ').filter(w => w.length > 4 || /\d/.test(w)); if (words.length && words.every(w => q.includes(w.slice(0, Math.max(5, w.length - 2))) || (/\d/.test(w) && q.includes(w)))) out.push(eyes(i)); });
    for (const [r, f] of DO) if (r.test(q)) { const x = f(); if (x) out.push(x); }
    if (!out.length && q.length > 2) T.inputs.forEach(i => { if (T.levers[i.id] && flat(tp(i.name)).includes(q)) { const L = lever(i.id); out.push(tryLever(i.id, L.hi ?? L.max)); } });
    return out.slice(0, 5);
  }
  const EXAMPLES = () => [t('Hanshin zlevnil o 15 %', 'Hanshin got 15% cheaper'), t('stavba trvala 28 měsíců', 'building took 28 months'), t('rozhodnutí počkalo půl roku', 'the decision waited half a year'), t('měly projít Bory', 'Bory had to pass'), t('to viděl právník', 'the lawyer looked at it')];

  X.askPart = () => X.once($('#ask'), ['ask', T.lang].join(), () => {
    const box = h('ul', { id: 'ask-list', role: 'listbox', 'aria-label': t('Co tím myslíte', 'What you mean'), hidden: true }), field = h('input', { id: 'ask-field', type: 'text', role: 'combobox', autocomplete: 'off', spellcheck: 'false', 'aria-expanded': 'false', 'aria-controls': 'ask-list', 'aria-autocomplete': 'list', placeholder: t('Hanshin zlevnil o 15 %', 'Hanshin got 15% cheaper') }); let items = [], at = 0;
    const show = on => { box.hidden = !on; field.setAttribute('aria-expanded', String(on)); if (!on) field.removeAttribute('aria-activedescendant'); };
    const mark = i => { at = i; [...box.querySelectorAll('[role=option]')].forEach((e, j) => e.setAttribute('aria-selected', String(j === i))); if (items[i]) field.setAttribute('aria-activedescendant', 'ask-' + i); };
    const fill = () => {
      const q = field.value.trim(); items = q ? read(q) : EXAMPLES().map(s => ({ text: s, example: true, run: () => { field.value = s; fill(); field.focus(); } }));
      box.replaceChildren(...(!q ? [h('li.hint', { role: 'presentation' }, t('Třeba:', 'For example:'))] : []), ...items.map((x, i) => h('li' + (x.example ? '.eg' : ''), { id: 'ask-' + i, role: 'option', 'aria-selected': 'false', onpointerdown: e => e.preventDefault(), onclick: () => run(i), onpointermove: () => at !== i && mark(i) }, x.icon && icon(x.icon), h('span', h('b', x.text), x.sub && h('small', x.sub)))), ...(q && !items.length ? [h('li.hint', { role: 'presentation' }, q.length < 3 ? t('Pište dál…', 'Keep typing…') : t('Tomu prototyp nerozumí. Zkuste číslo, lokalitu nebo člověka z týmu.', 'The prototype does not understand that. Try a number, a site or someone from the team.'))] : []));
      show(true); mark(q ? 0 : -1);
    };
    const run = i => { const x = items[i]; if (!x) return; if (!x.example) { S.tried.ask = true; field.value = ''; show(false); field.blur(); } x.run(); };
    field.addEventListener('focus', fill); field.addEventListener('input', fill); field.addEventListener('blur', () => show(false));
    field.addEventListener('keydown', e => { const n = items.length; if (e.key === 'ArrowDown' && n) { e.preventDefault(); mark((at + 1) % n); } else if (e.key === 'ArrowUp' && n) { e.preventDefault(); mark((at - 1 + n) % n); } else if (e.key === 'Enter') { e.preventDefault(); if (at >= 0) run(at); } else if (e.key === 'Escape') { field.value = ''; field.blur(); } });
    return h('div.askbox', h('label', { for: 'ask-field' }, t('Co kdyby', 'What if')), field, h('kbd', { 'aria-hidden': true }, '/'), box);
  });
  addEventListener('keydown', e => { if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || S.view !== 'study' || /^(input|textarea|select)$/i.test(document.activeElement?.tagName)) return; e.preventDefault(); $('#ask-field')?.focus(); });
  X.readAsk = read;
})();
