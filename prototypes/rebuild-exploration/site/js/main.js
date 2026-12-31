/* Puts the screens together and starts the kernel. */
(function () {
  'use strict';
  const X = window.AIA, { S, T, h, svg, icon, mount, on, live, t, tp, $, go, once } = X;
  const VIEWS = [['study', ['Studie', 'Study'], ['Studie', 'Study']], ['inputs', ['Předpoklady', 'Assumptions'], ['Předpoklady', 'Inputs']], ['report', ['Zpráva', 'Report'], ['Zpráva', 'Report']], ['blueprint', ['Jak je to postavené', 'How it’s built'], ['Stavba', 'Built']]];
  const STEPS = [['Zadání', 'Brief'], ['Data', 'Data'], ['Rešerše', 'Research'], ['Předpoklady', 'Assumptions'], ['Model', 'Model'], ['Výsledky', 'Results'], ['Sociomapa', 'Sociomap'], ['Osnova zprávy', 'Report outline'], ['Zpráva', 'Report']];
  function top() {
    document.documentElement.lang = t('cs', 'en'); document.body.dataset.view = S.view;
    return once($('#top'), ['top', T.lang, S.view].join(), () => [h('a.logo', { href: '#study', onclick: e => { e.preventDefault(); go('study'); } }, 'AIA', h('span', 'ChemVitro')),
      h('nav', { 'aria-label': t('Hlavní', 'Main') }, VIEWS.map(([v, a, b]) => h('button' + (v === 'blueprint' ? '.aside' : ''), { 'aria-current': S.view === v ? 'page' : null, onclick: () => go(v) }, h('span.long', tp(a)), h('span.brief', tp(b))))),
      h('button.lang', { 'data-k': 'lang', lang: t('en', 'cs'), onclick: () => { T.lang = 1 - T.lang; X.store.set('aia-lang', T.lang ? 'en' : 'cs'); X.structure(true); X.refreshAll(); } }, t('English', 'Česky'))]);
  }
  function intro() { const n = Object.keys(X.PROPOSALS).filter(p => !S.done[p]).length; return once($('#intro'), ['intro', T.lang, n, S.done.letter].join(), () => [h('div', h('h1', t('Kde postavit závod', 'Where to build the plant')), h('p', t('Osm lokalit, 20 000 budoucností, vymyšlená firma.', 'Eight sites, 20,000 futures, an invented company.'))),
    n > 0 && h('button.waiting', { onclick: () => { if (S.panel !== 'inbox') X.open('inbox'); $('#panel').scrollIntoView({ behavior: X.calm.matches ? 'auto' : 'smooth' }); } }, h('span.badge', String(n)), S.done.letter ? t('Ranní návrhy čekají', 'Morning proposals are waiting') : t('Návrhy čekají, jeden mění verdikt', 'Proposals waiting, one changes the verdict'))]); }
  /* the nine steps of the method: a record of progress, not a menu */
  function steps() {
    const sealed = S.seal.version === S.approved.version, left = Object.keys(X.PROPOSALS).filter(p => !S.done[p]).length;
    return once($('#steps'), ['steps', T.lang, sealed, S.approved.version, left].join(), () => { const what = [t('zapsané s klientem', 'written with the client'), t('10 souborů klienta', '10 client files'), t('běží každou noc', 'runs every night'), left ? t(`${left} návrhů čeká`.replace(/^1 návrhů čeká/, '1 návrh čeká').replace(/^([234]) návrhů čeká/, '$1 návrhy čekají'), `${left} proposals waiting`.replace(/^1 proposals/, '1 proposal')) : t('všechny vyřízené', 'all settled'), t('20 000 budoucností', '20,000 futures'), t('pět otázek', 'five questions'), t('prošla zkouškou', 'passed its test'), t('píše se sama', 'writes itself'), sealed ? t('zapečetěná', 'sealed') : t('čeká na pečeť', 'waits for its seal')], done = i => i < 8 ? !(i === 3 && left) : sealed;
      const n = STEPS.filter((_, i) => done(i)).length; return h('details', h('summary', h('span.bar', { 'aria-hidden': true }, STEPS.map((_, i) => h('i' + (done(i) ? '.on' : '')))), h('span', t(`${n} z 9 kroků`, `${n} of 9 steps`)), h('span.ver', t(`verze ${S.approved.version}${sealed ? ', zapečetěná' : ', rozpracovaná'}`, `version ${S.approved.version}${sealed ? ', sealed' : ', in progress'}`))), h('ol', STEPS.map((s, i) => h('li' + (done(i) ? '.on' : ''), h('span', tp(s)), h('small', what[i]))))); });
  }
  const show = () => { for (const [v] of VIEWS) { const e = $('#' + v), y = S.view === v; e.hidden = !y; } return S.view; };
  const page = force => S.view === 'inputs' ? X.inputsPart(force) : S.view === 'report' ? X.reportPart(force) : S.view === 'blueprint' ? X.blueprintPart(force) : '';
  const study = f => force => S.view === 'study' ? f(force) : '';
  X.pin = id => { S.pinned = id; X.structure(true); X.refreshAll(); };

  const stage = X.stage = new X.Stage($('#stage')); X.boot(stage, [top, show, study(intro), study(steps), study(X.questionsPart), study(X.panelPart), study(X.overPart), study(X.askPart), page]);
  const from = () => { const v = location.hash.slice(1); if (VIEWS.some(x => x[0] === v) && v !== S.view) { go(v); X.refreshAll(); } }; addEventListener('hashchange', from);
  const first = location.hash.slice(1); if (VIEWS.some(x => x[0] === first)) S.view = first; if (innerWidth >= 1000 && innerWidth < 1180) { S.panel = null; S.shut = true; }
  if (S.view === 'study' && !X.calm.matches) $('#stage').classList.add('building');   // names wait until their islands stand
  X.structure(true); X.refreshAll(); stage.resize(); stage.update(); if (S.view === 'study') stage.build();
  addEventListener('resize', () => X.refreshAll()); document.fonts?.ready.then(() => { if (S.view === 'study') { stage.items.forEach(i => { i.w = 0; }); stage.refit(); stage.kick(); } });   // names change their width once their typeface is here
  X.start();
})();
