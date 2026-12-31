/* Another table on the same engine: firms seen by their customers, or whatever a person types or pastes in.
 * The kernel lays the columns out and tries 400 shuffled copies. A table that does no better than chance gets no distances. */
(function () {
  'use strict';
  const X = window.AIA, { T, B, h, svg, icon, mount, on, t, tp, clamp, calm, cache, toast } = X;
  const CLEAR = 4, LIMIT = 20;                                            // of 400 shuffled tables: this many may fit as well before the distances are only a hint, and before they are not drawn at all
  const LEAST = [5, 4], MOST = [12, 60], FEW = 7;                         // columns and rows a table needs, and has room for; below seven columns even a real pattern often looks like chance
  const name = x => Array.isArray(x) ? tp(x) : x, write = x => x == null ? '' : T.lang ? String(x) : String(x).replace('.', ',');
  /* a number the way people write it: 7,5 or 7.5, 1 200, 12 %; anything else is a missing mark */
  function number(s) {
    let x = String(s).replace(/[\s\u00a0\u202f%]/g, '').replace(/^[\u2212\u2013]/, '-'); if (x.includes(',') && x.includes('.')) x = x.lastIndexOf(',') > x.lastIndexOf('.') ? x.replace(/\./g, '').replace(',', '.') : x.replace(/,/g, ''); else x = x.replace(',', '.');
    return x === '' || !Number.isFinite(+x) ? null : +x;
  }
  /* a table copied from a spreadsheet, or a CSV: names on top and on the left if there are any, numbers inside */
  function parse(text) {
    const lines = text.replace(/\r/g, '').split('\n').filter(l => l.trim()), sep = ['\t', ';', '|'].find(s => lines.some(l => l.includes(s))) || (lines.length > 1 && lines.every(l => l.split(',').length === lines[0].split(',').length && l.includes(',')) ? ',' : /\s+/);
    let G = lines.map(l => (sep instanceof RegExp ? l.trim() : l).split(sep).map(x => x.trim().replace(/^"(.*)"$/, '$1'))); const wide = Math.max(0, ...G.map(r => r.length)); G = G.map(r => [...r, ...Array(wide - r.length).fill('')]);
    const words = a => a.filter(x => x !== '' && number(x) == null).length, full = a => a.filter(x => x !== '').length, top = G.length > 1 && (words(G[0].slice(1)) * 2 > full(G[0].slice(1)) || (G[0][0] === '' && full(G[0]) > 0)), body = G.slice(top ? 1 : 0), side = body.length > 0 && words(body.map(r => r[0])) * 2 > body.length;
    let cols = Array.from({ length: wide - (side ? 1 : 0) }, (_, k) => (top && G[0][k + (side ? 1 : 0)]) || t(`Sloupec ${k + 1}`, `Column ${k + 1}`)), rows = body.map((r, i) => (side && r[0]) || t(`Řádek ${i + 1}`, `Row ${i + 1}`)), cells = body.map(r => r.slice(side ? 1 : 0).map(number));
    const keepC = cols.map((_, k) => cells.filter(r => r[k] != null).length * 2 >= cells.length && cells.length > 0); cols = cols.filter((_, k) => keepC[k]); cells = cells.map(r => r.filter((_, k) => keepC[k])); const keepR = cells.map(r => r.filter(x => x != null).length > 1); rows = rows.filter((_, i) => keepR[i]); cells = cells.filter((_, i) => keepR[i]);
    if (!cells.length || !cols.length) return { fault: t('Nenašel jsem žádná čísla. Zkopírujte celou tabulku i s nimi.', 'No numbers found. Copy the whole table, numbers included.') };
    if (cols.length < LEAST[0]) return { fault: t(`Mapa potřebuje aspoň ${LEAST[0]} sloupců s čísly, tady ${cols.length > 1 ? 'jsou' : 'je'} ${cols.length}.`, `The map needs at least ${LEAST[0]} columns of numbers; here there ${cols.length > 1 ? 'are' : 'is'} ${cols.length}.`) };
    if (cells.length < LEAST[1]) return { fault: t(`Mapa potřebuje aspoň ${LEAST[1]} řádky s čísly, tady ${cells.length > 1 ? 'jsou' : 'je'} ${cells.length}.`, `The map needs at least ${LEAST[1]} rows of numbers; here there ${cells.length > 1 ? 'are' : 'is'} ${cells.length}.`) };
    const left = [cols.length - MOST[0], cells.length - MOST[1]]; cols = cols.slice(0, MOST[0]); rows = rows.slice(0, MOST[1]); cells = cells.slice(0, MOST[1]).map(r => r.slice(0, MOST[0]));
    const all = cells.flat().filter(x => x != null), a = Math.min(...all), b = Math.max(...all); if (a === b) return { fault: t('Všechna čísla jsou stejná, není co kreslit.', 'All the numbers are the same; there is nothing to draw.') };
    const [lo, hi] = a >= 1 && b <= 5 ? [1, 5] : a >= 1 && b <= 10 ? [1, 10] : a >= 0 && b <= 10 ? [0, 10] : a >= 0 && b <= 100 ? [0, 100] : [a, b];   // the scale the numbers seem to be on
    return { cols, rows, cells, lo, hi, step: hi - lo <= 10 ? 1 : +((hi - lo) / 20).toPrecision(1), as: 'own', left };
  }
  /* two columns with the same marks would stand in one spot; they are set side by side, so that both names can be read */
  function apart(P, least = .13) { for (let n = 0; n < 40; n++) { let calmNow = true; for (let i = 0; i < P.length; i++) for (let j = 0; j < i; j++) { const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y, d = Math.hypot(dx, dy); if (d >= least) continue; calmNow = false; const a = d > 1e-6 ? Math.atan2(dy, dx) : i * 2.4 + j, u = (least - d) / 2 + 1e-4; P[i].x += u * Math.cos(a); P[i].y += u * Math.sin(a); P[j].x -= u * Math.cos(a); P[j].y -= u * Math.sin(a); } if (calmNow) break; } return P; }

  const example = () => ({ cols: T.lab.cols.slice(), rows: T.lab.rows.slice(), cells: T.lab.cells.map(r => r.slice()), lo: 1, hi: 10, step: 1, as: '' });
  let D = example(), result = B.table, version = 0, picked = 0, at = [0, 0], pasting = false;
  function solve() { version++; if (!D.as) { result = B.table; X.refreshAll(); return; } X.ownTable({ cells: D.cells, lo: D.low ? D.hi : D.lo, hi: D.low ? D.lo : D.hi, n: version, from: result.pos }); }
  const share = x => { const s = (x - D.lo) / (D.hi - D.lo); return D.low ? 1 - s : s; };

  X.labPart = () => {
    const side = h('div.marks-side'), pond = h('div.pond'), say = h('p.say', { 'aria-live': 'polite' }), key = h('p.key'), verdict = h('b'), count = h('span'), dots = chance(), box = h('div.lab', side, h('div.sea', key, pond, say, h('div.luck', dots.el, h('p', verdict, count))));
    const map = new X.LittleMap(pond, { head: 40, t: 6, b: 10, onpick: k => { picked = k; paint(); }, onover: k => hot(k, true) }); let sig = '';
    const cell = (r, c) => side.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    /* pointing at a column lights its island, pointing at an island lights its column */
    const hot = (k, fromMap) => { if (!fromMap) map.hot(k); side.querySelectorAll('.hot').forEach(e => e.classList.remove('hot')); if (k != null && k >= 0) side.querySelectorAll(`[data-c="${k}"]`).forEach(e => e.parentElement.classList.add('hot')); };

    function paint() {
      const got = cache.get('own'), m = D.cols.length; if (D.as && got && got.n === version) result = got; else if (!D.as) result = B.table; if (result.hgt.length !== m) return;   // the new table is still on its way
      const s = [T.lang, picked, D.low, version, result === B.table || result.n, ...D.cols.map(name)].join('|'); if (s === sig) return; sig = s; if (picked >= m) picked = 0;
      const { pos, hgt, gap, chance: [as] } = result, flat = Math.max(...gap) < 3, quiet = flat || as > LIMIT, G = k => gap[picked * m + k], others = D.cols.map((_, k) => k).filter(k => k !== picked).sort((a, b) => G(a) - G(b)), n = k => name(D.cols[k]) || t(`sloupec ${k + 1}`, `column ${k + 1}`), near = others[0], far = others[m - 2], own = D.as === 'own' || D.keep?.as === 'own', you = k => /^(vy|you)$/i.test(n(k).trim());
      const P = apart(Array.from(hgt, (v, k) => ({ id: k, name: n(k), sel: k === picked && !quiet, x: pos[2 * k], y: pos[2 * k + 1], v: (v - 50) * 5 }))); map.link = quiet ? null : [picked, near]; map.show(quiet ? P.sort((a, b) => b.v - a.v) : P, quiet);
      const d = T.num(G(near) / 100 * (D.hi - D.lo), D.hi - D.lo > 20 ? 0 : 1);
      say.textContent = flat ? t('Sloupce se skoro neliší, není co kreslit.', 'The columns hardly differ; there is nothing to draw.') : quiet ? m < FEW && !D.keep ? t(`Tady mapa mlčí. Na ${m} sloupcích se vzor od náhody skoro nepozná, zkuste jich aspoň ${FEW}.`, `Here the map stays silent. With ${m} columns a pattern can hardly be told from chance; try at least ${FEW}.`) : t('Tady mapa mlčí. Vzdálenosti by byly náhoda, a tak ostrovy stojí jen v řadě podle průměru.', 'Here the map stays silent. Distances would be chance, so the islands only stand in line by their average.')
        : (you(picked) ? t(`Nejblíž vám stojí ${n(near)}`, `Closest to you is ${n(near)}`) : (own ? t(`Nejblíž ke sloupci ${n(picked)} `, '') : t(`Nejblíž k firmě ${n(picked)} `, '')) + (you(near) ? t('stojíte vy', `You are closest to ${n(picked)}`) : t(`stojí ${n(near)}`, `Closest to ${n(picked)} is ${n(near)}`)))
          + (own ? t(`: čísla se liší v průměru o ${d}. `, `: the numbers differ by ${d} on average. `) : t(`: známky se liší v průměru o ${d}. `, `: the marks differ by ${d} on average. `)) + (you(far) ? t('Nejdál jste vy.', 'You are furthest.') : t(`Nejdál je ${n(far)}.`, `${n(far)} is furthest.`));
      key.textContent = t(`Výška je průměr sloupce, hladina střed stupnice (${write((D.lo + D.hi) / 2)}).`, `Height is the column’s average, the water is the middle of the scale (${write((D.lo + D.hi) / 2)}).`);
      dots.show(as); verdict.textContent = as > LIMIT ? t('Zkouška náhody: neprošla.', 'Test against chance: failed.') : as > CLEAR ? t('Zkouška náhody: prošla těsně.', 'Test against chance: only just passed.') : t('Zkouška náhody: prošla.', 'Test against chance: passed.');
      const same = as ? t(as === 1 ? 'Ze 400 zamíchaných tabulek sedí stejně dobře jediná' : `Ze 400 zamíchaných tabulek jich ${as} sedí stejně dobře`, `Of 400 shuffled tables ${as} fit${as === 1 ? 's' : ''} as well`) : t('Ze 400 zamíchaných tabulek nesedí stejně dobře žádná', 'Of 400 shuffled tables none fits as well');
      count.textContent = ' ' + same + (as > LIMIT ? t(`. Smí jich být nejvýš ${LIMIT}.`, `. The limit is ${LIMIT}.`) : as > CLEAR ? t(', vzdálenosti berte jen jako náznak.', ', so take the distances only as a hint.') : t(', vzdálenosti se smějí číst.', ', so the distances may be read.'));
    }

    /* the table: one stop for the Tab key, arrows walk it like a spreadsheet, a number can be typed, nudged with + and −, or dragged sideways */
    function grid() {
      const wide = D.cols.length, field = (r, c, value, label) => h('input', { 'data-r': r, 'data-c': c, value, title: r < 0 || c < 0 ? value : null, 'aria-label': label, tabindex: r === at[0] && c === at[1] ? 0 : -1, inputmode: r < 0 || c < 0 ? 'text' : 'decimal', autocomplete: 'off', spellcheck: 'false' });
      const shade = (td, x) => { td.classList.toggle('gone', x == null); td.style.setProperty('--m', x == null ? 0 : Math.round(clamp(share(x), 0, 1) * 100)); };
      const table = h('table.marks', { role: 'grid', 'aria-label': t('Známky', 'Marks') }, h('thead', h('tr', h('td'), D.cols.map((x, c) => h('th', { scope: 'col' }, field(-1, c, name(x), t(`Jméno sloupce ${c + 1}`, `Name of column ${c + 1}`)))))),
        h('tbody', D.cells.map((row, r) => h('tr', h('th', { scope: 'row' }, field(r, -1, name(D.rows[r]), t(`Jméno řádku ${r + 1}`, `Name of row ${r + 1}`))), row.map((x, c) => { const td = h('td', field(r, c, write(x), `${name(D.rows[r])}, ${name(D.cols[c])}`)); shade(td, x); return td; })))));
      const spot = i => [+i.dataset.r, +i.dataset.c], isMark = i => i.dataset.r >= 0 && i.dataset.c >= 0, able = () => X.isAlive(); let drag = null;
      const put = (i, x) => { const [r, c] = spot(i); D.cells[r][c] = x; shade(i.parentElement, x); if (!D.as) D.as = 'edited'; solve(); buttons(); };
      const nudge = (i, n) => { const [r, c] = spot(i), x = clamp(+((D.cells[r][c] ?? (D.lo + D.hi) / 2) + n * D.step).toFixed(6), D.lo, D.hi); i.value = write(x); put(i, x); };
      table.addEventListener('focusin', e => { const i = e.target, [r, c] = spot(i); cell(...at)?.setAttribute('tabindex', -1); at = [r, c]; i.setAttribute('tabindex', 0); i.select(); hot(c); if (r < 0 && picked !== c) { picked = c; paint(); } });
      table.addEventListener('focusout', e => { const i = e.target; hot(null); if (isMark(i)) { const [r, c] = spot(i); i.value = write(D.cells[r][c]); } });
      table.addEventListener('input', e => { const i = e.target, [r, c] = spot(i); if (isMark(i)) { const x = number(i.value); put(i, x == null ? null : clamp(x, D.lo, D.hi)); return; } if (r < 0) D.cols[c] = i.value; else D.rows[r] = i.value; if (!D.as) { D.as = 'edited'; result = { ...B.table, n: ++version }; cache.set('own', result); } i.title = i.value; buttons(); paint(); });
      table.addEventListener('keydown', e => {
        const i = e.target, [r, c] = spot(i), end = i.selectionStart === i.value.length, start = i.selectionEnd === 0, go = { ArrowUp: [-1, 0], ArrowDown: [1, 0], Enter: [e.shiftKey ? -1 : 1, 0], ArrowLeft: (isMark(i) || start) && [0, -1], ArrowRight: (isMark(i) || end) && [0, 1] }[e.key];
        if (go) { const to = cell(r + go[0], c + go[1]); if (to) { e.preventDefault(); to.focus(); } } else if (isMark(i) && able() && ['+', '-', 'PageUp', 'PageDown'].includes(e.key) && !(e.key === '-' && D.lo < 0)) { e.preventDefault(); nudge(i, e.key === '+' || e.key === 'PageUp' ? 1 : -1); i.select(); }
      });
      table.addEventListener('pointerdown', e => { const i = e.target.closest('input'); if (i && isMark(i) && e.pointerType === 'mouse' && !e.button && able()) { const [r, c] = spot(i); drag = { i, x: e.clientX, from: D.cells[r][c] ?? (D.lo + D.hi) / 2, on: false }; table.setPointerCapture(e.pointerId); } });
      table.addEventListener('mousedown', e => { if (drag) e.preventDefault(); });
      table.addEventListener('pointermove', e => {
        if (!drag) { const i = e.pointerType === 'mouse' && e.target.closest('input'); hot(i ? +i.dataset.c : null); return; } const far = e.clientX - drag.x; if (!drag.on && Math.abs(far) < 5) return; if (!drag.on) { drag.on = true; document.body.classList.add('dragging'); }
        const x = clamp(+(drag.from + Math.round(far / Math.max(5, 130 * D.step / (D.hi - D.lo))) * D.step).toFixed(6), D.lo, D.hi), [r, c] = spot(drag.i); if (x !== D.cells[r][c]) { drag.i.value = write(x); put(drag.i, x); }
      });
      const drop = () => { if (!drag) return; const { i, on: moved } = drag; drag = null; document.body.classList.remove('dragging'); if (!moved) i.focus(); }; table.addEventListener('pointerup', drop); table.addEventListener('pointercancel', drop); table.addEventListener('pointerleave', () => { if (!drag) hot(document.activeElement?.dataset?.c && table.contains(document.activeElement) ? +document.activeElement.dataset.c : null); });
      table.addEventListener('paste', e => { const s = e.clipboardData?.getData('text') || ''; if (/[\t\n]/.test(s.trim())) { e.preventDefault(); take(s); } });
      on(() => { const y = !able(); if (table._shut !== y) { table._shut = y; table.querySelectorAll('input').forEach(i => { i.readOnly = y; }); } });
      const row = h('div.row'); let was = '';
      function buttons() {
        const now = [D.as, !!D.keep, able()].join(); if (now === was) return; was = now; if (!able()) { row.replaceChildren(h('p.note', t('Výpočet se tu nespustil, tabulku jde jen prohlížet.', 'The calculation did not start here, so the table can only be read.'))); return; }
        const own = D.as === 'own' || D.keep?.as === 'own', press = (f, on, ic, a) => h('button.btn', { onclick: f, 'aria-pressed': on == null ? null : String(on) }, icon(ic), a), back = row.contains(document.activeElement) ? [...row.children].indexOf(document.activeElement) : -1;
        row.replaceChildren(...[!own && press(() => flip('bet'), D.as === 'bet', 'trend-up', t('Vsadit na firmy', 'Bet on businesses')), press(() => flip('mixed'), D.as === 'mixed', 'shuffle', t('Zamíchat známky', 'Shuffle the marks')), press(() => { pasting = true; redraw(); side.querySelector('textarea').focus(); }, null, 'clipboard-text', t('Vložit vlastní tabulku', 'Paste your own table')), D.as && !['bet', 'mixed'].includes(D.as) && press(() => { D = example(); picked = 0; solve(); redraw(); }, null, 'arrow-counter-clockwise', t('Zpět na příklad', 'Back to the example'))].filter(Boolean)); if (back >= 0) row.children[Math.min(back, row.children.length - 1)].focus();
      }
      on(buttons);
      const low = D.as === 'own' && h('label.tick', h('input', { type: 'checkbox', checked: !!D.low, onchange: e => { D.low = e.target.checked; solve(); redraw(); side.querySelector('.tick input').focus(); } }), t('Menší číslo je lepší', 'A smaller number is better'));
      return [h('div.scroll' + (wide > 8 || D.cells.length > 8 ? '.big' : ''), table), h('p.note', D.as === 'own' ? t(`Vaše tabulka, stupnice ${write(D.lo)} až ${write(D.hi)}.`, `Your table, on a scale of ${write(D.lo)} to ${write(D.hi)}.`) + (D.left?.some(x => x > 0) ? t(` Vešlo se prvních ${D.cols.length} sloupců a ${D.cells.length} řádků.`, ` There was room for the first ${D.cols.length} columns and ${D.cells.length} rows.`) : '') : matchMedia('(pointer: coarse)').matches ? t('Klepněte na číslo a přepište ho. Jména jdou přepsat taky.', 'Tap a number and type over it. Names can be changed too.') : t('Čísla přepisujte, nebo je myší táhněte do stran. Jména jdou přepsat taky.', 'Type over the numbers or drag them sideways with the mouse. Names can be changed too.')), low, row];
    }
    /* one move on the table, and the same button takes it back */
    function flip(how) {
      if (D.as === how) { D = D.keep; } else { const keep = D.as === 'bet' || D.as === 'mixed' ? D.keep : D; D = { ...keep, keep, as: how, cells: keep.cells.map(r => r.slice()) }; if (how === 'bet') for (const [r, c, x] of T.lab.bet) D.cells[r][c] = x; else for (const r of D.cells) for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } }
      solve(); const b = side.contains(document.activeElement) && document.activeElement.textContent; redraw(); if (b) [...side.querySelectorAll('.btn')].find(e => e.textContent === b)?.focus();
    }
    function form() {
      const area = h('textarea', { id: 'own-table', rows: 9, spellcheck: 'false', placeholder: t('\tVy\tA\tB\tC\tD\tE\tF\ncena\t8\t6\t4\t7\t9\t5\t6\nchuť\t9\t7\t3\t5\t6\t8\t4\nobal\t6\t8\t9\t5\t7\t4\t5', '\tYou\tA\tB\tC\tD\tE\tF\nprice\t8\t6\t4\t7\t9\t5\t6\ntaste\t9\t7\t3\t5\t6\t8\t4\npack\t6\t8\t9\t5\t7\t4\t5') }), fault = h('p.fault', { role: 'status' }), leave = () => { pasting = false; redraw(); side.querySelector('.btn')?.focus(); };
      const draw = () => { const f = take(area.value, true); if (f) fault.textContent = f; }; area.addEventListener('paste', () => setTimeout(draw)); area.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); leave(); } });
      return [h('label.how', { for: 'own-table' }, t(`Zkopírujte tabulku v Excelu a vložte ji sem. Nahoře má být, co porovnáváte (nejlíp ${FEW} až ${MOST[0]} sloupců), a vlevo, podle čeho.`, `Copy a table in Excel and paste it here. On top what you want to compare (${FEW} to ${MOST[0]} columns work best), on the left what it is judged by.`)), area, fault, h('div.row', h('button.btn.main', { onclick: draw }, t('Nakreslit mapu', 'Draw the map')), h('button.btn', { onclick: leave }, t('Zrušit', 'Cancel')))];
    }
    /* returns what was wrong with the text, if anything */
    function take(text, quietly) { const P = parse(text); if (P.fault) { if (!quietly) toast(P.fault); return P.fault; } D = P; pasting = false; picked = 0; at = [0, 0]; solve(); redraw(); cell(0, 0)?.focus({ preventScroll: true }); return ''; }
    const redraw = () => mount(side, () => pasting ? form() : grid()); redraw(); on(paint); paint();
    return [h('h3', { id: 'lab' }, t('A jedna tabulka pro vás', 'And one table for you')), h('p', t('Osm firem očima osmi skupin zákazníků, známky 1 až 10. Přepište číslo a mapa se pohne. Zamíchejte známky a mapa zmlkne. Všechno se počítá u vás v prohlížeči, nic se nikam neposílá.', 'Eight firms in the eyes of eight groups of customers, marked 1 to 10. Change a number and the map moves. Shuffle the marks and the map falls silent. Everything is worked out in your browser; nothing is sent anywhere.')), box];
  };

  /* 400 shuffled tables as 400 squares; those that fit as well fill up from the left, towards the line that decides */
  function chance() {
    const sq = Array.from({ length: 400 }, (_, i) => `M${Math.floor(i / 10) * 6 + (i >= LIMIT ? 4 : 0)} ${(i % 10) * 6}h4v4h-4z`), el = svg(244, 58, `<path class="off" d="${sq.join('')}"/><path class="on" d=""/><path class="line" d="M13.500 -3V61"/>`, 'dots'), full = el.querySelector('.on'); let n = 0, raf = 0;
    return { el, show(to) { cancelAnimationFrame(raf); const from = n, t0 = performance.now(), go = now => { const p = calm.matches ? 1 : clamp((now - t0) / 320, 0, 1); n = Math.round(from + (to - from) * (1 - (1 - p) ** 2)); full.setAttribute('d', sq.slice(0, n).join('')); if (p < 1) raf = requestAnimationFrame(go); }; go(t0); } };
  }
  X.labParse = parse;
})();
