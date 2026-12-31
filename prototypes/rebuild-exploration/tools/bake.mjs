/* Bakes the approved version's results into the page, so it paints at once and still shows them where WebAssembly is off.
 * Same model.js, same kernel: these are not other numbers, only earlier ones. */
import fs from 'fs';
globalThis.window = {}; const D = new URL('../site/js/', import.meta.url);
await import(new URL('model.js', D)); await import(new URL('text.js', D));
const A = globalThis.AiaModel, T = window.AIA_TEXT, PEOPLE = JSON.parse(fs.readFileSync(new URL('../data/people.json', import.meta.url)));
const m = await A.Model.load(fs.readFileSync(new URL('../kernel/kernel.wasm', import.meta.url))), v = A.pack(), r5 = x => Array.isArray(x) || ArrayBuffer.isView(x) ? Array.from(x, r5) : typeof x === 'number' ? +x.toPrecision(7) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, r5(y)])) : x;
const run = g => { let s; do s = g.next(); while (!s.done); return s.value; };
const steps = L => { const all = Array.from({ length: Math.round((L.max - L.min) / L.step) + 1 }, (_, i) => +(L.min + i * L.step).toFixed(6)); if (all.length <= 41) return all; const j = Math.ceil(all.length / 41); return all.filter((_, i) => i % j === 0); };
const setter = id => T.levers[id]?.off ? (w, x) => { w = w.slice(); for (const k of T.levers[id].off) w[144 + k] = x; return w; } : (w, x) => { w = w.slice(); const i = A.AT[id]; w.fill(x, i * 3, i * 3 + 3); return w; };
const solve = m.solve(v), tracks = {}; for (const id of ['offB', 'WAIT', 'BUILD', 'P0', 'REN', 'REN2']) tracks[id] = run(m.track(v, setter(id), steps(T.levers[id]), id === 'P0'));
const joint = m.joint(v), spread = Array.from({ length: 8 }, (_, k) => m.spread(v, k));
const list = T.inputs.map(i => i.id === 'offA' || i.id === 'offB' ? [i.id, 0, 1] : !i.fix && A.BASE[i.id][0] < A.BASE[i.id][2] ? [i.id, A.BASE[i.id][0], A.BASE[i.id][2]] : null).filter(Boolean);
const effects = run(m.effects(v, list, (w, id, x) => setter(id)(w, x)));
const people = { 'all|0|': m.people(PEOPLE, { tests: true }), 'all|1|': m.people(PEOPLE, { fix: true, tests: true }), 'all|0|11': m.people(PEOPLE, { drop: [11], tests: true }), 'all|1|11': m.people(PEOPLE, { fix: true, drop: [11], tests: true }), 'flip|0|': m.people(PEOPLE, { flip: true, tests: true }), 'flip|1|': m.people(PEOPLE, { flip: true, fix: true, tests: true }) };
for (const p of Object.values(people)) delete p.gap;
const table = m.table({ cells: T.lab.cells, lo: 1, hi: 10 }), bet = T.lab.cells.map(r => r.slice()); for (const [r, c, x] of T.lab.bet) bet[r][c] = x; console.log('table', table.chance, 'after the bet', m.table({ cells: bet, lo: 1, hi: 10 }).chance);
const tests = m.testFutures(v), print = m.print(v), letter = m.solve(A.pack({}, [.8, .2, .2, 0, 0, 0, 0, .8]));
const out = { solve: { res: solve.res, pick: solve.pick, pos: solve.pos, hgt: solve.hgt, fit: solve.fit }, tracks, joint, spread, effects, people, table, tests, print };
fs.writeFileSync(new URL('baseline.js', D), '/* Results of the approved version, written by tools/bake.mjs with the same kernel the page runs. */\nwindow.AIA_BASE = ' + JSON.stringify({ ...r5(out), print }) + ';\nwindow.AIA_PEOPLE = ' + JSON.stringify(PEOPLE) + ';\n');
console.log('print', print, 'letter picks', letter.pick, tests); for (const [k, q] of Object.entries(tracks)) console.log(k, steps(T.levers[k]).map((x, i) => x + ':' + q[i].pick + '/' + q[i].count).join(' '));
for (const [k, p] of Object.entries(people)) console.log(k, p.chance, r5(p.hgt).map(x => x.toFixed(1)).join(' '));
