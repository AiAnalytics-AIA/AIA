const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(process.env.SKILL + "/scripts/apply_theme.js");

const THEME = {
  name: "AIA",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "13171B", lt1: "FFFFFF", dk2: "0F6577", lt2: "F1F3F4",
    accent1: "0F6577", accent2: "6650D8", accent3: "FF9050", accent4: "1D7A4E",
    accent5: "5D6872", accent6: "C22B2F", hlink: "0F6577", folHlink: "5641C4",
  },
};
const HEX = { ink: "13171B", teal: "0F6577", ai: "6650D8", you: "FF9050", youink: "A33A05", ok: "1D7A4E", world: "5D6872",
  muted: "48515A", border: "E2E5E8", shell: "F1F3F4", swash: "E1EFF2", aiwash: "F1EFFC", youwash: "FDEEE2", okwash: "E2F3EA" };

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "AIA: jak bude software vypadat a fungovat";
  pres.author = "AIA";
  const C = pres.SchemeColor;

  pres.defineSlideMaster({
    title: "TITLE_DARK",
    background: { color: HEX.ink },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.6, fontFace: "Cambria", fontSize: 46, bold: true, color: "FFFFFF", valign: "bottom", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.1, w: 10.5, h: 1.2, fontSize: 20, color: "C9D3D8", valign: "top", align: "left", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: "FFFFFF" },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.75, fontFace: "Cambria", fontSize: 32, bold: true, color: HEX.ink, valign: "middle", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 1.1, w: 12.1, h: 0.5, fontSize: 17, color: HEX.muted, valign: "top", align: "left", margin: 0 }, text: "" } },
      { text: { text: "AIA · software a metodika", options: { x: 0.6, y: 7.0, w: 6, h: 0.3, fontSize: 10, color: "8A949C", margin: 0 } } },
    ],
    slideNumber: { x: 12.3, y: 7.0, w: 0.4, h: 0.3, fontSize: 10, color: "8A949C", align: "right" },
  });

  const I = {
    pen: await icon(fa.FaPenToSquare, "FFFFFF"), file: await icon(fa.FaFileLines, "FFFFFF"), search: await icon(fa.FaMagnifyingGlass, "FFFFFF"),
    brain: await icon(fa.FaBrain, "FFFFFF"), chart: await icon(fa.FaChartColumn, "FFFFFF"), map: await icon(fa.FaMountainSun, "FFFFFF"),
    report: await icon(fa.FaFileSignature, "FFFFFF"), user: await icon(fa.FaUserCheck, "FFFFFF"), lock: await icon(fa.FaLock, "FFFFFF"),
    cloud: await icon(fa.FaCloud, "FFFFFF"), shield: await icon(fa.FaShieldHalved, "FFFFFF"), db: await icon(fa.FaDatabase, "FFFFFF"),
    gate: await icon(fa.FaDoorClosed, "FFFFFF"), robot: await icon(fa.FaRobot, "FFFFFF"), check: await icon(fa.FaCheck, "FFFFFF"),
    flask: await icon(fa.FaFlask, "FFFFFF"), route: await icon(fa.FaRoute, "FFFFFF"), question: await icon(fa.FaCircleQuestion, "FFFFFF"),
    layers: await icon(fa.FaLayerGroup, "FFFFFF"), coins: await icon(fa.FaCoins, "FFFFFF"), arrow: await icon(fa.FaArrowRight, HEX.world),
    arrowT: await icon(fa.FaArrowRight, HEX.teal), arrowO: await icon(fa.FaArrowDown, HEX.youink), factory: await icon(fa.FaIndustry, "FFFFFF"),
  };
  const badge = (s, ic, x, y, d, color) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color, width: 0 } });
    s.addImage({ data: ic, x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  };
  const numBadge = (s, n, x, y, d, color) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color }, line: { color, width: 0 } });
    s.addText(String(n), { x, y, w: d, h: d, align: "center", valign: "middle", fontSize: 15, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
  };
  const content = (title, lead, section) => {
    const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
    s.addText(title, { placeholder: "title" });
    if (lead) s.addText(lead, { placeholder: "body" });
    return s;
  };
  // A mock screen on the left, three numbered callouts on the right.
  const screenSlide = (title, lead, section, img, callouts, tag) => {
    const s = content(title, lead, section);
    const x = 0.6, y = 1.85, w = 8.5, h = w * 9 / 16;
    s.addShape(pres.shapes.RECTANGLE, { x: x - 0.02, y: y - 0.02, w: w + 0.04, h: h + 0.04, fill: { color: "FFFFFF" }, line: { color: "C9D0D5", width: 1 },
      shadow: { type: "outer", color: "13171B", opacity: 0.18, blur: 10, offset: 3, angle: 90 } });
    s.addImage({ path: img, x, y, w, h, altText: tag });
    let cy = 1.85;
    callouts.forEach(([color, head, text], i) => {
      numBadge(s, i + 1, 9.45, cy, 0.46, color);
      s.addText(head, { x: 10.05, y: cy - 0.03, w: 2.75, h: 0.5, fontSize: 16, bold: true, color: HEX.ink, valign: "middle", margin: 0, isTextBox: true });
      s.addText(text, { x: 10.05, y: cy + 0.48, w: 2.75, h: 0.95, fontSize: 13.5, color: HEX.muted, valign: "top", margin: 0, isTextBox: true });
      cy += 1.6;
    });
    return s;
  };

  // ---------- 1 title ----------
  pres.addSection({ title: "Úvod" });
  let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Úvod" });
  s.addText("AIA: od zadání klienta k doložitelnému doporučení", { placeholder: "title" });
  s.addText("Jak bude software vypadat, co umí a jak v sobě nese novou metodiku", { placeholder: "body" });
  s.addText("Příklad celou prezentací: fiktivní klient ChemVitro · nový závod: na které z osmi lokalit, nebo dál nakupovat?",
    { x: 0.8, y: 6.3, w: 11.5, h: 0.4, fontSize: 14, color: "8FA3AD", margin: 0, isTextBox: true });
  badge(s, I.factory, 0.8, 1.15, 0.8, HEX.teal);
  s.addNotes("Dnes za čtvrt hodiny: co AIA umí, jakou metodikou pracuje a jak to bude vypadat na obrazovce. Celou dobu jedeme na jednom příkladu, fiktivní firmě ChemVitro, která se rozhoduje, zda a kde postavit nový závod. Na konci poprosím o souhlas začít stavět.");

  // ---------- 2 capabilities ----------
  pres.addSection({ title: "Co AIA umí" });
  s = content("Co AIA umí", "Sedm schopností v jednom softwaru. Každou z nich dnes uvidíte na obrazovce.", "Co AIA umí");
  const caps = [
    [I.pen, HEX.teal, "Zapíše rozhodnutí", "Otázku klienta, varianty a jeho pravidlo pro výběr. Pravidlo se zmrazí před výpočtem."],
    [I.file, HEX.teal, "Přečte data klienta", "Každé číslo se stranou a řádkem, ověřené, s osobními údaji skrytými."],
    [I.search, HEX.ai, "Deep Research", "U každé studie: trh, konkurence, slabá místa a páky na zisk. Doslovné citace se zdrojem."],
    [I.brain, HEX.ai, "Otestované modely", "Odpovídají na otázky klienta a říkají, jak jisté si jsou. Bez zkoušky žádná odpověď klientovi."],
    [I.chart, HEX.teal, "Spočítá každou variantu", "Ve 20 000 možných budoucnostech. Verdikt dá pravidlo klienta, ne pocit."],
    [I.map, HEX.teal, "3D sociomapa", "Ukáže, které varianty patří k sobě a která slouží cíli nejlépe."],
    [I.report, HEX.teal, "Report s důkazem", "U každého čísla zdroj a stupeň jistoty. Word a PDF."],
    [I.user, HEX.you, "Člověk rozhoduje", "AI navrhuje. Každý krok schvaluje člověk, nic nejde ke klientovi bez schválení."],
  ];
  caps.forEach(([ic, col, h, t], i) => {
    const cx = 0.6 + (i % 4) * 3.07, cy = 1.95 + Math.floor(i / 4) * 2.45, last = i === 7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: 2.85, h: 2.2, rectRadius: 0.12,
      fill: { color: last ? HEX.youwash : (col === HEX.ai ? HEX.aiwash : "F7F8F9") }, line: { color: last ? "F6C9A8" : HEX.border, width: 1 } });
    badge(s, ic, cx + 0.22, cy + 0.22, 0.58, col);
    s.addText(h, { x: cx + 0.22, y: cy + 0.9, w: 2.45, h: 0.4, fontSize: 16, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
    s.addText(t, { x: cx + 0.22, y: cy + 1.3, w: 2.45, h: 0.8, fontSize: 12.5, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Tohle je celý software na jedné stránce. Sedm schopností a jedna zásada: rozhoduje člověk. Fialové jsou části, kde pracuje umělá inteligence: rešerše a modely. Teal je to, co software dělá sám, podle pevných pravidel.");

  // ---------- 3 methodology ----------
  pres.addSection({ title: "Metodika" });
  s = content("Metodika v pěti pravidlech", "Software tato pravidla nejen popisuje, ale vynucuje: bez nich krok nejde dokončit.", "Metodika");
  const rules = [
    ["Jedno rozhodnutí, jedno pravidlo", "Klient předem řekne, podle čeho vybíráme. Pravidlo se zmrazí dřív, než uvidíme jakékoli výsledky."],
    ["Každý vstup je rozpětí", "Nízká, pravděpodobná a vysoká hodnota. Spočítáme tisíce možných budoucností, ne jeden odhad."],
    ["Rešerše u každé studie", "Deep Research přinese kontext klienta. Nikdy si nevymyslí číslo klienta a každý nález je citace se zdrojem."],
    ["Modely jen po zkoušce", "Model smí odpovídat klientovi, až když prošel zkouškou na datech, která neviděl. Jinak řekne „nevím“."],
    ["U každého čísla zdroj a jistota", "Šest stupňů jistoty jde s číslem až do reportu. AI navrhuje, člověk schvaluje."],
  ];
  rules.forEach(([h, t], i) => {
    const ry = 1.9 + i * 0.98;
    s.addText(String(i + 1), { x: 0.6, y: ry, w: 0.7, h: 0.8, fontFace: "Cambria", fontSize: 40, bold: true, color: HEX.teal, margin: 0, valign: "middle", isTextBox: true });
    s.addText(h, { x: 1.4, y: ry + 0.02, w: 6.4, h: 0.38, fontSize: 18, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
    s.addText(t, { x: 1.4, y: ry + 0.4, w: 6.4, h: 0.5, fontSize: 13.5, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
  });
  // the six grades
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.4, y: 1.9, w: 4.3, h: 4.75, rectRadius: 0.12, fill: { color: "F7F8F9" }, line: { color: HEX.border, width: 1 } });
  s.addText("Šest stupňů jistoty", { x: 8.7, y: 2.1, w: 3.8, h: 0.4, fontSize: 17, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
  const grades = [["výpočet", "2A78D6", "prostý výpočet z přijatých vstupů"], ["odhad", "B0285F", "statistický odhad, vždy s rozpětím"], ["z dat klienta", "4A3AA7", "přečteno z vlastních souborů klienta"],
    ["veřejný zdroj", "C2410C", "citace z uloženého veřejného zdroje"], ["úsudek", "46376D", "názor jmenované osoby, označený"], ["právní předpis", HEX.world, "citovaný předpis s datem verze"]];
  grades.forEach(([g, col, t], i) => {
    const gy = 2.65 + i * 0.64;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.7, y: gy, w: 1.5, h: 0.36, rectRadius: 0.18, fill: { color: "FFFFFF" }, line: { color: col, width: 1.25 } });
    s.addText(g, { x: 8.7, y: gy, w: 1.5, h: 0.36, fontSize: 12, bold: true, color: col, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText(t, { x: 10.3, y: gy - 0.04, w: 2.3, h: 0.46, fontSize: 11.5, color: HEX.muted, valign: "middle", margin: 0, isTextBox: true });
  });
  s.addNotes("Tohle je jádro nové metodiky. Pět pravidel. Důležité: nejsou to jen dobré úmysly v příručce. Software je vynucuje. Bez zmrazeného pravidla neuvidíte výsledek, bez zdroje číslo neprojde do reportu, bez zkoušky model nemluví ke klientovi. Vpravo šest stupňů jistoty, které nese každé číslo.");

  // ---------- 4 nine steps ----------
  pres.addSection({ title: "Jedna studie" });
  s = content("Jedna studie, devět kroků", "ChemVitro: postavit závod, a kde? Nebo dál nakupovat? Takhle ji software provede od zadání po report.", "Jedna studie");
  const groups = [["ZADÁNÍ", 1, HEX.ink], ["VSTUPY", 3, HEX.ink], ["VÝPOČET", 1, HEX.ink], ["VÝSLEDKY", 2, HEX.teal], ["PŘEDÁNÍ", 2, HEX.ink]];
  const steps = [["Zadání", "9 variant a zmrazené pravidlo"], ["Data", "soubory klienta, ověřená čísla"], ["Rešerše", "Deep Research: kontext klienta"],
    ["Předpoklady", "každý vstup jako rozpětí"], ["Model", "20 000 budoucností + Aramovy modely"], ["Výsledky", "verdikt podle pravidla"],
    ["Sociomapa", "3D mapa variant"], ["Osnova reportu", "jen doložené body"], ["Report", "schválený, Word a PDF"]];
  const sw = 12.1 / 9; let gi = 0;
  groups.forEach(([g, n, col]) => {
    const gx = 0.6 + gi * sw;
    s.addShape(pres.shapes.RECTANGLE, { x: gx + 0.03, y: 2.05, w: n * sw - 0.06, h: 0.05, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(g, { x: gx + 0.03, y: 2.15, w: n * sw, h: 0.3, fontSize: 11, bold: true, color: col, charSpacing: 2, margin: 0, isTextBox: true });
    gi += n;
  });
  steps.forEach(([nm, t], i) => {
    const x = 0.6 + i * sw + 0.03, w = sw - 0.06, research = i === 2 || i === 4;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.55, w, h: 1.85, rectRadius: 0.08, fill: { color: research ? HEX.aiwash : "F7F8F9" }, line: { color: research ? "D3CCF6" : HEX.border, width: 1 } });
    s.addText(String(i + 1), { x: x + 0.12, y: 2.65, w: 0.5, h: 0.4, fontFace: "Cambria", fontSize: 20, bold: true, color: research ? HEX.ai : HEX.teal, margin: 0, isTextBox: true });
    s.addText(nm, { x: x + 0.12, y: 3.05, w: w - 0.2, h: 0.5, fontSize: 13.5, bold: true, color: HEX.ink, margin: 0, valign: "top", isTextBox: true });
    s.addText(t, { x: x + 0.12, y: 3.62, w: w - 0.2, h: 0.75, fontSize: 11, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
    badge(s, I.check, x + w / 2 - 0.17, 4.5, 0.34, HEX.you);
  });
  s.addText("Na konci každého kroku schvaluje člověk", { x: 0.6, y: 4.9, w: 12.1, h: 0.35, fontSize: 13, color: HEX.youink, bold: true, align: "center", margin: 0, isTextBox: true });
  // roles
  const roles = [["Klient", HEX.world, "dá zadání a soubory, potvrdí pravidlo, dostane report"], ["Výzkumník", HEX.you, "vede studii a schvaluje každý krok"],
    ["AIVyzkumnik", HEX.ai, "AI vedoucí výzkumu: navrhuje, ptá se, dělá rešerši"], ["AIA sama", HEX.ink, "kontroluje, počítá a hlídá pravidla"]];
  roles.forEach(([r, col, t], i) => {
    const rx = 0.6 + i * 3.07;
    s.addShape(pres.shapes.OVAL, { x: rx, y: 5.62, w: 0.24, h: 0.24, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(r, { x: rx + 0.35, y: 5.5, w: 2.6, h: 0.45, fontSize: 15, bold: true, color: HEX.ink, margin: 0, valign: "middle", isTextBox: true });
    s.addText(t, { x: rx + 0.35, y: 5.95, w: 2.6, h: 0.7, fontSize: 12, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Každá studie má stejnou kostru: devět kroků v pěti skupinách. Fialově jsou kroky, kde pracuje AI: rešerše a modely. Pod každým krokem je oranžové schválení: krok neskončí, dokud ho člověk neschválí. Dole čtyři role: klient, náš výzkumník, AIVyzkumnik jako AI vedoucí výzkumu a software sám.");

  // ---------- 5 Zadání ----------
  screenSlide("Krok 1: zadání a pravidlo klienta", "Než se cokoli spočítá, je zapsané, o čem se rozhoduje a podle čeho.", "Jedna studie", "/tmp/deck/img/zadani.png", [
    [HEX.teal, "9 variant", "Osm lokalit a možnost dál nakupovat. Nic se nepřidá potichu."],
    [HEX.you, "Zmrazené pravidlo", "Jeden cíl, čtyři podmínky. Potvrdí ho klient a zmrazí výzkumník."],
    [HEX.ai, "AIVyzkumnik se ptá", "Navrhuje doplnění, ale každou změnu přijme nebo zamítne člověk."],
  ], "Obrazovka Zadání");
  s = pres._slides[pres._slides.length - 1];
  s.addNotes("Obrazovka zadání. Klíčový moment metodiky: pravidlo klienta se zmrazí dřív, než kdokoli uvidí výsledky. Tím se nedá výsledek přizpůsobit dodatečně. Vpravo AI, která se ptá na to nejdůležitější, ale rozhoduje člověk. Do dalšího kroku se dá jít až po pěti kontrolách připravenosti.");

  // ---------- 6 Rešerše ----------
  screenSlide("Krok 3: Deep Research u každé studie", "Rešerše najde kontext klienta: slabá místa, řešení a páky na zisk.", "Jedna studie", "/tmp/deck/img/reserse.png", [
    [HEX.ai, "Citace se zdrojem", "Každý nález je doslovná citace s uloženou stránkou. Člověk ho ověří."],
    [HEX.you, "Cena pod kontrolou", "Každý placený běh má předem strop ceny a schválení."],
    [HEX.teal, "Nálezy jdou dál", "Do modelů, do 3D mapy, do obsahu reportu a do hlavní databáze, aby se modely učily."],
  ], "Obrazovka Rešerše");
  s = pres._slides[pres._slides.length - 1];
  s.addNotes("Deep Research běží u každé studie, i když máme model, který na otázku umí odpovědět. Důvod: každý klient má svůj kontext, a naše práce je najít jeho slabá místa a řešení. Cíl bývá vyšší zisk. Pojistky: každý nález je citace se zdrojem, rešerše nikdy nedoplní číslo klienta a každý placený běh má strop ceny.");

  // ---------- 7 Aram's models ----------
  pres.addSection({ title: "Modely" });
  s = content("Modely AIA: otázka dovnitř, otestovaná odpověď ven", "Aramův systém se přestaví uvnitř AIA: jeden software, stejný cloud, stejná pravidla.", "Modely");
  const flow = [[I.question, HEX.world, "Otázka klienta", "zapsaná v Zadání"], [I.layers, HEX.ai, "Vrstva otázek", "převede ji na záznam; člověk potvrdí každé pole"],
    [I.route, HEX.teal, "Směrovač", "najde model, který otázku pokrývá; pevná pravidla"], [I.brain, HEX.teal, "Otestované modely", "insolvence, veřejné zakázky, přežití nových firem"],
    [I.check, HEX.ok, "Odpověď s jistotou", "stupeň jistoty, zdroj a meze modelu"]];
  const fw = 2.15, fg = 0.34;
  flow.forEach(([ic, col, h, t], i) => {
    const fx = 0.6 + i * (fw + fg);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: fx, y: 2.0, w: fw, h: 1.95, rectRadius: 0.1, fill: { color: "FFFFFF" }, line: { color: col, width: 1.5 } });
    badge(s, ic, fx + 0.18, 2.17, 0.52, col);
    s.addText(h, { x: fx + 0.18, y: 2.78, w: fw - 0.3, h: 0.38, fontSize: 15, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
    s.addText(t, { x: fx + 0.18, y: 3.15, w: fw - 0.3, h: 0.75, fontSize: 11.5, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
    if (i < 4) s.addImage({ data: I.arrow, x: fx + fw + 0.07, y: 2.83, w: 0.2, h: 0.2 });
  });
  // research enriches
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 4.2, w: 12.1, h: 0.55, rectRadius: 0.08, fill: { color: HEX.aiwash }, line: { color: "D3CCF6", width: 1 } });
  badge(s, I.search, 0.72, 4.26, 0.42, HEX.ai);
  s.addText([{ text: "Deep Research ", options: { bold: true, color: HEX.ai } }, { text: "obohatí každou odpověď o kontext klienta, aktuální fakta a zdroje.", options: { color: HEX.ink } }],
    { x: 1.3, y: 4.2, w: 11.2, h: 0.55, fontSize: 14, valign: "middle", margin: 0, isTextBox: true });
  // no model path
  s.addText("Když model chybí nebo není dost jistý", { x: 0.6, y: 4.98, w: 7, h: 0.35, fontSize: 14, bold: true, color: HEX.youink, margin: 0, isTextBox: true });
  const np = [["Další kolo rešerše", HEX.ai], ["Žádost o nový model", HEX.world], ["Kliknutí vlastníka", HEX.you], ["Jedna zkouška na roce 2026, který model neviděl", HEX.teal], ["Registrace do knihovny", HEX.ok]];
  const nw = [1.85, 2.0, 1.75, 3.2, 2.0]; let nx = 0.6;
  np.forEach(([t, col], i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: nx, y: 5.4, w: nw[i], h: 0.62, rectRadius: 0.31, fill: { color: "FFFFFF" }, line: { color: col, width: 1.5 } });
    s.addText(t, { x: nx + 0.1, y: 5.4, w: nw[i] - 0.2, h: 0.62, fontSize: 12.5, bold: true, color: HEX.ink, align: "center", valign: "middle", margin: 0, isTextBox: true });
    if (i < 4) s.addImage({ data: I.arrowT, x: nx + nw[i] + 0.04, y: 5.6, w: 0.18, h: 0.18 });
    nx += nw[i] + 0.27;
  });
  s.addText("Hlavní databáze v cloudu AIA v EU: veřejná data a ověřené nálezy, ze kterých se modely učí. Pro volbu lokality ChemVitro model zatím není: odpoví výpočet a rešerše, a vznikne žádost o nový model.",
    { x: 0.6, y: 6.2, w: 12.1, h: 0.6, fontSize: 12.5, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
  s.addNotes("Tohle je Aramova část a všechno, co k ní patří. Otázka projde vrstvou otázek, kde ji člověk potvrdí, směrovač najde model, který ji pokrývá, a model odpoví i se stupněm jistoty. Dnes prošly zkouškou modely pro insolvence, veřejné zakázky a přežití nových firem. Když model chybí, nic se nevymýšlí: proběhne další rešerše a vznikne žádost o nový model. Ten se učí jen na moje kliknutí a jednou se otestuje na datech roku 2026, která nikdy neviděl. Klientovi smí jít jen otestovaná odpověď s potvrzenými licencemi dat. Rozhodnutí: Aramův systém se nestaví vedle, ale uvnitř AIA, na stejném cloudu.");

  // ---------- 8 Výsledky ----------
  pres.addSection({ title: "Výsledky" });
  screenSlide("Kroky 5 a 6: výpočet a verdikt", "Každá varianta ve 20 000 možných budoucnostech. Verdikt dá zmrazené pravidlo klienta.", "Výsledky", "/tmp/deck/img/vysledky.png", [
    [HEX.teal, "Střed a rozpětí", "Typický výsledek a rozpětí 90 % budoucností, ne jedno číslo."],
    [HEX.ok, "Pravidlo rozhodne", "Splněno nebo nesplněno u každé podmínky. Ověřeno i při jiné diskontní sazbě."],
    [HEX.ai, "Co ještě zjistit", "Software seřadí otázky podle toho, jak moc by změnily výsledek, a navrhne další rešerši."],
  ], "Obrazovka Výsledky");
  s = pres._slides[pres._slides.length - 1];
  s.addNotes("Výsledky. U každé lokality vidíme střední výsledek, rozpětí a šanci, že porazí nákup. Doporučení nedává pocit ani AI, ale pravidlo klienta zmrazené na začátku. A software řekne, co by výsledek změnilo nejvíc: tam má jít další kolo rešerše. Čísla na obrazovce jsou ilustrační.");

  // ---------- 9 Sociomapa ----------
  screenSlide("Krok 7: 3D sociomapa", "Jeden obraz, který ukáže, které varianty patří k sobě a která slouží cíli nejlépe.", "Výsledky", "/tmp/deck/img/sociomapa.png", [
    [HEX.teal, "Výška = cíl", "Čím výš a tepleji, tím lépe varianta slouží cíli klienta."],
    [HEX.teal, "Blízkost = podobnost", "Lokality, kterým se daří ve stejných budoucnostech, stojí u sebe."],
    [HEX.you, "Mapa se zkouší", "Test proti náhodě a zkouška s vloženou odpovědí. Mapa verdikt podpírá, nikdy sama nedoporučuje."],
  ], "Obrazovka Sociomapa ve 3D");
  s = pres._slides[pres._slides.length - 1];
  s.addNotes("Sociomapa je náš rozlišující prvek. Výška říká, jak dobře varianta slouží cíli, blízkost říká, které varianty se chovají podobně. Lokality A a B jsou vysoko a blízko sebe: obě jsou silné ze stejných důvodů. Mapa počítá podle Aramova pravidla blízkosti, každá prochází testem proti náhodě a metodik ji schvaluje. Mapa doporučení podpírá, sama nedoporučuje.");

  // ---------- 10 Report ----------
  screenSlide("Kroky 8 a 9: osnova a report", "Nejdřív holé body, každý se zdrojem. Teprve potom text pro klienta.", "Výsledky", "/tmp/deck/img/report.png", [
    [HEX.teal, "Zdroj u každého čísla", "Stupeň jistoty a odkaz na zdroj jdou s číslem až do reportu."],
    [HEX.you, "Kontrola před schválením", "Tvrzení bez opory v osnově se označí. Do schválení nese report „KONCEPT“."],
    [HEX.ok, "Jedna schválená verze", "Klient dostane přesně tu verzi, kterou člověk schválil, ve Wordu a PDF."],
  ], "Obrazovka Report");
  s = pres._slides[pres._slides.length - 1];
  s.addNotes("Report. Nejdřív se postaví osnova z doložených bodů, pak teprve text. U každého čísla je stupeň jistoty a zdroj. Cokoli, co osnova nemá, software označí. Klient dostane jednu schválenou verzi.");

  // ---------- 11 Technology ----------
  pres.addSection({ title: "Technika" });
  s = content("Technika jednoduše: jeden software v cloudu AIA v EU", "Čtyři vrstvy, jedna aplikace. Všechny čtyři už ve vývojovém prostředí běží; rozšiřujeme je.", "Technika");
  const layers = [[I.layers, HEX.teal, "Obrazovky", "Webová aplikace: devět kroků studie, schvalování, report"],
    [I.robot, HEX.ai, "AIVyzkumnik a postup studie", "Vede studii, hlídá pořadí kroků a schválení"],
    [I.flask, HEX.teal, "Výpočty, modely a rešerše", "Pracovní linka, která počítá budoucnosti, mapy a modely"],
    [I.db, HEX.ink, "Data", "Databáze studií, archiv souborů, hlavní databáze, hlídaná data 2026"]];
  layers.forEach(([ic, col, h, t], i) => {
    const ly = 1.9 + i * 1.18;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: ly, w: 7.4, h: 1.0, rectRadius: 0.1, fill: { color: i === 1 ? HEX.aiwash : "F7F8F9" }, line: { color: i === 1 ? "D3CCF6" : HEX.border, width: 1 } });
    badge(s, ic, 0.8, ly + 0.22, 0.56, col);
    s.addText(h, { x: 1.55, y: ly + 0.1, w: 6.2, h: 0.4, fontSize: 16, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
    s.addText(t, { x: 1.55, y: ly + 0.5, w: 6.2, h: 0.42, fontSize: 13, color: HEX.muted, margin: 0, isTextBox: true });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.45, y: 1.75, w: 7.7, h: 4.85, rectRadius: 0.14, fill: { type: "none" }, line: { color: HEX.teal, width: 1.25, dashType: "dash" } });
  s.addText("Zabezpečený cloud AIA v EU (Amazon Web Services)", { x: 0.6, y: 6.62, w: 7.4, h: 0.3, fontSize: 12, bold: true, color: HEX.teal, margin: 0, isTextBox: true });
  const dec = [[I.cloud, "Jeden software", "Aramovy modely, rešerše i mapy žijí v jedné aplikaci, ne vedle sebe."],
    [I.lock, "Data zůstávají v EU", "Data klienta se k AI dostanou jen schválenými cestami."],
    [I.gate, "Jedna brána k AI", "Každé volání AI jde jedněmi dveřmi: se stropem ceny a se záznamem."],
    [I.shield, "Každé číslo dohledatelné", "Od reportu zpět ke zdroji, verzi modelu a schválení."]];
  dec.forEach(([ic, h, t], i) => {
    const dy = 1.9 + i * 1.18;
    badge(s, ic, 8.6, dy + 0.05, 0.5, HEX.teal);
    s.addText(h, { x: 9.25, y: dy, w: 3.45, h: 0.4, fontSize: 15.5, bold: true, color: HEX.ink, margin: 0, isTextBox: true });
    s.addText(t, { x: 9.25, y: dy + 0.4, w: 3.45, h: 0.65, fontSize: 12.5, color: HEX.muted, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Technicky jen to podstatné. Jeden software ve čtyřech vrstvách, celý v zabezpečeném cloudu v EU. Čtyři rozhodnutí: všechno v jedné aplikaci včetně Aramových modelů; data zůstávají v EU; každé volání AI jde jednou branou se stropem ceny a záznamem, takže náklady jsou pod kontrolou; a každé číslo se dá dohledat až ke zdroji a ke schválení.");

  // ---------- 12 Reuse ----------
  s = content("Nezačínáme od nuly", "Stavíme na technickém základu, který už máme hotový a který běží.", "Technika");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.9, w: 3.3, h: 4.75, rectRadius: 0.12, fill: { color: HEX.ink }, line: { color: HEX.ink, width: 0 } });
  s.addText("330 000", { x: 0.85, y: 2.15, w: 2.9, h: 0.9, fontFace: "Cambria", fontSize: 44, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
  s.addText("řádků hotového kódu aplikace", { x: 0.85, y: 3.05, w: 2.9, h: 0.6, fontSize: 15, color: "C9D3D8", margin: 0, valign: "top", isTextBox: true });
  s.addText("od září 2026", { x: 0.85, y: 4.0, w: 2.9, h: 0.6, fontFace: "Cambria", fontSize: 28, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
  s.addText("běží v cloudu AWS ve Frankfurtu, s přihlášením, úložištěm a automatickým nasazováním každé změny", { x: 0.85, y: 4.6, w: 2.9, h: 1.3, fontSize: 13.5, color: "C9D3D8", margin: 0, valign: "top", isTextBox: true });
  const cols = [
    ["Použijeme, jak je", HEX.ok, HEX.okwash, "B7DCC8", ["Platforma: přihlášení, bezpečnost, cloud v EU, nasazování", "Práce se soubory klienta a archiv", "Engine pro Deep Research", "AIVyzkumnik, AI vedoucí výzkumu", "Brána k AI a hlídání nákladů", "Report: editor, schvalování, export"]],
    ["Upravíme", HEX.teal, HEX.swash, "B0D4DB", ["Jádro sociomap: přejde na Aramovo pravidlo a projde novou zkouškou", "Registr metod a jejich schvalování", "Pravidla dokladů pro čísla", "Kostra studie: devět kroků"]],
    ["Postavíme nově", HEX.youink, HEX.youwash, "F6C9A8", ["Model lokality a 20 000 budoucností", "Verdikt podle pravidla klienta", "Aramovy modely uvnitř AIA: vrstva otázek, směrovač, hlavní databáze, linka nových modelů"]],
  ];
  cols.forEach(([h, col, wash, edge, items], i) => {
    const cx = 4.15 + i * 2.88;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: 1.9, w: 2.7, h: 4.75, rectRadius: 0.12, fill: { color: wash }, line: { color: edge, width: 1 } });
    s.addText(h, { x: cx + 0.2, y: 2.05, w: 2.3, h: 0.45, fontSize: 17, bold: true, color: col, margin: 0, isTextBox: true });
    s.addText(items.map((t, j) => ({ text: t, options: { bullet: true, breakLine: j < items.length - 1 } })),
      { x: cx + 0.15, y: 2.55, w: 2.4, h: 3.95, fontSize: 13, color: HEX.ink, margin: 0, valign: "top", paraSpaceAfter: 7, isTextBox: true });
  });
  s.addNotes("Důležité pro rozpočet i riziko: nezačínáme od nuly. Máme přes 330 tisíc řádků hotového kódu a vývojové prostředí běží v cloudu ve Frankfurtu od září. Přihlášení, bezpečnost, nasazování, engine pro rešerši, AIVyzkumnik, brána k AI s hlídáním nákladů a celý report použijeme, jak jsou. Upravíme jádro sociomap, registr metod a kostru studie. Nově postavíme hlavně model lokality s verdiktem a Aramovy modely uvnitř AIA.");

  // ---------- 13 Close ----------
  pres.addSection({ title: "Závěr" });
  s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Závěr" });
  s.addText("Prosím o souhlas začít stavět", { placeholder: "title" });
  s.addText("Cíl první verze: studie ChemVitro projde celou cestou, od zadání po schválený report.", { placeholder: "body" });
  const gains = [[I.chart, "Rychlejší studie", "Opakovatelný postup místo ruční práce od nuly"], [I.shield, "Obhajitelné doporučení", "Každé číslo se zdrojem a jistotou"],
    [I.brain, "Každá studie učí modely", "Ověřené nálezy rostou v hlavní databázi"], [I.coins, "Cíl klienta: vyšší zisk", "Slabá místa, řešení a páky na zisk"]];
  gains.forEach(([ic, h, t], i) => {
    const gx = 0.8 + i * 3.0;
    badge(s, ic, gx, 5.35, 0.5, HEX.teal);
    s.addText(h, { x: gx + 0.62, y: 5.3, w: 2.3, h: 0.35, fontSize: 14, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
    s.addText(t, { x: gx + 0.62, y: 5.66, w: 2.3, h: 0.6, fontSize: 12, color: "AAB3BA", margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Shrnutí: jeden software, který nese novou metodiku, s Deep Research u každé studie, otestovanými modely a 3D sociomapou. Cíl první verze je jasný a měřitelný: studie ChemVitro projde celou cestou až ke schválenému reportu. Prosím o souhlas začít.");

  await pres.writeFile({ fileName: "/tmp/deck/AIA-prezentace-vedeni.pptx" });
  await applyTheme("/tmp/deck/AIA-prezentace-vedeni.pptx", THEME);
  console.log("done");
})();
