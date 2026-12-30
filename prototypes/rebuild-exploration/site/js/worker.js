/* Runs the model away from the page, so the page never waits for it.
 *
 * One kernel, one queue. A new solve always goes first and only the newest one counts; the slower
 * questions (where the verdict flips, what would have to be true, what an input is worth) are cut
 * into single runs and carry on in between.
 */
importScripts('model.js');
const { Model, pack } = self.AiaModel;
let model = null, people = null, solve = null, busy = false; const tasks = new Map();
const port = new MessageChannel(); port.port1.onmessage = work; const wake = () => { if (!busy) { busy = true; port.port2.postMessage(0); } };
/* how a lever writes itself into a scenario: an input by its position, or the chance of offsets at some sites */
const setter = L => L.off ? (v, x) => { const w = v.slice(); for (const k of L.off) w[144 + k] = x; return w; } : (v, x) => { const w = v.slice(); w.fill(x, L.at * 3, L.at * 3 + 3); return w; };

function work() {
  busy = false; if (!model) return;
  if (solve) { const q = solve; solve = null; const t = performance.now(), r = model.solve(q.v); postMessage({ id: q.id, kind: 'solve', ...r, ms: performance.now() - t }); wake(); return; }
  const next = [...tasks.values()].sort((a, b) => a.rank - b.rank)[0]; if (!next) return;
  const t = performance.now(); let s; do s = next.run.next(); while (!s.done && performance.now() - t < 24);
  postMessage({ id: next.id, kind: next.kind, key: next.key, value: s.value, done: s.done }); if (s.done) tasks.delete(next.key); wake();
}
function* once(f) { return f(); }
const make = {
  track: m => model.track(m.v, setter(m.lever), m.values, m.full),
  seek: m => model.seek(m.v, m.site, m.levers.map(L => ({ ...L, set: setter(L) }))),
  effects: m => model.effects(m.v, m.list.map(L => [L.id, L.lo, L.hi]), (v, id, x) => setter(m.list.find(L => L.id === id))(v, x)),
  joint: m => once(() => model.joint(m.v)),
  spread: m => once(() => model.spread(m.v, m.site)),
  futures: m => once(() => model.futures(m.v, m.count, m.lost, m.from)),
  people: m => once(() => model.people(people, m.how)),
  table: m => once(() => ({ ...model.table(m.how), n: m.how.n })),
  testFutures: m => once(() => model.testFutures(m.v)),
  print: m => once(() => model.print(m.v)),
};
self.onmessage = async e => {
  const m = e.data;
  if (m.kind === 'load') { people = m.people; model = await Model.load(m.bytes); model.layout(pack()); model.people(people); postMessage({ kind: 'ready' }); wake(); return; }
  if (m.kind === 'solve') solve = m; else if (m.kind === 'drop') tasks.delete(m.key); else tasks.set(m.key, { id: m.id, kind: m.kind, key: m.key, rank: m.rank ?? 5, run: make[m.kind](m) });
  wake();
};
