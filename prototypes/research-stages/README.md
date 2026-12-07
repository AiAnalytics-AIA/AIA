# AIA Výzkumné kroky – prototyp, 1 Nov 2026

**Renamed in the repo, 7 Dec 2026.** The Lead's example name in these files is AIVyzkumnik; it was Ada (the
owner, 7 Dec: "lets get rid of the name Ada, lets call it AIVyzkumnik"). The rename was made here, not in the live
artifact: the artifact and the images under `reference/` still show Ada, and an export made before the artifact is
renamed too would bring the old name back.

A snapshot of the research-stages Design canvas, for use from another account. It is design reference,
not product code: nothing here is imported by `apps/web`, and every client, study, person and number is
fictional. How to read a `.dc.html` file is in [`../README.md`](../README.md) § How to read a `.dc.html`
file: the files are canvas artboards, and they do not render as designed in a plain browser.

| | |
|---|---|
| Live canvas | <https://claude.ai/artifact/U4b83GH2X5coxx51ATL1T5>, in the product owner's second account, which owns the research pages prototype since 28 Oct 2026 (private to that account) |
| Version | version 29, artifact version `1793550125-728c` |
| Exported | 1 Nov 2026 |
| Earlier canvas | <https://claude.ai/artifact/3dkKPTDoa1yvK4GCV7PLtJ> in the first account, last exported at v95 (`1793099019-3a7d`, 27 Oct). It is no longer the source: change the second account's canvas, not this one |
| Previous versions | in git history: version 28 (1 Nov, the logic and scientific pass); version 27 (1 Nov, the engine strategy map; this PR's first commit); version 25 (1 Nov, the Kupsi dual path); version 21 (30 Oct, the navigator and plain path cards); version 14 (29 Oct, the Zadání proposal's first export); version 9 (28 Oct, the core v4.3 heroes); v95 (27 Oct) is this folder's previous export; v73 (26 Oct) was `prototypes/research-stages-v73/` |
| Build spec | <https://claude.ai/artifact/8HJhn5tAsqt3Ugf6nzfQNy>, v6. It still describes the prototype at v78 (see Open) |

## What changed in version 29 (1 Nov)

The product owner, after talking to the executive: the business model path must gather as much relevant data as it can, so that it can
make well-founded, fully modelled suggestions on the original problem. It must cover business case and finance, accounting, operations
research and market size "from the beginning". Before this version, the tour's model-family slide marked these "po MVP".

- **Four new result views** sit beside the decision. Every Výsledky board carries a tab bar: Rozhodnutí, Finance, Účetnictví, Provoz,
  Trh, Sociomapa strategií. All numbers are fictional and seeded, computed from the same model and assumptions as the decision.
  - `KM7Finance` covers the business case:
    - investment, NPV, IRR and discounted payback for each option against today (C2: 5.4 M Kč, +8.8 M Kč, 52 %, mid-2030; hall A: IRR 9 %);
    - break-even prices;
    - a price elasticity of orders to the delivery fee from Velis's 2024 price change (−0.38), checked against the research. The
      delivery discount it implies (8.5 Kč outside the big cities) pays for itself.
  - `KM8Accounting` covers:
    - the 2025 P&L and balance sheet;
    - plan against actual;
    - 2028 health ratios per option (EBITDA, margin, net debt / EBITDA, ROCE, liquidity).
  - `KM9Operations` covers:
    - the monthly forecast against the Polish 3PL's capacity (50k orders a month; short from November 2027);
    - a monthly linear program (HiGHS) giving a capacity and peak plan;
    - safety stock.
  - `KM10Market` covers:
    - TAM, SAM and Velis's share (market data from public sources via Deep Research, checked by the researcher);
    - whether the growth assumption is realistic;
    - the research as an input.
- **Zadání asks for the data from the start:**
  - `Z1Start` lists four optional sources: the P&L and balance sheet, the CRM summary, order history with delays and delivery prices,
    and the transition plan with capacities.
  - `Z5Model` has a new section, "Co model spočítá": the five views, each with what it needs and whether the data is there.
- **Data and report:**
  - `KM1Data` adds the new files, the capacity, and Deep Research's market sources.
  - `KM6Report` adds the finance, accounting, operations and market findings. Its plan adds the capacity clause and a delivery-discount
    test in the pilot.

## What changed in version 28 (1 Nov)

The product owner asked for "a logic and scientific pass": does each step take in the most relevant data in the most usable way, and does
each step produce expert output that leads to the next step or into the final report? Above all, "i need the zadani stage to collect highly
relevant data to then help create and shape the rest of the stages." This version applies that review.

- **Zadání collects what the later stages need.** Each part says where it comes from and which stage uses it.
  - `Z1Start`: still one required field. AIVyzkumnik shows what it read from it and asks for four optional sources, each with its reason and the
    stage that reads it: the P&L, a CRM customer summary, delayed-delivery data and a transition plan.
  - `Z2Triage`: AIVyzkumnik's three questions come first, ranked by how much each answer could change the recommendation: the risk limit, the
    delayed-delivery data (about 1.7 M Kč of information value) and whether a pilot is possible. The proposal has 8 parts.
  - `Z3Decision` is the shared core:
    - the decision and the firm's goal;
    - seven options with their constraints (capex cap, contract notice, warehouse capacity, the delivery promise);
    - a rule with a threshold and a **risk limit**;
    - three goals;
    - execution and output.
  - `Z4Research` follows Velis instead of the Pivovar example. It covers:
    - what we need to know;
    - Velis's customers from the CRM summary (they become the sample's quotas);
    - today's delivery promise (it becomes the question's scenario);
    - the indicators the model reads.
  - `Z5Model` measures contribution after logistics, not cost. It also covers timing, boundaries, two missing numbers, guarantors and
    correlations.
  - `Z6Both` and `Z7Ready` now show what each stage inherits. R1–R7 now check the goal, the constraints, the risk limit and execution.
- **Customer research** follows Velis:
  - The question describes today's promise.
  - It adds "how much less often", because order frequency costs more orders than churn does.
  - The quotas follow the CRM mix.
  - Results are calibrated against the client's delayed-delivery data: stated loss 5.8 % against observed 3.9 %.
  - A table of segment against churn backs the map's reading.
- **The business model is a profit model** (fictional numbers, seeded):
  - Each of the seven options is scored by contribution after logistics. The model includes lost orders, warehouse capacity with
    overflow, the hall's residual value, switching costs with real timing, and express delivery for the big cities.
  - The rule: better than today with P ≥ 0.80, and a loss over 10 M Kč in at most 10 % of futures.
  - Results: C2 is recommended at a median of +7.3 M Kč; B2 is the fallback.
  - Charts: a forest plot of all options, a tornado chart, break-even points (7.2 % order loss, 37.4 Kč fee) and value of information in
    Kč (EVPPI) in place of the Sobol shares.
  - The report has an execution plan, a pilot and limits to watch.
- **`KM5Map` is recomputed** with the `aia-sociomap-5` engine on 800 scenarios of the new model. C2 and B2 sit highest, and three scenario
  families are explained by their drivers.

## What changed in versions 26–27 (1 Nov)

The product owner, in this session: "lets change the names for each lane, kupsi is stupid"; "this software is not client facing, its
always an AIA researcher"; "in the cesta studie, i want the options to be better described … the two lanes need better names"; and of
the strategy map, "this model does not come from the sociomap 5 engine, please rebuild".

- **The client is Velis Commerce s.r.o.** (`VC`, fictional), and its two studies are "Strategie skladu a logistiky 2026–2032" (the
  model) and "Zákazníci a rychlost doručení" (the research). The research path's map files keep their `kupsi_sociomap_*` names.
- **The two paths are named "Výzkum zákazníků" and "Obchodní model"** on every board (tags, path cards, the study switch, the next
  steps). On `Z2Triage` and `Z8bPhone` each path card says what it answers and from what: Výzkum zákazníků "Co chtějí zákazníci a
  co udělají", Obchodní model "Co která varianta firmě přinese", Obojí "Zákazníci i čísla firmy".
- **The screens speak to an AIA researcher**, never to the client: "Co klient potřebuje rozhodnout?", "ze souborů klienta", and
  every acceptance is the researcher's ("přijal výzkumník").
- **`KM5Map` is now "Sociomapa strategií", computed by the `aia-sociomap-5` engine.** The model's 800 scenarios of the uncertain
  inputs (seeded, after the research) take the respondents' place: in each, the seven variants get a 1–10 mark by their 7-year
  result for the firm. `compute_object_map` placed them and found three scenario families; the figures (`assets/velis_strategy_*.jpg`)
  are the report's figure function's. The board says the method "scénáře místo respondentů" waits for the methodologist and the map
  is internal. It replaces the designed WIND view, whose terrains (`kupsi_wind_*.png`) are removed. `KO1Link` shows it beside the
  research map. The generating script is not in the repo.

## What changed in versions 22–25 (1 Nov)

**The dual path on one case, Kupsi s.r.o.** The product owner asked on 30 Oct, relayed by the PM coordinator: "for the prototype I'm
sending to the executive, I want it to be 1:1 with what the research steps prototype will look like with the dual path. also i want
example sociomaps drawn from the sociomap 5 engine". The client and every number are fictional, and they agree with the PM coordinator's
showcase of the same case.

- **Version 22: the Zadání boards on Kupsi.** `Z0`–`Z3`, `Z5`–`Z7`, `Z8a` and `Z8b` now follow a fictional e-shop with three options:
  A, its own warehouse +2 000 m²; B, staying with its Czech 3PL; C, a cheaper Polish 3PL that delivers a day later. The rule, written
  before the data, is "the cheapest option over 7 years (NPV) with probability at least 0,80". `Z4Research` keeps its own example
  (Pivovar).
- **Version 23: the Model path and the link** (ADR 0044, `.planning/plans/cost-model-study.md` @ 0f7019b2). Seven boards:
  - `KM1Data`: the files, their bindings and the data checks.
  - `KM2Assumptions`: 13 inputs with ranges and guarantors.
  - `KM3Model`: cost lines, the driver and the variants.
  - `KM4Results`: ranges and dominance, P(cheapest) against the rule, the C − B distribution, the tornado beside Sobol, break-even, the
    backtested forecast and value of information.
  - `KM5Map`: Mapa rozhodnutí, 7 options × their properties with a WIND height (replaced in version 27; the model became a profit model in 28).
  - `KO1Link`: the research result proposed as the model's assumption.
  - `KM6Report`: the model's report.

  Every number was computed by the showcase's own simulation code, and every ESTIMATED number is marked "odhad (interní)". `KM5Map` is a
  designed view, labelled "návrh, metoda čeká na schválení", because the engine does not compute it yet (CS1–CS4).
- **Version 24: the Research path.** `KV1Design`, `KV2Sample`, `KV3Results`, `KV4Sociomap` and `KV5Report` carry the delivery survey.
  Their maps (`assets/kupsi_sociomap_*.jpg`) were computed by the `aia-sociomap-5` engine (`compute_object_map`) on 800 fictional
  respondents rating 7 delivery attributes. They were drawn by the report's figure function (`signed_off_map_figure.signed_off_snapshots`).
  The generating script is not in the repo; each caption says the map came from the engine on fictional data.

- **Version 25:** `KM5Map`'s note is in Czech only, with no internal ids.

`Brief.dc.html` and the other approved stage boards are unchanged. Every render has no new script error.

## What changed in versions 20 and 21 (30 Oct)

**The stage navigator on the Zadání boards, and plain path cards** (the product owner, 30 Oct, relayed by the PM
coordinator). Only `Z0`–`Z7` and `Z8b` changed; every other board, stylesheet and asset is byte-identical to version 14.

- **Zadání is the first phase of its own on both bars**, in a fixed 180 px column, so it stays in the same place
  whatever the path.
- **The Výzkum bar** reads Zadání | Návrh výzkumu: Návrh, Dotazník | Vymezení vzorku | Sběr | Evidence |
  Interpretace | Předání.
- **`Z3Decision` and `Z7Ready` show their bar as `Z4`/`Z5` do** and say which path the example follows. On `Z7`
  the bar, the study and the hand-off follow its path switch.
- **`Z6Both` has a Studie switch** between the two linked studies (Model · sklad / Výzkum · zákazníci), each
  with its own header and bar.
- **`Z0Flow` notes** that the regrouping is proposed for the app's navigator too (research-lead-workbench 35)
  and waits on D1–D7.
- **Version 21: "Cesta studie" on `Z2Triage` and `Z8bPhone`** ("the cesta studie needs just a very direct heading,
  no need to write out the process of each"). Each path card keeps its tag, AIVyzkumnik's pill and one heading: Výzkum
  "Co lidé vnímají a udělají", Model "Kolik co stojí", Obojí "Náklady i lidé". The process line and the "Tady: …"
  line are gone (on the phone, AIVyzkumnik's pill stays in the section header); the "Proč obojí" note under the cards keeps AIVyzkumnik's reason.

The `Z0Flow` and `Z6Both` frames grew to 1500 and 1720 px; `Z2Triage` and `Z8bPhone` shrank to 1640 and 1060 px. `canvas.json` also carries the move of
`CardsF.dc.html` made on the canvas (now at x 3080, y −2600). Every render has no new script error.

## What changed in version 14 (29 Oct)

**A proposal: Zadání with two paths** (the product owner, 29 Oct: "I want to upgrade the zadani step to allow
for this dual path … Suggest upgrades based on the best research design practices", and "i want to see
something visual"). Ten new boards in a row of their own, "Zadání se dvěma cestami · návrh 29. 10.", walk
one intake that routes a study to Výzkum, Model (the coming scenario cost model) or both:

- `Z0Flow` is the walk-through: the five moves and every board in order.
- `Z1Start` starts from one box, "Co potřebujete rozhodnout?", and Přidat podklady (empty and typed).
- `Z2Triage` shows the Lead's path proposal with its reason, the drafted sections as one proposal with
  checkboxes, and three questions ranked by how much each answer changes the design.
- `Z3Decision` holds the decision block: decision, owner, date, options with "nic neměnit", the action
  standard per path, a grey zone and the certainty needed; states "chybí práh" and the vague word with its
  measurable rewrite.
- `Z4Research` (Pivovar Zlatá Hora, +3 Kč) runs from information needs to research questions with their type,
  whom the decision concerns, the measures the rule reads, what is known with its certainty, and what each
  becomes on Návrh.
- `Z5Model` (a fictional e-shop, a 2 000 m² warehouse or a 3PL) has the target quantity, horizon, boundary in and
  out, the data inventory (file → number, one missing), assumptions with value or range, source and owner,
  and what could flip the answer.
- `Z6Both` shows one Zadání creating two linked studies: what each inherits, and the research result
  offered to the model as an assumption.
- `Z7Ready` puts rubric R1–R7 in the chip row and its drawer, then the hand-off blocked, ready and done, into
  Návrh or into Data.
- `Z8aPhone` and `Z8bPhone` are the start and the triage at 390 px.

The existing boards are unchanged; `Brief.dc.html` stays the approved Zadání until the product owner picks.
The new boards keep the decisions below: no data classes on screen, no stage showing what another owns
(the population, comparison objects and measures are asked in words and handed on as proposals), the
readiness chip row, paid AI only through a card, the compact stage header. Every render has no new script
error; Report's and ReportEditor's `{{shot}}` placeholders are as before. At version 14 the model study's own
stages were not drawn yet; versions 22–24 add them on the Kupsi case (`KM1Data` … `KM6Report`).

## What changed since v95

The second account's canvas was rebuilt from the v95 export on 27 Oct, board for board (each render matched
`reference/` within animation). Then, on 28 Oct, the product owner made **Chat F canonical**: "we leave chat f,
the rest we dont need". Chat A–E are gone, and `ChatF.dc.html` keeps its file name under the new title "Chat
Vedoucího · bubliny na časové ose", alone in the chat row with no row title. Nothing else changed: every other
board, stylesheet and asset is byte-identical to v95. Nothing is known to be wrong in it.

## What is in this folder

- **45 boards**, listed in `canvas.json` order with their titles in the table below. `canvas.json` also
  holds each board's size and position on the canvas.
- **`assets/aia-core.css`**: core v4.3, the "Petrol" shared stylesheet (SHA-256 `bd0c156e…4a2b0e`). It is
  owned by the design-system session and is newer than `../shared/aia-core.css` (core v3), which this
  export does not touch.
- **`assets/aia-study.css`**: the research stages' own stylesheet (SHA-256 `d1a2d23b…00f689`).
- **`assets/thinking-orbs.js`**: the Lead's orb (thinking-orbs 0.3.2, MIT, Jakub Antalik).
- **`assets/kupsi_sociomap_*`, `assets/velis_strategy_*`**: the -5 engine's map figures on fictional data, the research path's and `KM5Map`'s.
- **`assets/<id>.png|jpg`**: the screenshots of today's AIA that the boards' "UX kritika" sections show.

The canvas keeps these files as they are here: `canvas.json`, the boards and `assets/` at the same relative
paths, so nothing is rewritten on export or rebuild. Board links (`href="Design.dc.html"`) resolve inside the
folder. `./support.js` is the canvas runtime and is not exported. "Můj Vedoucí" opens the Settings canvas, which
is exported in [`../settings/`](../settings/). (The first account's canvas also held `Hatch.dc.html` and
`LeadSettings.dc.html`, which were not boards and were never exported; the second account's canvas does not have
them.)

| Board | Title |
|---|---|
| `Main.dc.html` | Přehled, kritika a předání |
| `Overview.dc.html` | Přehled studie (nový, UX v4) |
| `Cards.dc.html` | Karty Vedoucího |
| `CardsF.dc.html` | Karty Vedoucího v chatu (nové) |
| `Brief.dc.html` | 1 · Zadání |
| `Design.dc.html` | 2 · Návrh |
| `Questionnaire.dc.html` | 3 · Dotazník |
| `Audience.dc.html` | 4 · Cílová skupina |
| `Dimensions.dc.html` | 5 · Dimenze |
| `Sample.dc.html` | 6 · Vzorek |
| `Fieldwork.dc.html` | 7 · Sběr dat |
| `FieldworkDisc.dc.html` | 7b · Respondenti při sběru dat |
| `Results.dc.html` | 8 · Výsledky |
| `Sociomap.dc.html` | 9 · Sociomapa (schválená dílna) |
| `Analysis.dc.html` | 10 · Analýza |
| `Report.dc.html` | 11 · Zpráva |
| `ReportEditor.dc.html` | 11b · Editor zprávy: vzhled a ověření |
| `ChatF.dc.html` | Chat Vedoucího · bubliny na časové ose (the Lead's chat; canonical since 28 Oct) |
| `Marks.dc.html` | Značka Vedoucího · 5 variant |
| `Z0Flow.dc.html` | Z0 · Zadání se dvěma cestami: průchod |
| `Z1Start.dc.html` | Z1 · Zadání: začátek |
| `Z2Triage.dc.html` | Z2 · Zadání: triáž |
| `Z3Decision.dc.html` | Z3 · Zadání: rozhodnutí a pravidlo |
| `Z8aPhone.dc.html`, `Z8bPhone.dc.html` | Z8a, Z8b · Telefon: začátek, triáž |
| `Z4Research.dc.html` | Z4 · Zadání: cesta Výzkum zákazníků (Velis since version 28) |
| `Z5Model.dc.html` | Z5 · Zadání: cesta Obchodní model |
| `Z6Both.dc.html` | Z6 · Zadání: obojí |
| `Z7Ready.dc.html` | Z7 · Zadání: připravenost a předání |
| `KV1Design.dc.html` … `KV5Report.dc.html` | V1–V5 · Výzkum zákazníků: Návrh a Dotazník, Vzorek, Výsledky, Sociomapa, Zpráva (Velis) |
| `KM1Data.dc.html` … `KM6Report.dc.html` | M1–M6 · Obchodní model: Data, Předpoklady, Model, Výsledky, Sociomapa strategií, Zpráva (Velis) |
| `KO1Link.dc.html` | O1 · Obojí: výzkum do modelu |
| `KM7Finance.dc.html` … `KM10Market.dc.html` | M4b–M4e · Výsledky: Business case a finance, Účetnictví, Operační výzkum, Velikost trhu (since version 29) |

## What is decided (the product owner, 26–28 Oct 2026)

- **The Lead's chat is Chat F**, bubbles on a timeline (28 Oct). The other five variants are dropped.
- **Zpráva: the document editor is the page.** The header carries:
  - the state;
  - two chips, "Zjištění 3/4" and "1 ruční úprava", each with its detail in a popover;
  - Interní / Pro klienta;
  - one "Stáhnout" menu (DOCX for editing in Word, PDF for sending);
  - "Schválit".

  "Osnova a zdroje" is an optional side panel, and "Než schválíte" moved into the approval dialog. The
  earlier three sections duplicated each other. Board 11b compares the editor's look with ONLYOFFICE's
  default.
- **A file given to the Lead in chat is kept as one of the client's sources:**
  - Each study gets its own folder among the client's sources, holding a **Vstupy** and a **Výstupy** folder.
  - A person can move a file to another folder.
  - **Výstupy** holds what was downloaded, not what was approved.
- **Data-class gates stay out of the MVP.** No board shows "třída A/B".
- **Sběr dat · Průběh:**
  - The respondent disc (7b) is the page's centre: each dot is one AI respondent, and "Podle věku" splits the disc into the sample's age groups, whose sum is always the answered total.
  - The 16 run steps are gone. The page shows collection only, then three linked rows, "Po sběru dat", one each for Výsledky a Sociomapa, Analýza and Zpráva.
  - Sběr dat and 7b say what happened in plain words, with no model blocks or journal.
  - A budget lift sits where the waiting step is: on Sběr dat during collection, on Analýza during analysis.
- **No stage shows what another stage owns:**

  | What | Shown only on |
  |---|---|
  | Pre-launch checks, "Kdo odpovídá", the population | Sběr dat · Kontrola a spuštění |
  | Research-question coverage | Návrh before the run, Analýza after it |
  | The comparison set | Návrh owns the objects; Dotazník owns the scale and statements |
  | "Použít ve zprávě" | Zpráva |

  The run's ceiling is 14,60 USD at N 400 everywhere. Internal codes, ids, SHA, provider names and
  web-call counts are off the screens. "Not in AIA yet" notes stay where a person meets the gap.
- **Přehled studie stays as it is**, including what it repeats from the stages: an overview is allowed to.
- **Projektová paměť is removed** (#1024, `client-pages-redesign#CPR14`). The left rail and ⌘K have three
  items: Klienti, Společenská inteligence, Nastavení.
- **"Použít jako základ nového výzkumu…"** is in every stage header's ⋯ menu and in ⌘K (`CPR9`). It is the
  same dialog as the Klienti canvas:
  - a revision, with what its design says;
  - a new named study, or the client's empty study;
  - the design only, with no respondent data, results, reports or costs;
  - the citation "Design převzat z …, revize N" on every stage of the new study.
- **The look is core v4.3:** the Petrol palette, AI shown in graphite with a spark edge, the ⌘K palette,
  the activity tray and the study bar. All of it is from the design-system session.

## What is still open

- **Reuse in the study bar.** The coordinator asked for "Použít jako základ…" in the study bar as well
  as the header. It is not there, because the bar sits directly below the header and the action would
  show twice. This waits on the product owner.
- **The build spec.** Spec v6 describes the prototype at v78. It does not yet carry:
  - Sběr dat from v82;
  - the de-duplication of v92;
  - reuse and the removal of Projektová paměť from v93;
  - 7b in plain words from v95.
- **Backend gaps that the folder decision needs.** Both are recorded in spec v6 `lead.md` § 3.4 as B17
  and B18:
  - client-knowledge folders are flat today;
  - a download stores nothing.
- **Counts per age group while collecting** need quota reporting from the run. It is switched off on
  develop, so "Podle věku" is drawn from the planned quota shares.
