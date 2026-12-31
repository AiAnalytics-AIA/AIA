<!-- Text of the MVP Map page, version 1798683206-3c8f, exported 31 Dec 2026. Drawn, not edited. -->

# Models and Database > Into AIA  (#into-aia)

Aram's system inside AIA

You decided on 9 Dec that everything Aram is designing is rebuilt inside the one AIA software, the way AIA is planned, on the same AWS infrastructure (D-ONESW). This page proposes how: where each part plugs into the nine steps, which side wins where the two overlap, the work and the build days. It is a proposal; the waves on Build order already include it.

77–122

build days into the MVP, spread over waves 1 to 5
323–501

build days to the end of the MVP (waves 1 to 5), about 22 to 33 weeks at three build sessions; the production release follows in wave 6
29–46

build days after the MVP
Your answers

Q-ASCOPE Q-MAPMETHOD Q-MODELCLIENT

The core goes into the MVP and the rest after (9 Dec). Aram's rule replaces AIA's map method (14 Dec). Only a tested, licensed answer inside its tested scope may reach a client (9 Dec). The other points below are proposals you can correct on the Decisions tab.

Four rules for the rebuild
One software: AIA's web app, AIA's repository, AIA's cloud in the EU. Nothing stays on a personal computer.
Aram's design is the specification. His running system is the reference until the same questions give the same sealed answers in AIA; then it retires.
His safeguards stay hard: the test plan is locked before any data are seen, each test runs once, the 2026 hold-out is guarded, an untested model gives a direction or a rank only.
Every AI call goes through AIA's controlled route, and coding sessions never see the real data.
Into the MVP · 77–122 days
 | Work | Step | Who wins | Wave | Days |
AS1 | Contracts: the question record, the answer record, the model registry and how labels map to grades | Whole app | Aram's design, written as AIA's contracts | W1 | 3–5 |
AS2 | The question record inside Zadání: his matcher and optional AI draft run there; a person confirms every field | Zadání | One form: AIA's Zadání | W2 | 5–8 | Q-QFORM
AS3 | Source data into AIA's cloud in the EU: locked file store, fingerprints checked, downloaded again where the licence allows | Data | Aram's data, AIA's cloud | W2 | 8–12 | Q-DATAMOVE
AS4 | The licence list, checked at your click and before release | Data | Aram's list becomes AIA's | W2 | 2–4 | Q-DATALIC
AS5 | The router, its rules G1 to G6 and the sealing of every decision | Model | Aram's rules, unchanged, as AIA code | W3 | 5–8 |
AS6 | The master database rebuilt in the cloud by its own builder, read only through one guarded door | Data | Aram's design on AIA's database | W3 | 6–10 |
AS7 | The 2026 hold-out and its guard: opened only by the test step, every read recorded | Model | Aram's | W3 | 3–5 |
AS8 | The answer on the Model step and in Výsledky, with its grade | Model | AIA's six grades, Aram's labels inside them | W3 | 4–6 | Q-GRADEMAP
AS9 | The registered models that passed their test: insolvency, public tenders, new-firm survival | Model | Aram's models, run as AIA jobs | W4 | 8–14 | Q-MODELCLIENT
AS10 | Aram's map method replaces AIA's: the map engine is rebuilt on his rule and checked again, with new reference results and planted-answer tests | Sociomap | Aram's rule (your choice, 14 Dec) | W4 | 12–18 | Q-MAPMETHOD
AS11 | The new-model pipeline: request, data plan, licence check, download to 2025, test plan locked first, independent review, your click, fit, test once, register | Model | Aram's steps, AIA's job runner, your click in AIA | W5 | 12–18 | Q-MLLOOP
AS12 | Screens: the answer, the model library, the pipeline's state and your click | Whole app | AIA's web app; Aram's desktop app retires | W5 | 6–9 |
AS13 | The same questions through both systems give the same sealed answers, then AIA takes over | Whole app | Aram's system is the reference until then | W5 | 3–5 |
After the MVP · 29–46 days
 | Work | Step | Who wins | Wave | Days |
AS14 | The context-risk axis beside the map, never averaged into it | Sociomap | New in AIA | after | 6–9 |
AS15 | The scenario rules of his modelling tab (must have, decides first, shocks) in AIA's map scenarios | Sociomap | AIA's scenarios, his rules added | after | 4–6 |
AS16 | Model families as they pass their test: costs and prices, sector profit, deals, labour, company exit | Model | Aram's models, run as AIA jobs | after | 15–25 |
AS17 | The rarely used data sources: US and EU listed filings, Danish and UK accounts, the Czech accounts sample | Data | Moved when a model needs them | after | 4–6 |
Where the two overlap, and who wins
 | Today | Proposed |
The question form | Aram's Questions tab and AIA's Zadání | AIA's Zadání, which also writes his question record | Q-QFORM
The map method | His “close together” rule (level and pattern) and AIA's checked engine | Aram's rule replaces AIA's method (your choice, 14 Dec) | Q-MAPMETHOD
Answer labels | Tested, estimate untested, no data, and AIA's six grades | AIA's six grades, with tested or untested on Estimated | Q-GRADEMAP
Client release | His rule G1 keeps every answer internal; the MVP ends at a release for clients | Only tested answers with confirmed licences (your choice, 9 Dec) | Q-MODELCLIENT
Where the data live | His computer, about 166 GB | AIA's cloud in the EU; coding sessions still never see the data | Q-DATAMOVE
The app and the report | His desktop app writes its own report; AIA has its nine steps and report | AIA's app and Report step; his report parts become chapter types |
Code and checks | His own repository, agent and review | AIA's repository and checks; his rules (test plan first, run once, independent review) are kept as AIA's |
Deep Research | His proposed box and AIA's research on every study | AIA's, as decided on 6 and 7 Dec; his limits agree with it |
What this does not change
ChemVitro's questions (which site, build or buy) have no model of Aram's yet, so the study still runs on the cost model.
A new model is tested once on 2026 data, which are published from about February 2027. Until then, also inside AIA, it answers only “estimate, untested”.
Where the 2D-map models live is still Aram's to say. Q-MAPMODELS
The estimate assumes his working code is carried over, not written from nothing. No cloud resources are created until you say so.

Drawn from Aram's pages in this group (state of 8 Dec) and the decisions of 6, 7 and 9 Dec.
