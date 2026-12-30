/* Every word of the study, in Czech and English, and the register of assumptions.
 * Pairs are [Czech, English]. The company, the sites, the people and the documents are invented. */
(function () {
  'use strict';
  const T = window.AIA_TEXT = {};

  /* nominative, accusative, "in ...", genitive; country */
  T.sites = [
    { n: 'Vrbice', a: 'Vrbici', l: 've Vrbici', g: 'Vrbice', s: 'Vrbicí', c: 0 }, { n: 'Lipová', a: 'Lipovou', l: 'v Lipové', g: 'Lipové', s: 'Lipovou', c: 0 },
    { n: 'Kamenec', a: 'Kamenec', l: 'v Kamenci', g: 'Kamence', s: 'Kamencem', c: 0 }, { n: 'Wendelstedt', a: 'Wendelstedt', l: 've Wendelstedtu', g: 'Wendelstedtu', s: 'Wendelstedtem', c: 1 },
    { n: 'Lindenau', a: 'Lindenau', l: 'v Lindenau', g: 'Lindenau', s: 'Lindenau', c: 1 }, { n: 'Eschfeld', a: 'Eschfeld', l: 'v Eschfeldu', g: 'Eschfeldu', s: 'Eschfeldem', c: 1 },
    { n: 'Odrzyca', a: 'Odrzycu', l: 'v Odrzyci', g: 'Odrzyce', s: 'Odrzycou', c: 2 }, { n: 'Bory', a: 'Bory', l: 'v Borech', g: 'Borů', s: 'Bory', c: 2 }];
  T.countries = [['Česko', 'Czechia'], ['Německo', 'Germany'], ['Polsko', 'Poland']];

  T.grades = {
    calc: ['výpočet', 'calculated'], est: ['odhad', 'estimated'], client: ['z dat klienta', 'from the client’s data'],
    pub: ['veřejný zdroj', 'public source'], judge: ['úsudek', 'judgement'], law: ['právní předpis', 'law'] };
  T.states = { ok: ['ověřeno', 'verified'], temp: ['prozatímní', 'provisional'], judged: ['úsudek', 'judgement'] };
  T.who = {
    vyr: ['výrobní ředitel', 'production director'], nak: ['vedoucí nákupu', 'head of purchasing'], log: ['vedoucí logistiky', 'head of logistics'],
    ehs: ['vedoucí ochrany životního prostředí', 'head of environment and safety'], prav: ['právník', 'lawyer'], pers: ['personální ředitelka', 'HR director'],
    fin: ['finanční ředitelka', 'finance director'], tech: ['první technolog', 'lead technologist'], autor: ['autor studie', 'author of the study'] };
  T.groups = { buy: ['Nákup od Hanshinu', 'Buying from Hanshin'], build: ['Stavba a povolení', 'Building and permits'], site: ['Jen některé lokality', 'Some sites only'],
    run: ['Provoz a suroviny', 'Running the plant'], energy: ['Energie a uhlík', 'Energy and carbon'], people: ['Lidé', 'People'], money: ['Peníze', 'Money'] };

  /* id, group, name cs, name en, unit, [low, likely, high] for what the kernel does not vary, source cs, source en, grade, who, state */
  const A = [
    ['P0', 'buy', 'Cena Hanshinu v roce 2026', 'Hanshin price in 2026', 'eurt', null, 'Zadání, § 1; Nákupy VTX-40, průměr 2026', 'Brief, § 1; VTX-40 purchases, 2026 average', 'client', 'nak', 'ok'],
    ['REN', 'buy', 'Přirážka při prodloužení smlouvy', 'Premium when the contract renews', 'pct', null, 'Dopis dodavatele, s. 1: 12 až 22 %', 'Supplier’s letter, p. 1: 12 to 22%', 'client', 'nak', 'ok'],
    ['SPOT', 'buy', 'Přirážka spotové ceny', 'Spot price premium', 'pct', null, 'Nákupy VTX-40, únor 2026; jediné pozorování', 'VTX-40 purchases, February 2026; one observation', 'est', 'nak', 'judged'],
    ['CAPUP', 'buy', 'Strop ročního pohybu ceny', 'Cap on the yearly price move', 'pct', [.1, .1, .1], 'Dopis dodavatele, s. 1', 'Supplier’s letter, p. 1', 'client', 'nak', 'ok'],
    ['VRAW', 'buy', 'Kolísání indexu surovin za rok', 'Yearly swing of the raw material index', 'num2', null, 'Ceny 2023 až 2026', 'Prices 2023 to 2026', 'judge', 'autor', 'judged'],
    ['SEA', 'buy', 'Doprava z Asie', 'Freight from Asia', 'eurt', [96, 96, 96], 'Nákupy VTX-40, průměr 45 měsíců', 'VTX-40 purchases, 45-month average', 'client', 'log', 'ok'],
    ['DEMAND', 'buy', 'Spotřeba VTX-40 v roce 2026', 'VTX-40 use in 2026', 'ton', null, 'Zadání, § 8', 'Brief, § 8', 'client', 'vyr', 'ok'],
    ['GROW', 'buy', 'Růst spotřeby za rok', 'Growth of use per year', 'pct', null, 'Zadání, § 8', 'Brief, § 8', 'client', 'vyr', 'ok'],

    ['PERMIT', 'build', 'Povolení', 'Permits', 'mon', null, 'Odhad investičních nákladů, s. 2', 'Investment estimate, p. 2', 'client', 'vyr', 'ok'],
    ['BUILD', 'build', 'Výstavba a najetí podle plánu', 'Building and start-up as planned', 'mon', null, 'Odhad investičních nákladů, s. 2', 'Investment estimate, p. 2', 'client', 'vyr', 'ok'],
    ['OVER', 'build', 'Překročení rozpočtu a zpoždění', 'Budget overrun and delay', 'plants', null, '36 srovnatelných závodů klienta', 'The client’s 36 comparable plants', 'est', 'vyr', 'ok'],
    ['EARLY', 'build', 'Část investice utracená při povolování', 'Part of the investment spent during permitting', 'pct', null, 'Není v podkladech', 'Not in the documents', 'judge', 'autor', 'judged'],
    ['offA', 'build', 'Šance na kompenzace, kde je vzduch nad limitem', 'Chance of offsets where air is over the limit', 'pct', [.8, .8, .8], 'Situační zpráva 2023 až 2025: Vrbice, Bory', 'Situation report 2023 to 2025: Vrbice, Bory', 'judge', 'ehs', 'judged'],
    ['offB', 'build', 'Šance na kompenzace jinde v Česku a Polsku', 'Chance of offsets elsewhere in Czechia and Poland', 'pct', [.2, .2, .2], 'Srovnatelné závody: 5 z 9 českých, 4 z 9 polských', 'Comparable plants: 5 of 9 Czech, 4 of 9 Polish', 'judge', 'ehs', 'judged'],
    ['OFCZ', 'build', 'Kompenzační opatření, Česko', 'Offset measures, Czechia', 'mio', null, 'Srovnatelné závody; Memorandum k emisím, s. 2', 'Comparable plants; Emissions memo, p. 2', 'est', 'ehs', 'ok'],
    ['ODCZ', 'build', 'Delší povolení kvůli kompenzacím, Česko', 'Longer permits because of offsets, Czechia', 'mon', null, 'Memorandum k emisím, s. 2', 'Emissions memo, p. 2', 'client', 'ehs', 'ok'],
    ['OFPL', 'build', 'Vyrovnání emisí, Polsko', 'Emission offsets, Poland', 'mio', null, 'Srovnatelné závody: 3,4 až 6,4', 'Comparable plants: 3.4 to 6.4', 'est', 'ehs', 'ok'],
    ['ODPL', 'build', 'Delší povolení kvůli kompenzacím, Polsko', 'Longer permits because of offsets, Poland', 'mon', null, 'Memorandum k emisím, s. 3', 'Emissions memo, p. 3', 'client', 'ehs', 'ok'],
    ['AREA', 'build', 'Potřeba plochy', 'Land needed', 'ha', [18, 18, 18], 'Souhrn parametrů lokalit', 'Site parameters', 'client', 'vyr', 'ok'],

    ['PRET', 'site', 'Předčištění odpadních vod: Lipová, Lindenau', 'Waste water pre-treatment: Lipová, Lindenau', 'mio', null, 'Osm srovnatelných závodů; Vyjádření čistíren, s. 2 a 5', 'Eight comparable plants; Treatment works, pp. 2 and 5', 'est', 'ehs', 'ok'],
    ['PREOP', 'site', 'Provoz předčištění, ročně z investice', 'Running the pre-treatment, yearly share', 'pct', null, 'Není v podkladech', 'Not in the documents', 'judge', 'autor', 'judged'],
    ['LIND', 'site', 'Lindenau: povolení vypouštění navíc', 'Lindenau: extra discharge permit', 'mon', null, 'Vyjádření čistíren, s. 5; délka chybí', 'Treatment works, p. 5; length missing', 'judge', 'ehs', 'judged'],
    ['REZO', 'site', 'Eschfeld: změna územního plánu', 'Eschfeld: zoning change', 'mon', null, 'Souhrn parametrů lokalit; délka chybí', 'Site parameters; length missing', 'judge', 'prav', 'judged'],
    ['BRCO', 'site', 'Eschfeld: zesílení mostu', 'Eschfeld: stronger bridge', 'mio', null, 'Vyjádření k dopravě, s. 6', 'Transport statement, p. 6', 'client', 'log', 'ok'],
    ['BRTI', 'site', 'Eschfeld: doba do povolení těžké dopravy', 'Eschfeld: time until heavy transport is allowed', 'mon', null, 'Vyjádření k dopravě, s. 6; délka chybí', 'Transport statement, p. 6; length missing', 'judge', 'log', 'judged'],
    ['SPUR', 'site', 'Odrzyca: vlečka, cena za km', 'Odrzyca: rail spur, price per km', 'mio', null, 'Čtyři srovnatelné vlečky', 'Four comparable spurs', 'est', 'log', 'ok'],
    ['KM', 'site', 'Odrzyca: délka vlečky', 'Odrzyca: length of the spur', 'km', [3.4, 3.4, 3.4], 'Vyjádření k dopravě, s. 7', 'Transport statement, p. 7', 'client', 'log', 'ok'],
    ['SPLA', 'site', 'Odrzyca: získání pozemků pro vlečku', 'Odrzyca: land for the spur', 'mon', null, 'Není v podkladech', 'Not in the documents', 'judge', 'log', 'judged'],
    ['SPBU', 'site', 'Odrzyca: stavba vlečky', 'Odrzyca: building the spur', 'mon', null, 'Vyjádření k dopravě, s. 7', 'Transport statement, p. 7', 'client', 'log', 'ok'],
    ['TRUCK', 'site', 'Odrzyca: suroviny po silnici, než je vlečka', 'Odrzyca: raw materials by road until the spur is ready', 'eurt', null, 'Žádná nabídka', 'No quote', 'judge', 'log', 'judged'],
    ['WSEW', 'site', 'Wendelstedt: podíl stočného k poplatku parku', 'Wendelstedt: sewer fee on top of the park fee', 'num2', null, 'Dvě vyjádření si odporují', 'Two statements contradict each other', 'judge', 'nak', 'judged'],

    ['CAPAC', 'run', 'Kapacita závodu', 'Plant capacity', 'tony', null, 'Návrh procesu', 'Process design', 'client', 'vyr', 'ok'],
    ['RAMP', 'run', 'Výroba v prvních 6 měsících', 'Output in the first 6 months', 'pct', null, 'Není v podkladech', 'Not in the documents', 'judge', 'vyr', 'judged'],
    ['MAINT', 'run', 'Údržba a pojištění, ročně z investice', 'Upkeep and insurance, yearly share', 'pct1', null, 'Není v podkladech', 'Not in the documents', 'judge', 'vyr', 'judged'],
    ['RAWT', 'run', 'Suroviny na tunu', 'Raw materials per tonne', 'tt', [1.25, 1.25, 1.25], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['RAWP', 'run', 'Cena surovin s dopravou', 'Raw materials, delivered', 'eurt', [540, 540, 540], 'Návrh procesu', 'Process design', 'client', 'nak', 'ok'],
    ['RAWF', 'run', 'Přičíst dopravu surovin z nabídek', 'Add quoted raw material freight', 'yes', [0, 0, 1], 'Cena surovin už dopravu obsahuje', 'The delivered price already includes it', 'judge', 'autor', 'judged'],
    ['WAST', 'run', 'Odpadní voda na tunu', 'Waste water per tonne', 'm3', [4.2, 4.2, 4.2], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['WATR', 'run', 'Voda na tunu', 'Water per tonne', 'm3', [4.2, 4.2, 4.2], 'Počítáno jako odpadní voda', 'Taken as equal to waste water', 'judge', 'tech', 'judged'],
    ['HAZ', 'run', 'Nebezpečný odpad na tunu', 'Hazardous waste per tonne', 'tt', [.045, .045, .045], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['HAZUP', 'run', 'Zdražení odpadu po roce 2028', 'Waste price rise after 2028', 'pct', null, 'Nabídky likvidace platí do 2028', 'Disposal quotes run to 2028', 'judge', 'nak', 'judged'],
    ['BRNO', 'run', 'Podíl spotřeby v Brně', 'Share used in Brno', 'pct', [.62, .62, .62], 'Zadání, § 1', 'Brief, § 1', 'client', 'log', 'ok'],

    ['ELT', 'energy', 'Elektřina na tunu', 'Power per tonne', 'mwht', [.35, .35, .35], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['GAST', 'energy', 'Plyn na tunu', 'Gas per tonne', 'mwht', [3.1, 3.1, 3.1], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['EMIS', 'energy', 'Emise na MWh plynu', 'Emissions per MWh of gas', 'co2', [.2, .2, .2], 'Návrh procesu', 'Process design', 'client', 'tech', 'ok'],
    ['DEN', 'energy', 'Dlouhodobý pohyb cen energie za rok', 'Long-run yearly move of energy prices', 'pct1', null, 'Rešerše: žádný oficiální výhled', 'Research: no official outlook', 'judge', 'autor', 'temp'],
    ['VEN', 'energy', 'Kolísání cen energie za rok', 'Yearly swing of energy prices', 'num2', null, 'Rešerše: forwardové ceny 2027 a 2028', 'Research: forward prices 2027 and 2028', 'judge', 'autor', 'temp'],
    ['EUA0', 'energy', 'Cena emisní povolenky 2026', 'Carbon allowance price 2026', 'eurt', null, 'Rešerše, 28. 10. 2026', 'Research, 28 October 2026', 'pub', 'autor', 'temp'],
    ['GEUA', 'energy', 'Růst ceny povolenky za rok', 'Yearly rise of the allowance price', 'pct', null, 'Rešerše: termínové kontrakty 2030', 'Research: futures for 2030', 'pub', 'autor', 'temp'],
    ['VEUA', 'energy', 'Kolísání ceny povolenky za rok', 'Yearly swing of the allowance price', 'num2', null, 'Zatím neověřeno', 'Not verified yet', 'judge', 'autor', 'temp'],
    ['FREE', 'energy', 'Povolenky zdarma', 'Free allowances', 'pct', null, 'Rešerše: po roce 2030 otevřené', 'Research: open after 2030', 'pub', 'autor', 'temp'],
    ['CORE', 'energy', 'Ceny elektřiny a plynu jdou spolu', 'Power and gas prices move together', 'num2', [.6, .6, .6], 'Zatím neověřeno', 'Not verified yet', 'judge', 'autor', 'temp'],
    ['CORC', 'energy', 'Ceny energie mezi zeměmi jdou spolu', 'Energy prices move together across countries', 'num2', [.8, .8, .8], 'Zatím neověřeno', 'Not verified yet', 'judge', 'autor', 'temp'],
    ['CORG', 'energy', 'Ceny plynu a povolenky jdou spolu', 'Gas and allowance prices move together', 'num2', [.4, .4, .4], 'Zatím neověřeno', 'Not verified yet', 'judge', 'autor', 'temp'],

    ['FTE', 'people', 'Zaměstnanci', 'Employees', 'num0', [95, 95, 95], 'Návrh procesu', 'Process design', 'client', 'pers', 'ok'],
    ['MIX', 'people', 'Průměrná mzda proti mzdě operátora', 'Average wage against an operator’s', 'times', null, 'Podklady znají jen operátora', 'The documents only cover operators', 'judge', 'pers', 'judged'],
    ['HIRE', 'people', 'Nábor před startem', 'Hiring before start-up', 'mon', null, 'Není v podkladech', 'Not in the documents', 'judge', 'pers', 'judged'],
    ['WGROW', 'people', 'Růst mezd po roce 2031', 'Wage growth after 2031', 'pct1', null, 'Průměr tří let protažený dál', 'A three-year average carried forward', 'judge', 'pers', 'judged'],
    ['CCZ', 'people', 'Odvody zaměstnavatele, Česko', 'Employer contributions, Czechia', 'pct', null, 'Rešerše: 24,8 + 9 %', 'Research: 24.8 + 9%', 'law', 'pers', 'temp'],
    ['CDE', 'people', 'Odvody zaměstnavatele, Německo', 'Employer contributions, Germany', 'pct', null, 'Rešerše: součet pojistných', 'Research: sum of the insurance rates', 'law', 'pers', 'temp'],
    ['CPL', 'people', 'Odvody zaměstnavatele, Polsko', 'Employer contributions, Poland', 'pct', null, 'Rešerše: součet pojistných', 'Research: sum of the insurance rates', 'law', 'pers', 'temp'],

    ['GRANT', 'money', 'Šance, že úřad schválí pobídku', 'Chance that the grant is approved', 'pct', null, 'Zadání, § 8: „nevíme“', 'Brief, § 8: “we don’t know”', 'judge', 'fin', 'judged'],
    ['RESID', 'money', 'Zůstatková hodnota v roce 2044', 'Residual value in 2044', 'pct', null, 'Zadání, § 8', 'Brief, § 8', 'client', 'fin', 'ok'],
    ['RATE', 'money', 'Diskontní sazba', 'Discount rate', 'pct', null, 'Pravidlo finanční ředitelky, 2. 11. 2026', 'The finance director’s rule, 2 November 2026', 'client', 'fin', 'ok'],
    ['INFL', 'money', 'Obecná inflace', 'General inflation', 'pct', null, 'Rešerše: cíl ECB', 'Research: ECB target', 'pub', 'autor', 'temp'],
    ['TECH', 'money', 'Podíl technologie na investici', 'Share of machinery in the investment', 'pct', [.8, .8, .8], 'Není v podkladech', 'Not in the documents', 'judge', 'autor', 'judged'],
    ['VFX', 'money', 'Kolísání kurzů za rok', 'Yearly swing of exchange rates', 'num2', null, 'Zatím neověřeno', 'Not verified yet', 'judge', 'autor', 'temp'],
    ['CZK', 'money', 'Kurz koruny', 'Czech koruna rate', 'czk', [24.3, 24.3, 24.3], 'Rešerše: ČNB, 4. 11. 2026', 'Research: Czech National Bank, 4 November 2026', 'pub', 'autor', 'temp'],
    ['PLN', 'money', 'Kurz zlotého', 'Polish zloty rate', 'pln', [4.42, 4.42, 4.42], 'Rešerše: ECB, 3. 11. 2026', 'Research: ECB, 3 November 2026', 'pub', 'autor', 'temp'],
  ];
  T.inputs = A.map(([id, group, cs, en, unit, fix, s1, s2, grade, who, state]) => ({ id, group, name: [cs, en], unit, fix, source: [s1, s2], grade, who, state }));
  T.input = Object.fromEntries(T.inputs.map(i => [i.id, i]));

  /* inputs a person can move: the whole range worth trying, not the agreed range */
  T.levers = {
    offB: { off: [1, 2, 6], min: 0, max: .4, step: .01 }, offA: { off: [0, 7], min: 0, max: 1, step: .02 },
    WAIT: { min: 0, max: 6, step: 1, name: ['Odklad rozhodnutí', 'Putting the decision off'], unit: 'wait', note: ['Rozhodnout se má 1. 2. 2027.', 'The decision is due on 1 February 2027.'] },
    BUILD: { min: 18, max: 28, step: 1 }, PERMIT: { min: 5, max: 13, step: .5 },
    P0: { min: 1200, max: 1950, step: 5 }, REN: { min: 0, max: .4, step: .01 },
    REN2: { min: 0, max: .4, step: .01, name: ['Přirážka od roku 2036', 'Premium from 2036'], unit: 'pct', note: ['Podklady mlčí, počítá se stejná jako při prodloužení.', 'The documents are silent; taken as equal to the renewal premium.'] },
    SPOT: { min: 0, max: .8, step: .02 }, GROW: { min: 0, max: .05, step: .005 }, OVER: { min: -.1, max: .4, step: .01 }, MAINT: { min: .01, max: .05, step: .002 },
    MIX: { min: 1, max: 1.6, step: .05 }, WGROW: { min: 0, max: .07, step: .005 }, RAMP: { min: .5, max: 1, step: .05 }, DEN: { min: -.04, max: .04, step: .005 },
    OFCZ: { min: 2, max: 16, step: .5 }, ODCZ: { min: 0, max: 16, step: 1 }, OFPL: { min: 2, max: 16, step: .5 }, ODPL: { min: 0, max: 18, step: 1 }, PRET: { min: 4, max: 15, step: .5 },
    LIND: { min: 0, max: 12, step: 1 }, REZO: { min: 0, max: 12, step: 1 }, BRTI: { min: 6, max: 30, step: 1 }, BRCO: { min: 2, max: 6, step: .2 }, SPLA: { min: 0, max: 24, step: 1 }, GRANT: { min: 0, max: 1, step: .05 } };

  T.short = { offB: ['šance na kompenzace', 'chance of offsets'], offA: ['šance na kompenzace nad limitem', 'chance of offsets over the limit'], P0: ['cena Hanshinu', 'Hanshin price'], REN: ['přirážka při prodloužení', 'renewal premium'], REN2: ['přirážka od roku 2036', 'premium from 2036'], WAIT: ['rozhodnutí', 'decision'], BUILD: ['stavba', 'building'], PERMIT: ['povolení', 'permits'], OVER: ['překročení rozpočtu', 'budget overrun'] };

  T.people = [['generální ředitel', 'managing director'], ['finanční ředitelka', 'finance director'], ['výrobní ředitel', 'production director'], ['vedoucí životního prostředí', 'head of environment'],
    ['personální ředitelka', 'HR director'], ['vedoucí logistiky', 'head of logistics'], ['vedoucí nákupu', 'head of purchasing'], ['technolog 1', 'technologist 1'], ['technolog 2', 'technologist 2'],
    ['právník', 'lawyer'], ['zástupce zaměstnanců', 'employee representative'], ['externí konzultant', 'outside consultant']];

  T.badge = [['generální', 'managing'], ['finanční', 'finance'], ['výrobní', 'production'], ['životní prostředí', 'environment'], ['personální', 'HR'], ['logistika', 'logistics'], ['nákup', 'purchasing'], ['technolog 1', 'technologist 1'], ['technolog 2', 'technologist 2'], ['právník', 'lawyer'], ['zaměstnanci', 'employees'], ['konzultant', 'consultant']];

  /* another table for the same engine: eight invented firms, marked 1 to 10 by eight groups of customers;
   * `bet` is the same table after one move, [row, column, mark] */
  T.lab = { cols: [['Vy', 'You'], 'A', 'B', 'C', 'D', 'E', 'F', 'G'], rows: [['Rodiny', 'Families'], ['Studenti', 'Students'], ['Senioři', 'Seniors'], ['Živnostníci', 'Tradespeople'], ['Malé firmy', 'Small firms'], ['Velké firmy', 'Large firms'], ['Školy', 'Schools'], ['Nemocnice', 'Hospitals']],
    cells: [[10, 10, 7, 5, 3, 4, 8, 5], [10, 10, 10, 6, 3, 3, 8, 9], [9, 8, 8, 4, 5, 3, 8, 3], [9, 9, 8, 10, 5, 5, 7, 5], [6, 7, 7, 8, 10, 7, 7, 4], [4, 2, 2, 6, 9, 9, 4, 3], [9, 9, 9, 5, 5, 6, 8, 6], [8, 7, 5, 6, 7, 6, 9, 2]],
    bet: [[0, 0, 5], [1, 0, 5], [2, 0, 6], [4, 0, 9], [5, 0, 9]] };

  /* ------------------------------------------------------------------ numbers in words */
  const NB = '\u00a0';
  T.lang = 0;
  const num = (x, d = 0) => { const s = Math.abs(x).toFixed(d).split('.'), z = s[0].replace(/\B(?=(\d{3})+$)/g, T.lang ? ',' : NB); return (x < 0 && +Math.abs(x).toFixed(d) ? '\u2212' : '') + z + (s[1] ? (T.lang ? '.' : ',') + s[1] : ''); };
  const trim = (x, d) => { let s = num(x, d); if (d && /[.,]0+$/.test(s)) s = s.replace(/[.,]0+$/, ''); return s; };
  T.num = num;
  const months = x => { const n = Math.abs(x), w = Number.isInteger(n) ? (n === 1 ? 'měsíc' : n > 1 && n < 5 ? 'měsíce' : 'měsíců') : 'měsíce'; return T.lang ? `${trim(x, 1)}${NB}${n === 1 ? 'month' : 'months'}` : `${trim(x, 1)}${NB}${w}`; };
  T.months = months;
  /* v pěti, ale ve dvou, ve čtrnácti a ve dvaceti; z pěti, ale ze dvou a ze šestnácti */
  T.ve = n => (/^(2|3|4|12|13|14|[234]\d|1\d\d)$/.test(n) ? 've ' : 'v '); T.ze = n => (/^(2|3|4|6|7|1[23467]|[23467]\d|1\d\d)$/.test(n) ? 'ze ' : 'z ');
  /* Czech never leaves a one-letter word at the end of a line */
  const LONE = /(^|[\s(„])([kKsSvVzZoOuUaAiI]) (?=\S)/g; T.glue = s => (typeof s === 'string' ? s.replace(LONE, `$1$2${NB}`).replace(LONE, `$1$2${NB}`).replace(/(\d\.) (?=\d)/g, `$1${NB}`) : s);
  T.mio = (x, d = 1) => T.lang ? `EUR${NB}${num(x, d)}${NB}million` : `${num(x, d)}${NB}mil.${NB}EUR`;
  T.fmt = (x, u) => {
    const L = T.lang, p = L ? '%' : NB + '%';
    switch (u) {
      case 'pct': return trim(x * 100, Math.abs(x * 100 - Math.round(x * 100)) > .001 ? 1 : 0) + p; case 'pct1': return trim(x * 100, 1) + p;
      case 'eurt': return L ? `EUR${NB}${num(x)}/t` : `${num(x)}${NB}EUR/t`; case 'mio': return T.mio(x, Number.isInteger(x) ? 0 : 1); case 'mon': return months(x); case 'wait': return x ? (L ? `in ${months(x)}` : `za ${months(x)}`) : (L ? 'now' : 'hned');
      case 'ton': return `${num(x)}${NB}t`; case 'tony': return `${num(x)}${NB}t${L ? ' a year' : ' ročně'}`; case 'ha': return `${num(x)}${NB}ha`; case 'km': return `${num(x, 1)}${NB}km`;
      case 'tt': return `${trim(x, 3)}${NB}t`; case 'm3': return `${num(x, 1)}${NB}m³`; case 'mwht': return `${trim(x, 2)}${NB}MWh`; case 'co2': return `${num(x, 1)}${NB}t${NB}CO₂`; case 'times': return `${trim(x, 2)}×`;
      case 'czk': return `${num(x, 1)}${NB}CZK/EUR`; case 'pln': return `${num(x, 2)}${NB}PLN/EUR`; case 'yes': return x ? (L ? 'yes' : 'ano') : (L ? 'no' : 'ne'); case 'plants': return x < -5 ? (L ? '36 plants' : '36 závodů') : T.fmt(x, 'pct');
      case 'num0': return num(x); default: return trim(x, 2);
    }
  };
})();
