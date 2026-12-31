const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const THEME = { name: "AIA", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "13171B", lt1: "FFFFFF", dk2: "0F6577", lt2: "F1F3F4", accent1: "0F6577", accent2: "6650D8", accent3: "FF9050",
    accent4: "1D7A4E", accent5: "5D6872", accent6: "C22B2F", hlink: "0F6577", folHlink: "5641C4" } };
const H = { ink: "13171B", teal: "0F6577", ai: "6650D8", you: "FF9050", youink: "A33A05", ok: "1D7A4E", world: "5D6872",
  muted: "48515A", border: "E2E5E8", soft: "F7F8F9", swash: "E1EFF2", aiwash: "F1EFFC", aiedge: "D3CCF6", youwash: "FDEEE2", youedge: "F6C9A8" };
const IMG = "/tmp/deck2/img/";

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}

// ---- the ten boards: [file, step label, title, lead (method in one sentence), input, output, fixed method, AIVyzkumnik, you, notes]
const BOARDS = [
  ["Zadani", "Krok 1 · Zadání", "Zadání: o čem se rozhoduje",
   "Studie začíná jedním rozhodnutím a otázkami, na které musí odpovědět.",
   "Zadání: pár vět, co má klient rozhodnout (postavit závod na VTX-40, nebo dál nakupovat od Hanshinu?), a soubory klienta.",
   "Rozhodnutí s variantami, vybrané analýzy, jaká data jsou potřeba a části modelu.",
   "Kontrola, že zadání stačí k výpočtu",
   "Navrhne otázky, možnosti a na co se studie zaměří",
   "Opravíte popis a potvrdíte otázky",
   "Studie začíná rozhodnutím klienta: postavit vlastní závod, nebo dál nakupovat od dodavatele. AIVyzkumnik přečte podklady a navrhne, na co se studie zaměří a na jaké otázky musí odpovědět. U každé otázky je vidět, kde se zodpoví: spočítá ji model, odpoví vyzkoušený model, nebo se najde v rešerši. Člověk otázky potvrdí."],
  ["Cile", "Krok 1 · Zadání", "Cíle a priority: podle čeho vybíráme",
   "Vítěze vybírají cíle a priority klienta. Zamknou se dřív, než je vidět první výsledek.",
   "Rozhodnutí s 9 variantami a odpovědi klienta na dvojice priorit, např. „o 20 mil. EUR větší úspora, nebo riziko velké ztráty jen 5 %?“",
   "Cíle a jejich váhy, limity a pravidlo pro remízu, zamčené před výsledky.",
   "Váhy z odpovědí a kontroly cílů",
   "Návrh cílů, škál a mezí z popisu",
   "Odpovídáte, potvrdíte a zamknete",
   "Tady je jádro nové metodiky. Klient nevyplňuje váhy čísly. Odpovídá na srovnání ve skutečných částkách a pevná metoda z toho váhy spočítá. Pak se cíle zamknou, ještě než kdokoli uvidí výsledek. Tím se nedá výsledek dodatečně přizpůsobit."],
  ["Data", "Krok 2 · Data", "Data: čísla klienta, ověřená na místě",
   "Každé číslo z dat klienta má místo v souboru, odkud pochází.",
   "Soubory klienta podle toho, jaká data jsou potřeba: 17 souborů, např. smlouva s Hanshinem a nákupy VTX-40 za roky 2023 až 2026.",
   "Čísla klienta se souborem a řádkem, odhady z dat, report o kvalitě dat a tabulky ukazatelů.",
   "Čtení souborů, převody jednotek, kontrola čísel",
   "Popis nálezů a návrh, co s nimi",
   "Se kterými čísly se počítá",
   "Software přečte všech 17 souborů a kontrola najde 42 věcí: jiné jednotky, zdvojený řádek, rozpor s zadáním. Skoro všechno se vyřeší samo nebo jedním kliknutím. Jedna věc čeká na člověka: cena dodavatele v zadání nesedí se skutečnými nákupy. AIVyzkumnik navrhne počítat s celým rozsahem a rozhodne člověk."],
  ["Reserse", "Krok 3 · Rešerše", "Rešerše: Deep Research u každé studie",
   "Každé zjištění je doslovná citace se zdrojem. Číslo bez citace do modelu neprojde.",
   "Veřejné zdroje k tomu, co data klienta neřeknou, např. cena povolenek na emise, délka povolování a daňové sazby.",
   "Veřejné vstupy s citací, zjištění podle analýz a právní ustanovení s datem znění.",
   "Hledá citaci doslova ve zdroji",
   "Hledání, čtení zdrojů a zjištění",
   "Která zjištění vstoupí do modelu",
   "Rešerše běží u každé studie. AIVyzkumnik hledá a čte zdroje, ale software každou citaci najde doslova ve zdroji, jinak číslo neprojde. Jméno klienta se do veřejného hledání neposílá. A rešerše se ptá i na to, jestli mezi možnostmi nechybí třeba druhý dodavatel."],
  ["Predpoklady", "Krok 4 · Předpoklady", "Předpoklady: každý vstup jako rozsah",
   "Žádné jedno číslo. Každý vstup má nejméně, nejspíš a nejvíc, a kdo za ním stojí.",
   "Čísla klienta, veřejné vstupy, právní ustanovení a odhady lidí uvedených jménem, např. cena Hanshinu 1 470 až 1 868 EUR/t.",
   "Rozsahy vstupů s garantem, propojené vstupy a pevná nastavení.",
   "Kontrola jednotek a zdrojů, zkušební výpočet vlivu",
   "Dohledání zdrojů, návrh rozsahů, dotazy na odborníky",
   "Každý rozsah a kdo za ním stojí",
   "Model má 67 vstupů. Software je seřadí podle toho, jak moc hýbou výsledkem, a nahoru dá nejslabší místa: dva úsudky, které odhadl jen jeden člověk. U těch metodika žádá druhého odborníka. Tím víme, kde je studie zranitelná, ještě před výpočtem."],
  ["Model", "Krok 5 · Model", "Model: pevný výpočet devíti možností",
   "Výpočet je pevný: stejné vstupy dají vždy přesně stejný výsledek. AI do něj nezasahuje.",
   "67 rozsahů vstupů, propojené vstupy, pevná nastavení (diskontní a daňová sazba) a 9 variant: 8 lokalit a další nákup.",
   "Běh modelu: uložený a opakovatelný výpočet všech variant.",
   "Celý výpočet i vyzkoušené modely",
   "Sestavení modelu ze schválených kroků a vysvětlení",
   "Kdy se model zmrazí a spočítá",
   "Model je srdce pevné metodiky. Spočítá všech devět možností a všem dá stejné podmínky, takže srovnání je férové. Opakovaný výpočet dá přesně totéž. Sem patří i Aramovy vyzkoušené modely: odpovídají jen tam, kde prošly zkouškou. Jeden prošel, jeden zatím ne a jeden chybí."],
  ["Vysledky", "Krok 6 · Výsledky", "Výsledky: kdo vyhrává a co by to obrátilo",
   "Skóre podle cílů klienta, včetně možnosti dál nakupovat. Remíza je remíza.",
   "Běh modelu a zamčené váhy cílů: úspora 50 %, velká ztráta 33 %, včasný start 17 %.",
   "Výsledky se stupněm jistoty: skóre, pořadí, remíza a co by výsledek obrátilo.",
   "Skóre, pořadí, remíza i co by výsledek obrátilo",
   "Vysvětlení a pohledy, o které si řeknete",
   "Zjišťovat dál, nebo psát zprávu",
   "Výsledek: stavět se vyplatí, pokud vydrží dnešní cena dodavatele. Kde, to zatím rozhodnuté není: Odrzyca a Kamenec jsou od sebe půl bodu, to je remíza. Software to řekne otevřeně a ukáže, co rozhodne: stanovisko úřadu a cena dodavatele. Kdyby cena klesla, vyhraje další nákup."],
  ["Sociomapa", "Krok 7 · Sociomapa", "Sociomapa: proč je pořadí těsné",
   "Výška ukazuje, jak dobře lokalita plní cíle. Blízko sebe stojí ty, které jsou si podobné.",
   "Otázka a váhy, tabulka deseti ukazatelů pro 8 lokalit a výsledky modelu pro každou variantu.",
   "Mapy, jejich zkoušky a tabulky vedle nich.",
   "Poloha, výška i zkoušky map",
   "Slovní čtení mapy a zkoušky „co kdyby“",
   "Jestli mapu použít ve zprávě",
   "Sociomapa ukáže na jeden pohled, proč je pořadí těsné: tři nejlepší lokality stojí nahoře a u sebe. Vpravo dole je stejná mapa ve 3D. Mapy kreslí pevná metoda a procházejí zkouškami. Druhá mapa se ještě překreslí Aramovou metodou a zkouška s připravenou odpovědí zatím neproběhla."],
  ["Osnova", "Krok 8 · Osnova zprávy", "Osnova: nejdřív body, každý se zdrojem",
   "Zpráva se skládá z bodů. Dokud některému chybí zdroj, osnovu nejde uzavřít.",
   "Výsledky se stupněm jistoty, mapy se zkouškami, zjištění podle analýz s citací a report o kvalitě dat.",
   "Uzavřená osnova: každý bod s vizualizací a dokladem.",
   "Kontrola, že každý bod má zdroj",
   "Kapitoly a body z výsledků a rešerše",
   "Co ve zprávě zazní a co je úsudek",
   "Než se napíše jediná věta, postaví se osnova: co zpráva řekne a čím je to podložené. Vlevo kapitoly, uprostřed body, vpravo opora vybraného bodu. Bod bez zdroje nejde dál."],
  ["Zprava", "Krok 9 · Zpráva", "Zpráva: posouzení, schválení, stažení",
   "Čísla ve zprávě jsou zamčená. Schválit jde až po nezávislém posouzení.",
   "Uzavřená osnova: 37 bodů v deseti kapitolách, každý se svým dokladem.",
   "Schválený report: interní verze a verze pro klienta v DOCX a PDF.",
   "Čísla, tabulky a kontrola opory tvrzení",
   "Text z osnovy a jeho úpravy",
   "Konečné znění, posouzení a schválení",
   "AIVyzkumnik napíše text z uzavřené osnovy, ale čísla v něm jsou zamčená: pocházejí z výpočtu a nedají se přepsat. Text upravujete přímo. Před schválením projde zpráva nezávislým posouzením: pět otázek pro člověka, který studii nestavěl."],
];

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "AIA: jedna studie od zadání po zprávu";
  pres.author = "AIA";

  pres.defineSlideMaster({ title: "TITLE_DARK", background: { color: H.ink }, objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.1, w: 11.7, h: 1.7, fontFace: "Cambria", fontSize: 46, bold: true, color: "FFFFFF", valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.0, w: 10.8, h: 1.2, fontSize: 20, color: "C9D3D8", valign: "top", align: "left", margin: 0 }, text: "" } } ] });
  pres.defineSlideMaster({ title: "CONTENT", background: { color: "FFFFFF" }, objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.32, w: 12.1, h: 0.7, fontFace: "Cambria", fontSize: 30, bold: true, color: H.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 1.03, w: 12.1, h: 0.45, fontSize: 16, color: H.muted, valign: "top", align: "left", margin: 0 }, text: "" } },
    { text: { text: "AIA · jedna studie od zadání po zprávu · ChemVitro je smyšlený klient, čísla jsou ilustrační", options: { x: 0.6, y: 7.05, w: 9, h: 0.28, fontSize: 10, color: "8A949C", margin: 0 } } } ],
    slideNumber: { x: 12.3, y: 7.05, w: 0.4, h: 0.28, fontSize: 10, color: "8A949C", align: "right" } });

  const I = {
    gear: await icon(fa.FaGears, "FFFFFF"), ai: await icon(fa.FaWandMagicSparkles, "FFFFFF"), you: await icon(fa.FaUserCheck, "FFFFFF"),
    chat: await icon(fa.FaComments, "FFFFFF"), src: await icon(fa.FaLink, "FFFFFF"), lock: await icon(fa.FaLock, "FFFFFF"),
    down: await icon(fa.FaArrowDown, H.world), right: await icon(fa.FaArrowRight, H.world), factory: await icon(fa.FaIndustry, "FFFFFF"),
    file: await icon(fa.FaFileLines, "FFFFFF"), check: await icon(fa.FaCheck, "FFFFFF"), flag: await icon(fa.FaFlag, "FFFFFF"),
  };
  const badge = (s, ic, x, y, d, color, shape) => {
    s.addShape(shape === "sq" ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.OVAL, { x, y, w: d, h: d, rectRadius: d * 0.22, fill: { color }, line: { color, width: 0 } });
    s.addImage({ data: ic, x: x + d * 0.24, y: y + d * 0.24, w: d * 0.52, h: d * 0.52 });
  };
  const T = (s, text, o) => s.addText(text, Object.assign({ margin: 0, isTextBox: true, valign: "top" }, o));
  const content = (title, lead, section) => {
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
    s.addText(title, { placeholder: "title" }); if (lead) s.addText(lead, { placeholder: "body" }); return s;
  };

  // ---------- 1 title ----------
  pres.addSection({ title: "Úvod" });
  let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Úvod" });
  s.addText("Jedna studie od zadání po zprávu", { placeholder: "title" });
  s.addText("Co software AIA ve studii dělá, jak v něm pracuje metodika a co do každého kroku vstupuje a co z něj vychází", { placeholder: "body" });
  badge(s, I.factory, 0.8, 1.0, 0.8, H.teal);
  T(s, "Celou dobu jeden příklad: smyšlená firma ChemVitro. Postavit vlastní závod, a na které z osmi lokalit? Nebo dál nakupovat od dodavatele?",
    { x: 0.8, y: 6.0, w: 11.5, h: 0.7, fontSize: 14, color: "8FA3AD" });
  s.addNotes("Dnes neukazuji celý produkt, ale jen to podstatné: jednu studii od začátku do konce. Uvidíte skutečné obrazovky z kresby softwaru a vedle každé, jak v ní pracuje metodika, co do kroku vstupuje a co z něj vychází. Příklad je smyšlená firma ChemVitro a čísla jsou ilustrační.");

  // ---------- 2 the principle ----------
  pres.addSection({ title: "Princip" });
  s = content("Kdo co dělá: pevná metoda, AI a člověk", "Tahle hranice platí v každém kroku studie a na každé obrazovce je vidět.", "Princip");
  const cols = [
    [I.gear, H.teal, "sq", H.soft, H.border, "Počítá pevná metoda", "Metodiky a modely",
     ["Váhy z odpovědí klienta", "Výpočet modelu pro 9 možností", "Skóre, pořadí a remíza", "Sociomapy a jejich zkoušky", "Kontrola zdrojů a čísel"],
     "Stejné vstupy dají vždy stejný výsledek."],
    [I.ai, H.ai, "ov", H.aiwash, H.aiedge, "Připravuje AIVyzkumnik", "To, co do metody vstupuje",
     ["Deep Research a zjištění", "Návrh otázek, cílů a rozsahů", "Popis nálezů v datech", "Osnova a text zprávy", "Vysvětlení výsledků"],
     "U všeho je vidět zdroj a postup."],
    [I.you, H.you, "ov", H.youwash, H.youedge, "Rozhodujete vy", "Člověk má poslední slovo",
     ["Potvrdí otázky studie", "Zamkne cíle před výsledky", "Vybere čísla a zjištění", "Schválí každý krok", "Schválí zprávu po posouzení"],
     "Bez schválení nejde nic dál."],
  ];
  cols.forEach(([ic, col, shp, wash, edge, h, sub, items, foot], i) => {
    const x = 0.6 + i * 4.1, w = 3.85, y = 1.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 4.45, rectRadius: 0.12, fill: { color: wash }, line: { color: edge, width: 1 } });
    badge(s, ic, x + 0.25, y + 0.25, 0.62, col, shp);
    T(s, h, { x: x + 1.0, y: y + 0.24, w: w - 1.15, h: 0.4, fontSize: 18, bold: true, color: H.ink });
    T(s, sub, { x: x + 1.0, y: y + 0.62, w: w - 1.15, h: 0.32, fontSize: 13, color: H.muted });
    T(s, items.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < items.length - 1 } })),
      { x: x + 0.3, y: y + 1.15, w: w - 0.5, h: 2.4, fontSize: 14, color: H.ink, paraSpaceAfter: 6 });
    T(s, foot, { x: x + 0.3, y: y + 3.75, w: w - 0.5, h: 0.5, fontSize: 14, bold: true, color: col === H.you ? H.youink : col, valign: "middle" });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 6.35, w: 12.1, h: 0.55, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: H.border, width: 1 } });
  badge(s, I.chat, 0.72, 6.41, 0.43, H.ai);
  T(s, [{ text: "Jedna konverzace se AIVyzkumníkem ", options: { bold: true } }, { text: "vede celou studii. Ví, co máte otevřené, změnu udělá přímo na stránce a každá jde vrátit." }],
    { x: 1.3, y: 6.35, w: 11.3, h: 0.55, fontSize: 14, color: H.ink, valign: "middle" });
  s.addNotes("Nejdůležitější slajd. V softwaru držíme ostrou hranici. Metodiky a modely jsou pevné: počítají váhy, model, skóre i mapy a stejné vstupy dají vždy stejný výsledek. Umělá inteligence připravuje to, co do nich vstupuje: rešerši, návrhy, popisy, osnovu a text. A u všeho, co připraví, je vidět, odkud to je a jak to vzniklo. Rozhoduje vždy člověk. Na každé obrazovce uvidíte tyhle tři barvy.");

  // ---------- 3 the journey ----------
  pres.addSection({ title: "Cesta studie" });
  s = content("Cesta studie: co vstupuje a co vychází", "Devět kroků v pěti částech. Výstup jednoho kroku je vstupem dalšího.", "Cesta studie");
  const groups = [["ZADÁNÍ", 1], ["VÝZKUM", 2], ["ANALÝZA", 4], ["NÁVRH", 1], ["PSANÍ", 1]];
  const steps = [["Zadání", "otázky, cíle a priority, zamčené"], ["Data", "ověřená čísla klienta"], ["Rešerše", "zjištění s citací"],
    ["Předpoklady", "67 vstupů s rozsahem"], ["Model", "spočítaných 9 možností"], ["Výsledky", "skóre a co by je obrátilo"],
    ["Sociomapa", "dvě mapy"], ["Osnova zprávy", "37 bodů se zdrojem"], ["Zpráva", "schválená zpráva"]];
  const sw = 12.1 / 9; let gi = 0;
  groups.forEach(([g, n], k) => {
    const gx = 0.6 + gi * sw, col = k === 2 ? H.teal : H.ink;
    s.addShape(pres.shapes.RECTANGLE, { x: gx + 0.03, y: 1.9, w: n * sw - 0.06, h: 0.05, fill: { color: col }, line: { color: col, width: 0 } });
    T(s, g, { x: gx + 0.03, y: 2.0, w: n * sw, h: 0.3, fontSize: 11, bold: true, color: col, charSpacing: 2 });
    gi += n;
  });
  T(s, "Popis a soubory klienta", { x: 0.6, y: 2.45, w: 3, h: 0.3, fontSize: 12, color: H.muted, italic: true });
  steps.forEach(([nm, out], i) => {
    const x = 0.6 + i * sw + 0.03, w = sw - 0.06;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.85, w, h: 1.05, rectRadius: 0.08, fill: { color: H.soft }, line: { color: H.border, width: 1 } });
    T(s, String(i + 1), { x: x + 0.1, y: 2.92, w: 0.5, h: 0.35, fontFace: "Cambria", fontSize: 18, bold: true, color: H.teal });
    T(s, nm, { x: x + 0.1, y: 3.3, w: w - 0.15, h: 0.55, fontSize: 13, bold: true, color: H.ink });
    s.addImage({ data: I.down, x: x + w / 2 - 0.1, y: 4.0, w: 0.2, h: 0.2 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.3, w, h: 0.95, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: H.teal, width: 1 } });
    T(s, out, { x: x + 0.08, y: 4.3, w: w - 0.16, h: 0.95, fontSize: 11.5, color: H.ink, align: "center", valign: "middle" });
  });
  T(s, "výstup kroku", { x: 0.6, y: 5.32, w: 3, h: 0.3, fontSize: 11, color: H.muted, italic: true });
  // three facts
  const facts = [[I.lock, H.teal, "Cíle se zamykají před výsledky", "Výsledek se nedá dodatečně přizpůsobit."],
    [I.src, H.ai, "Každé číslo má zdroj", "Soubor klienta, citace, nebo jmenovaný odborník."],
    [I.you, H.you, "Každý krok schvaluje člověk", "Na každé obrazovce je nahoře „Čeká na vás“."]];
  facts.forEach(([ic, col, h, t], i) => {
    const x = 0.6 + i * 4.1;
    badge(s, ic, x, 5.85, 0.5, col);
    T(s, h, { x: x + 0.65, y: 5.82, w: 3.3, h: 0.35, fontSize: 14, bold: true, color: H.ink });
    T(s, t, { x: x + 0.65, y: 6.18, w: 3.3, h: 0.6, fontSize: 12.5, color: H.muted });
  });
  s.addNotes("Takhle vypadá celá cesta. Devět kroků v pěti částech: zadání, výzkum, analýza, návrh a psaní. Pod každým krokem je, co z něj vychází, a to je vstupem dalšího. Teď projdeme obrazovku po obrazovce.");

  // ---------- 4-13 boards ----------
  pres.addSection({ title: "Obrazovky" });
  for (const [file, step, title, lead, inp, out, fix, ai, you, notes] of BOARDS) {
    s = content(title, lead, "Obrazovky");
    const bx = 0.6, by = 1.7, bw = 7.85, bh = bw * 1840 / 2880;
    s.addShape(pres.shapes.RECTANGLE, { x: bx - 0.02, y: by - 0.02, w: bw + 0.04, h: bh + 0.04, fill: { color: "FFFFFF" }, line: { color: "C9D0D5", width: 1 },
      shadow: { type: "outer", color: "13171B", opacity: 0.16, blur: 10, offset: 3, angle: 90 } });
    s.addImage({ path: IMG + file + ".png", x: bx, y: by, w: bw, h: bh, altText: "Obrazovka " + title });
    const px = 8.75, pw = 3.95;
    T(s, step.toUpperCase(), { x: px, y: 1.7, w: pw, h: 0.3, fontSize: 11, bold: true, color: H.teal, charSpacing: 1.5 });
    // input -> output
    T(s, "VSTUP", { x: px, y: 2.05, w: pw, h: 0.25, fontSize: 10, bold: true, color: H.muted, charSpacing: 1.5 });
    T(s, inp, { x: px, y: 2.3, w: pw, h: 0.9, fontSize: 13, color: H.ink });
    s.addImage({ data: I.down, x: px, y: 3.24, w: 0.18, h: 0.18 });
    T(s, "VÝSTUP", { x: px, y: 3.48, w: pw, h: 0.25, fontSize: 10, bold: true, color: H.muted, charSpacing: 1.5 });
    const sociomap = file === "Sociomapa";
    T(s, out, { x: px, y: 3.73, w: pw, h: 0.7, fontSize: 13, color: H.ink, bold: true });
    if (sociomap) {
      s.addImage({ path: IMG + "terrain3d.png", x: px + 0.45, y: 4.45, w: 2.9, h: 2.9 * 682 / 962 });
      T(s, "Stejná mapa ve 3D: výš = lépe plní cíle", { x: px, y: 6.55, w: pw, h: 0.3, fontSize: 11, color: H.muted, align: "center" });
    } else {
      const lanes = [[I.gear, H.teal, "sq", "Pevná metoda", fix], [I.ai, H.ai, "ov", "AIVyzkumnik", ai], [I.you, H.you, "ov", "Vy", you]];
      lanes.forEach(([ic, col, shp, h, t], i) => {
        const ly = 4.55 + i * 0.8;
        badge(s, ic, px, ly, 0.42, col, shp);
        T(s, h, { x: px + 0.55, y: ly - 0.04, w: pw - 0.55, h: 0.26, fontSize: 11, bold: true, color: col === H.you ? H.youink : col });
        T(s, t, { x: px + 0.55, y: ly + 0.2, w: pw - 0.55, h: 0.5, fontSize: 12.5, color: H.ink });
      });
    }
    s.addNotes(notes);
  }

  // ---------- 14 close ----------
  pres.addSection({ title: "Závěr" });
  s = content("Co klient dostane a co ještě doladíme", "Obrazovky jsou návrh. Pevné je to, jak studie postupuje; některá pravidla potvrdí metodik.", "Závěr");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.75, w: 5.9, h: 3.75, rectRadius: 0.12, fill: { color: H.swash }, line: { color: "B0D4DB", width: 1 } });
  badge(s, I.file, 0.85, 1.98, 0.55, H.teal);
  T(s, "Na konci studie klient dostane", { x: 1.55, y: 2.02, w: 4.8, h: 0.45, fontSize: 18, bold: true, color: H.ink, valign: "middle" });
  const got = ["Jasnou odpověď na své rozhodnutí, nebo otevřené „zatím remíza“ a co ji rozhodne", "Výsledek podle svých zamčených cílů a priorit",
    "Každé číslo se zdrojem: soubor, citace, nebo jmenovaný odborník", "Co by výsledek obrátilo, například cena dodavatele", "Zprávu, kterou před schválením posoudil druhý člověk"];
  T(s, got.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < got.length - 1 } })), { x: 0.9, y: 2.75, w: 5.4, h: 3.8, fontSize: 14.5, color: H.ink, paraSpaceAfter: 9 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.8, y: 1.75, w: 5.9, h: 3.75, rectRadius: 0.12, fill: { color: H.youwash }, line: { color: H.youedge, width: 1 } });
  badge(s, I.flag, 7.05, 1.98, 0.55, H.you);
  T(s, "Ještě doladíme s metodikem", { x: 7.75, y: 2.02, w: 4.8, h: 0.45, fontSize: 18, bold: true, color: H.ink, valign: "middle" });
  const open = ["Hranice remízy: 2 body jsou zatím příklad", "Mez investice: s jakou jistotou musí platit, určí klient", "Jak se z ukazatelů počítá blízkost na mapě",
    "Druhá mapa Aramovou metodou a zkouška s připravenou odpovědí", "Jak sbírat odborné úsudky od dvou lidí"];
  T(s, open.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < open.length - 1 } })), { x: 7.1, y: 2.75, w: 5.4, h: 3.8, fontSize: 14.5, color: H.ink, paraSpaceAfter: 9 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 5.8, w: 12.1, h: 0.95, rectRadius: 0.12, fill: { color: H.ink }, line: { color: H.ink, width: 0 } });
  [[I.gear, H.teal, "sq", "Pevná metoda počítá"], [I.ai, H.ai, "ov", "AIVyzkumnik připravuje"], [I.you, H.you, "ov", "Člověk rozhoduje"]].forEach(([ic, col, shp, t], i) => {
    const x = 0.9 + i * 4.0; badge(s, ic, x, 6.03, 0.5, col, shp);
    T(s, t, { x: x + 0.65, y: 5.8, w: 3.3, h: 0.95, fontSize: 16, bold: true, color: "FFFFFF", valign: "middle" });
  });
  s.addNotes("Na závěr: co klient na konci dostane, a otevřeně, co ještě doladíme. Postup studie je pevný. Některá pravidla, třeba hranici remízy nebo to, s jakou jistotou musí platit mez investice, ještě potvrdí metodik nebo klient. Obrazovky jsou návrh, který ladíme.");

  await pres.writeFile({ fileName: "/tmp/deck2/AIA-studie-od-zadani-po-zpravu.pptx" });
  await applyTheme("/tmp/deck2/AIA-studie-od-zadani-po-zpravu.pptx", THEME);
  console.log("done");
})();
