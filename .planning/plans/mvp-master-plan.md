---
status: in-progress
chunks:
  - "[x] MP0. This plan, first draft: the goal, the document map, the plan register, the activation matrix, the execution protocol"
  - "[x] MP1. The five cohesion traces folded in: the gap register (§6) and the interface register (§5), anchors spot-checked"
  - "[x] MP2. Each gap's chunk added to its plan, with a named ID (§6.1, §5); each plan's owner reviews before its wave"
  - "[ ] MP3. Disposition edits: close or re-scope the plans §3.2 marks CLOSE or FOLD (each plan's owner confirms)"
  - "[x] MP4. Contracts written before the work that needs them (mvp-development-plan.md §5), and the shared-surface owners of §2 of that plan"
  - "[ ] MP5. The ADRs (mvp-development-plan.md §6), the ADR 0008 amendment for the open posture, and the ADRs ADR 0026 decision 4 requires before semantic report edits, respondent replacement, assumption evidence and open-answer coding; ADRs awaiting an owner decision stay Proposed"
  - "[x] MP6. The activation profile: deploy/develop declares the MVP switches and the smoke reports each READY or NOT_READY without a paid call"
  - "[x] MP7. The operator runbook run once on develop: AI route classes, Brave sign-off, secrets, the reach switches, with the evidence recorded"
  - "[x] MP8. A register check: tools/master_check.py fails on a dangling plan#ID reference, a plan missing from §3, an AC or G or I row with no resolvable chunk, or a count that does not match the tables"
  - "[ ] MP9. The production release checklist exercised once on develop: delete path, backups and restore, alarms, rollback"
  - "[ ] MP10. This plan re-verified at each gate (I-0 to I-5), its register and gap list brought up to date"
  - "[ ] MP11. The owner answers §11.4's questions; each answer is recorded in mvp-cohesion.md's register and the plans it moves are edited"
  - "[x] MP12. Canonical V2 precedence and eleven-artifact / 34-row planning conformance inventory recorded; implementation and owner/methodology questions remain open"
  - "[x] MP13. The seven child plans written and registered (each session reviews its plan before its wave)"
  - "[ ] MP14. tools/master_check.py wired into the Documentation checks job (a ci.yml change, in its own pull request)"
  - "[x] MP15. Execution dependencies, partial wave checks and the owner decision packet reconciled; implementation remains open"
  - "[x] MP16. The scope baseline signed by the owner (§ The scope baseline); its open items answered or carried, each answer applied to the plans it moves"
  - "[ ] MP17. The acceptance criteria redefined for the pivot (ADR 0046): docs/migration/mvp-acceptance.md, parity-matrix.json and their tests, the frozen criteria parked and the business-decision criteria written, the tier B allocation re-cut; the owner approves (its own pull request)"
  - "[x] MP18. The pivot recorded (ADR 0046): this register, the execution contracts' waves and the new plans for business decisions, the survey lane parked (2026-11-02)"
  - "[ ] MP19. The survey lane decommissioned once the new MVP passes its acceptance (ADR 0046 decision 2, the owner's \"Archive to a branch\" and \"MVP accepted\"): the lane's code, routes, tests and stored data moved to an archive branch and removed from develop; the panel and the population retired; the parts the new work reuses kept (the Sociomap layout, terrain and determinism, the report engine, the evidence model); the docs PR that follows rewrites CLAUDE.md's map"
  - "[x] MP20. The MVP line of 7 Dec 2026: every needed card mapped to the chunks that build it, the new chunks written into their plans, estimated and placed in the waves (§ The MVP line)"
  - "[ ] MP21. The owner confirms or corrects the proposals of § The MVP line (Q-TIE, Q-RESOUT, Q-QAANNEX, the second case's size); each answer applied to the plan it moves"
---
# The MVP master plan

Written 2026-10-19 on the owner's request: "ensure all the plans work together towards the same goal,
write the master plan". Written against `develop` @ `769917f` plus #500 (the reach plan, not yet merged).
**Owner: the owner of the lane, S3 (`mvp-development-plan.md` §2), who keeps §3, §5 and §6 true.**
Every claim about code carries `file:line @ SHA`; one without is a hypothesis, marked ◇.

## 1. What this plan is

AIA has many plan files (`python tools/progress.py` counts them; no number is typed here, because it would rot). Each is a good plan for its own
feature. What did not exist is one place that says which of them are the MVP, in what order, who owns
what, what each hands to the next, and what has to be switched on for any of it to work. This is
that place. It does **not** copy any plan's chunks: a chunk is built from its own plan. It owns four
things: the **register** (§3), the **activation matrix** (§4), the **interfaces between plans** (§5)
and the **gaps** (§6), plus the **protocol** the sessions work by (§8).

**The goal, in one sentence** (since 2026-11-02, ADR 0046). A researcher, with their own Lead, answers a
client's business decision: the client's own data under an accepted data contract, public registers and
statistics, Deep Research grounded in quotes, a quantitative model computed by code and a Sociomapa
systémů map, in an approved report where every number traces to its origin, inside a spend limit the
researcher set. It is done when the acceptance criteria as redefined by `mvp-master-plan#MP17` pass in
CI (tier A), once live on develop within the approved allocation (tier B), and the system is released
to production.

*Until 2026-11-02 the goal read:* A researcher, with their own Lead, takes a study from brief to an
approved client deliverable: respondents built from the population, Deep Research reaching the open
web, the client's own data in the analysis, every number and quote traceable to its origin, inside a
spend limit the researcher set. It is done when `MVP-ACCEPT-2`'s fifteen criteria pass in CI (tier A),
once live on develop within USD 25 (tier B), and the system is released to production. *It is superseded by
ADR 0046; its survey half is parked (§ The pivot).*

**The document map.** One document owns each kind of question; on a disagreement the owner of that
kind wins, and the others are stale until fixed.

| Question | Owner | Document |
|---|---|---|
| What is the MVP, and what is out | the product owner's decisions MVP-1 to 33 | `overview.md` § MVP roadmap, `mvp-consolidation.md` |
| How is it accepted | the fifteen criteria and two tiers | `docs/migration/mvp-acceptance.md`, `parity-matrix.json` |
| What was decided, and what was found inconsistent | the decision register F1 to F19, Q1 to Q29 | `mvp-cohesion.md` |
| What is the shape: tables, workers, routes, AWS | the target architecture | `mvp-target-architecture.md` |
| In what order, by whom, behind which gate | gates, sessions, waves, the migration lane | `mvp-development-plan.md` |
| Which plan is in play, what links to what, what is missing, how sessions work | **this plan** | `mvp-master-plan.md` |
| How a chunk is built | each feature plan | `.planning/plans/<feature>.md` |
| Why a rule is what it is | ADRs | `docs/architecture/adr/` |

## The pivot (2026-11-02)

**Status: the owner's decisions of 2026-11-02, recorded in [ADR 0046](../../docs/architecture/adr/0046-business-decisions-pivot.md)
(Proposed until he approves this record).** He shared the research
[`pivot-research-2026-11-02.md`](../evidence/pivot-research-2026-11-02.md) and said "we are pivoting".
AIA now researches business decisions. The AI-respondent survey lane is frozen: "Freeze it now". The
first deliverable is this replan, approved before any build work. Later the same day he answered the
record's six open questions and ten more (ADR 0046 § The owner's answers, later on 2 Nov, A1-A15); this
section carries them.

**What changes in this register.**

- **The goal** is §1's new sentence.
- **Parked: the survey lane.** These plans move from §3.1 to §3.3 as PARKED (the owner: "Freeze it now";
  for the survey maps, "Park with the lane"):
  - `audience-catalogue-cpu`
  - `sociomap-formula-corrections`
  - `segment-maps-and-drilldown`
  - `assumptions-and-open-answer-coding`
  - `artifact-questionnaire`, `artifact-sample`, `artifact-fieldwork`, `artifact-results`,
    `artifact-sociomap`, `artifact-audience`, `artifact-dimensions`, `artifact-analysis`,
    `artifact-chain-to-draft-report`
  - `sociomap-5-web`
  - `run-qc-and-checkpoint`
  - `signed-off-sociomap-method`

  `panel-grounded-respondents` moves there from §3.2, and `scenario-respondent-bridge` joins it. In the
  plans that stay core, the survey chunks are parked by name in the execution contracts (§ The pivot's
  critical path). Nothing is deleted, unticked or skipped, and develop keeps running all of it, until the
new MVP passes its acceptance. Then the lane is archived to a branch and removed from develop, the panel
and the population with it (A7-A9, A11; `mvp-master-plan#MP19`).
- **Core, new or newly core:**
  - `client-data-in-analysis`'s data contracts, re-waved to W1;
  - `cost-model-study`, the model platform and cost scenarios (ADR 0044, which stays Proposed at the
    owner's word, "Keep it Proposed");
  - `situation-reports`, whose expert map is in the MVP ("Both maps in the MVP");
  - `quantitative-families`: finance, accounting, operations research and market size, in the MVP "from
    the beginning" (the owner, 1 Nov 2026, prototype v29); only its survey-derived chunks MKT1, MKT3 and
    LINK1 are parked;
  - `analysis-frameworks`: the frameworks the researcher picks in Zadání, Ada proposing per decision
    and every point sourced (the owner, 2 Nov);
  - `diagrams`: BPMN, data-flow, state and every other diagram, chart and table the Lead proposes as a
    validated spec and the server renders (the owner, 2 Nov);
  - five new plans: `research-findings-stage`, `sociomapa-systemu`, `deep-research-v2`,
    `public-data-routes` and `register-personal-data`.
- **One study for a business decision** (A2: "One merged study"), as on the canvas "AIA Obchodní model –
  prototyp": Zadání → Data → Rešerše (Design Research) → Předpoklady → Model → Výsledky → Sociomapa → the
  report outline → Zpráva. The model steps appear only when Zadání says a model is needed; there is no
  separate "Modely" area (`cost-model-study` CP3, CP6, CP7). The report outline (Osnova zprávy) is the report's structure with its
  prose taken out: every point, number and visual, each number and claim linked to its source or method;
  one stop or several, built with the Lead (`research-findings-stage`; the owner's words are in ADR 0046).
  New studies don't show the survey stages. Old ones show them read-only until the lane is archived.
- **Everything above stays in the MVP** (A1: "Keep all in MVP"), the six diagram stacks included (A13).
  A framework point may be the researcher's own judgement, labelled with its grade and author (A3).
- **The walkthrough** (ADR 0046 § The owner's walkthrough, W1-W28), the canvas gone through stage by stage
  on 2 Nov: two new core plans, `decision-brief` (the business Zadání) and `legal-context` (Czech and EU
  law as cited parameters and constraints); new chunks `client-data-in-analysis` 11-12 and
  `research-findings-stage#FND12`; the composable cash-flow model (`cost-model-study` CP2, CM1); what
  the maps draw left open (W24).
- **The acceptance criteria** AC-01 to AC-15 stay registered until `mvp-master-plan#MP17` redefines
  them in their own pull request. AC-16, the cost-model journey, is proposed now.
- **The MVP's acceptance, proposed for MP17** (drawn on the "AIA Obchodní model – prototyp" canvas, board MV0,
  2 Nov 2026):
  - M-1: a client file enters a computation only under an accepted data contract. A column the contract
    doesn't name, or a personal column, never leaves the analysis copy.
  - M-2: every number on Výsledky, in the report outline and in the report links to its source. That is a file
    and its row or page, a public input with its response hash, or a model run with its method version.
  - M-3: the same inputs and seed give the same bytes, `CALCULATED` and `ESTIMATED` alike.
  - M-4: the decision rule is written before the results and judged as written.
  - M-5: an `ESTIMATED` number whose method the methodology owner has not registered reaches a client
    only labelled "metoda čeká na schválení metodikem", and its report's approval records the warning
    (W27).
  - M-6: a public value equals the source's response byte for byte. VIES is never stored. A field naming a
    person is not shown without a balancing test.
  - M-7: a Deep Research finding is a quote in a captured source. Citation accuracy is at least 90 % and
    unsupported statements are under 10 %.
  - M-8: a map draws an edge only when it passes its own mode's statistical contract (ADR 0046
    decision 5, R5): the period map's edge beats its surrogate null after Benjamini-Yekutieli and
    survives the block bootstrap; the scenario map's rows are independent Monte Carlo draws, so it has
    no p-value and no block bootstrap, and an edge stands only when it is stable across seeds and
    assumptions, shown with and without each future's mean; the expert map resamples raters, the unit
    map resamples clusters. Its never-claim list is on screen and in the report. The scenario and
    expert maps show which options win in the same futures and which hedge each other (A6).
  - M-9: the report says only what the closed report outline holds. An unverified point cannot leave its stop;
    a statement the closed outline does not hold is marked and recorded with the approval, never blocking it
    (the owner, Q-BLOCK b, 2026-12-07; `report-delivery#RD15`).
  - M-10: the whole fictional Velis journey runs over HTTP and in a browser on recorded doubles, with zero
    paid calls, within the study's spend limit.

**The critical path, in order** (the execution contracts' § The pivot's critical path):
1. Data contracts (W1).
2. The model platform and cost scenarios (W2).
3. Their `ESTIMATED` methods, after the methodology owner's answers (W3).
4. The scenario and expert maps (W3).
5. The unit and period maps, after the synthetic suite passes (W4).

Deep Research v2, the public data routes and the register personal-data records run beside them: the
gate additions in W1, routes and extraction in W2, credibility and as-of in W3. The Lead, the
workbench frame, the working copy, client knowledge, the report engine, Settings, the prototypes'
build and production keep their waves, minus their parked chunks.

**What does not change.**
- The rules: models propose, code computes, a person approves.
- The evidence capability, the report engine with locked numbers, Deep Research's verbatim rule.
- Every settled decision of §11.1 that is not about the survey lane.

**Answered by the owner on 2 Nov** (ADR 0046 § Open):
- Q1, the grades: the code's grades stay, `CALCULATED` and `ESTIMATED` added, one mapping table
  (`cost-model-study#CP8`).
- Q2, class gates: enforced in any deployment that holds a real client's data; develop advisory
  (`client-data-in-analysis#9`).
- Q3, the panel: retired with the lane.
- Q4, the name: Sociomapa systémů, never SOMECS; A. Bahbouh checks the name and licence
  (`sociomapa-systemu#SYS0`, `#SYS12`).
- Q5, frozen-lane defects: the lane is archived after the MVP's acceptance (`mvp-master-plan#MP19`).
- Q6, market size: top-down (MKT2, MKT4, MKT5).
- Deep Research's engine freeze is lifted for v2's listed capabilities only (A14).

**Open:** the methodology owner's ten statistical questions, with the SOMECS check
(`sociomapa-systemu#SYS0`).

## The MVP line (2026-12-07)

**Status: written 7 Dec 2026 from the owner's answers on the AIA MVP Map's Decisions tab** (stored there as
`q:<ID>` marks, each "chosen by Nigel on a thread card, 7 Dec 2026"). The MVP line is the map's set of cards:
what the ChemVitro study (`prototypes/obchodni-model/MVP-SCOPE.md`, the scope record of 9 Nov) cannot do
without, plus what the owner already put in. This section is the one place that says which plan chunk builds each
needed card, what each new piece is estimated at, and in which wave it sits. It does not copy any plan's chunks.

### What the owner answered, and what it moves

| Question | Answer | What it moves in the plans |
|---|---|---|
| Q-SPINE | a: the line stands | nothing; the line is the MVP |
| Q-END | b: the MVP ends at a production release | the release path is needed, and the production hardening and the spending check come into the MVP (wave W6) |
| Q-ACCEPT | c: a known-answer calculation, then ChemVitro, plus a competitor case | `cost-model-study#CR10b` first, ChemVitro second, and a new plan `competitor-analysis` (wave W7); its material does not exist yet (CA0) |
| Q-GUAR | a: a team member stands behind an input | `cost-model-study#CR2` reworded; the map's walkthrough and W15 to be reworded |
| Q-WMAP | b: a weight test on every map | the weight-settings map leaves the MVP; `sociomapa-systemu#SYS25` |
| Q-FINTAB | a: plan the finance table on Výsledky | `cost-model-study#CM10` |
| Q-CLIENTNAME | a: the client-name rule is needed in the MVP | `deep-research-web-search#57`, `#57a` placed in W2 |
| Q-MLLOOP | a: registered models in the MVP, a new model only on the owner's click | input-questions-research IQR3 and IQR5 (draft PR #1173); other learning after the MVP |
| Q-BLOCK | b: an unsupported statement only warns | `report-delivery#RD15`; M-9 reworded (§ The pivot) |
| Q-COSTSCOPE, Q-MODELSCREEN, Q-CHAPLIB | a: plan and estimate all three | `cost-model-study#CR1b`, `#CP7b`; `research-findings-stage#FND15` |
| Q-RSTART | closed | answered by the research plan (PR #1173) |
| Q-PROFILE | the map inputs as the line places them | Budoucnosti, Experti, Jednotky, Čas and the indicator profile |
| Q-PLANWORDS | a: plan files to the 13 Nov methodology before SYS2 | `sociomapa-systemu#SYS27` in W1 |
| Q-HEDGE b, Q-TAXADV a, Q-TEMPL, Q-SBIRKA d, Q-SHARE export, Q-XLSX a, Q-FETCH a, Q-MLFIRST a, Q-FIRST a | his marks of 19 Nov confirmed | no plan change, except Q-SBIRKA d in `competitor-analysis#CA5` |

The owner also decided on 7 Dec that Deep Research runs on every study and feeds every model answer (map decisions
D-RESLOOP and D-NOMODEL; input-questions-research IQR0, draft PR #1173).

### The needed cards and the plans that build them

Status: **built** (on develop), **plan** (every part is a chunk in a plan file on this branch), **wait** (planned,
but a part waits on an open point or an unmerged pull request). On 7 Dec morning the 41 needed cards read 7 built,
11 in a plan file, 13 only in the scope record and 10 with a part no plan built. After this section the cost
decision has **46 needed cards: 7 built, 37 planned, 2 waiting**. The four added are the release path (from
optional), the production hardening, the spending check and the client-name rule; the weight test on every map
replaces the weight-settings map.

| Step | Card | Status | Built by | Note |
|---|---|---|---|---|
| Zadání | The decision, its options and the client's frozen rule | plan | decision-brief#DB0, #DB3, #DB3b; research-findings-stage#FND1; cost-model-study#CP3, #CR7 | tie treatment proposed (Q-TIE) |
| Zadání | Readiness checks, then the hand-off to later steps | plan | decision-brief#DB4, #DB5, #DB6 | now in W2 |
| Data | Client files kept once, read and previewed | built | client-knowledge-lifecycle#K2a, #K2c; client-data-in-analysis#8a |  |
| Data | A data contract per table, accepted on Data | plan | client-data-in-analysis#2, #2a, #3, #3a, #3b, #10 |  |
| Data | Every data problem decided; conversions and cost scope declared | plan | client-data-in-analysis#13; cost-model-study#CR1b | Q-COSTSCOPE a |
| Data | Numbers from client documents, checked on their page | plan | client-data-in-analysis#11 |  |
| Data | Client numbers admitted and labelled 'z dat klienta' | wait | client-data-in-analysis#0, #1, #5, #7; cost-model-study#CP9 | waits on the admission rule (Q-CLIENTNUM) |
| Rešerše | Approved settings and client rule before paid research | built | deep-research-web-search#1, #40-#44, #52, #53 |  |
| Rešerše | Run web research and read quoted findings | built | deep-research-web-search (19 chunks, built) |  |
| Rešerše | Start research on the decision's own questions | wait | input-questions-research#IQR0-#IQR6 (draft PR #1173) | waits on PR #1173; IQR3 and IQR5 on the question layer in the repo (Q-MASTERSW) |
| Rešerše | Type public and legal values with source and state | plan | deep-research-v2#DRV1, #DRV3, #DRV5 | now in W3 |
| Rešerše | Research that names the client's market, or explains a result | plan | deep-research-web-search#57, #57a; input-questions-research#IQR0 | moved in: Q-CLIENTNAME a |
| Předpoklady | One inputs table with sources and guarantors | plan | cost-model-study#CP1, #CP1b, #CR0, #CR2, #CM7; decision-brief#DB3b; legal-context#LGL3 | guarantor = a team member (Q-GUAR a) |
| Předpoklady | Inputs computed from the client's files | plan | cost-model-study#CP4, #CR3b |  |
| Předpoklady | Ranges and spreads, with gaps never filled in | plan | cost-model-study#CR0, #CR1, #CR2, #CR3; decision-brief#DB1 |  |
| Předpoklady | Declared links between inputs, drawn together | plan | cost-model-study#CR3 |  |
| Model | The site model, kept in the study and frozen | plan | cost-model-study#CP1, #CP2, #CP3, #CP7, #CM7, #CM8 |  |
| Model | See the model and its inputs on screen | plan | cost-model-study#CP7, #CP7b, #CM8 | Q-MODELSCREEN a |
| Model | Run thousands of futures, the same every time | plan | cost-model-study#CP2, #CP5, #CP6, #CP10, #CR3, #CM8 |  |
| Model | Estimates stay internal until their method is approved | plan | cost-model-study#CP10, #CM6, #CR9, #CR10, #CR10b; report-delivery#RD0, #RD13 |  |
| Výsledky | Headline results as a middle value with its range | plan | cost-model-study#CP8, #CR3, #CR8 |  |
| Výsledky | The client's rule gives the verdict, at three rates | plan | cost-model-study#CR2, #CR3, #CR7, #CR7b, #CM8; decision-brief#DB3b |  |
| Výsledky | What further information is worth, by the client's rule | plan | cost-model-study#CR6, #CR6b |  |
| Sociomapa | Maps declared first, approved, never the recommendation | plan | sociomapa-systemu#SYS0, #SYS12, #SYS26 |  |
| Sociomapa | Planted-answer tests each map must pass | plan | sociomapa-systemu#SYS0, #SYS1, #SYS1b |  |
| Sociomapa | Futures map, its stability test and shared-failure table | plan | sociomapa-systemu#SYS7, #SYS8, #SYS9, #SYS9b |  |
| Sociomapa | Weights tested on every map, and crossed with futures | plan | sociomapa-systemu#SYS25 | moved in, the weight test only: Q-WMAP b |
| Sociomapa | Maps on the Sociomapa step and in the report | plan | cost-model-study#CS5; research-findings-stage#FND1, #FND10 |  |
| Osnova | The outline as chapters and short points | plan | research-findings-stage#FND0, #FND15; situation-reports#RC1 | Q-CHAPLIB a |
| Osnova | Every point shows what stands behind it | plan | research-findings-stage#FND0, #FND2; cost-model-study#CP8, #CP8b; analysis-frameworks#AF0 |  |
| Osnova | Research findings and model results become candidate points | plan | research-findings-stage#FND3, #FND16 | what a result hands over proposed (Q-RESOUT) |
| Osnova | Linked tables and the model's three chart types | plan | research-findings-stage#FND4; cost-model-study#CP8 |  |
| Osnova | Close stops; an unsourced point holds the hand-off | plan | research-findings-stage#FND8 |  |
| Report | Czech draft written from the closed outline | plan | research-findings-stage#FND9, #FND13; report-delivery#RD5a, #RD11; cost-model-study#CP8, #CR9 |  |
| Report | A grade and a source beside every number | plan | cost-model-study#CP8, #CP8b, #CP10, #CR8; research-findings-stage#FND13; artifact-report#RPT8a |  |
| Report | Check, approve and download one exact version | plan | research-findings-stage#FND9; report-delivery#RD1, #RD3, #RD7, #RD15 | warns, never blocks (Q-BLOCK b) |
| Lead | The workbench, the Lead and the saved draft | built | working-copy-edit-ops#WCE1, #WCE7c, #WCE7d1 |  |
| Lead | Paid work quoted, held and confirmed first | built | lead-orchestration#LO1, #LO15 |  |
| Workspace | Client files, Settings and the approval ledger, as built | built | (as built) |  |
| Workspace | Client material reaches AI only over approved routes | built | (as built) |  |
| Platform | Nine business steps replace the survey stages | plan | research-findings-stage#FND1 |  |
| Platform | Agreed defaults on record; changes mark results stale | plan | cost-model-study#CR0; report-delivery#RD14; research-findings-stage#FND8, #FND17; client-data-in-analysis#9 |  |
| Platform | ChemVitro proven: known answers, planted mistakes, recorded journey | plan | mvp-master-plan#MP17; cost-model-study#CR10b; mvp-acceptance-harness#5, #6, #10 | Q-ACCEPT c; the second case is competitor-analysis#CA11 |
| Platform | A live run, then one checked production release | plan | mvp-acceptance-harness#7, #11, #12; production-environment#PE1a-#PE1f, #PE2, #PE5, #PE8, #PE9a, #PE9b, #PE10 | moved to needed: Q-END b |
| Platform | Production hardened before the first real client | plan | production-environment#PE4, #PE11, #PE12; mvp-acceptance-harness#18; architecture-enforcement#12 | moved in: Q-END b |
| Platform | Spending checked against the ledger and cloud bill | plan | develop-spend-attribution#3, #4, #5b, #6; deep-research#4; client-budget#CB5; production-environment#PE7 | moved in: Q-END b |

**The second acceptance case** (Q-ACCEPT c) needs six more cards, all built by `competitor-analysis`: **52 needed
cards in all**, 5 planned and 1 waiting on the case material.

| Step | Card | Status | Built by | Note |
|---|---|---|---|---|
| Zadání | Study types and a ranking rule for competitor comparisons | plan | competitor-analysis#CA1, #CA2 | second case (Q-ACCEPT c) |
| Zadání | Competitor study set-up: steps by type, level, perspective | plan | competitor-analysis#CA1, #CA2 | second case |
| Rešerše | Company, tender and land registers fetched automatically | plan | competitor-analysis#CA4, #CA5 (public-data-routes#PDR0, #PDR6, #PDR7) | second case; the other registers stay optional |
| Výsledky | Competitor study: ranking, profiles, price gaps and ratios | plan | competitor-analysis#CA7, #CA9 | second case |
| Sociomapa | Financial-profile map; the Lead proposes each map's set-up | plan | competitor-analysis#CA8 | second case; soc-50 and soc-58 stay after |
| Platform | Competitor analysis as a second study type | wait | competitor-analysis#CA0, #CA1, #CA3, #CA10, #CA11 | second case; waits on the case material (CA0) |

### The waves, re-cut

The scope record's five waves (MVP-SCOPE.md § 7, session-days, three build sessions) keep their content and names;
the additions are placed where their predecessors are. Two waves are new: **W6 · Produkce** (Q-END) and
**W7 · Druhý případ** (Q-ACCEPT c). Each estimate is set against a comparable chunk; the basis is in the plan that
owns the chunk.

| Wave | Scope record | Added on 7 Dec | Total |
|---|---|---|---|
| **W1 · Smlouvy a Data** | 24-34 | DB3b tie treatment (inside DB3b) 0-1; SYS26 row source and rule beside the map 1-2; SYS27 plan wording to the 13 Nov method 1-2 | **26-39** |
| **W2 · Vstupy a Model** | 24-35 | CR1b cost-scope check 2-3; FND17 impact rule for the business steps 3-4; DB4, DB5, DB6 checks, hand-off, journey 5-8; CP7b screens, part 1: inputs table, Data contract state 3-4; IQR0, IQR2 research on every study 4-6; web search #57, #57a client name kept out of queries 2-3 | **43-63** |
| **W3 · Budoucnosti a Rozhodnutí** | 23-33 | CM10 finance table on Výsledky 2-3; CP7b screens, part 2: timeline, cost items 2-3; DRV1, DRV5 and typed entry from a quote 7-10; IQR1, IQR4 research needs, findings to Rešerše 4-6 | **38-55** |
| **W4 · Informace a mapy** | 26-37 | weight-settings map out (scope SYS13 + CS1) -6 to -4; SYS25 weight test on every map 2-3; FND15 chapter library, RC1 included 4-6; FND16 model results into the outline 3-4; IQR3, IQR5, IQR6 research into the models 6-10 | **35-56** |
| **W5 · Zpráva a přijetí** | 19-29 | RD15 meaning check (warns) 3-5; FND18 quality annex 2-3; tier B live run on develop (harness 7, 11, PE8) 4-5 | **28-42** |
| **W6 · Produkce** | – | production environment and release (PE1a-PE1f, PE2, PE5, PE9a, PE9b, PE10, harness 12) 12-18; hardening (PE4, PE11 fixes, PE12, harness 18, rate limits) 9-16; spending check (deep-research 4, spend attribution 3, 4, 5b, 6, CB5, PE7) 7-11 | **28-45** |
| **W7 · Druhý případ** | – | competitor-analysis CA0-CA11 41-63 | **41-63** |

**Build time.** To the production release (W1 to W6): **198-300 session-days**, against 116-168 in the scope
record. With the competitor case: **239-363**. At three build sessions (15 session-days a week) that is about
13 to 20 weeks to the release, and about 16 to 24 weeks with the second case; a
fourth session on W7 once its material exists takes about three weeks off the second figure. The rise comes from
the production release (28-45), Deep Research on every study (IQR0-IQR6 and the client-name rule, 16-25), the
second case (41-63) and the gaps no plan built (about 30-45). The waves of the development plan
(`.planning/mvp-execution-contracts.md`) are not renumbered here; the new chunks are entered in its second table
with these waves.

**Not estimable yet**, as in the scope record: anything that waits on an open point below.

### Proposals for the owner to confirm

Each is written into its plan as a proposal; the plan builds the proposed default until the owner answers on the
map.

1. **Q-TIE, how a tie is treated** (`decision-brief` § Added for the MVP line): a tie gives no recommendation
   between the tied options, the enquiries that would settle it are listed, and one tie-break may be declared
   before the freeze.
2. **Q-RESOUT, what a model result hands to the outline** (`research-findings-stage` FND16): per option the
   verdict and each condition, the middle result with its 90 % range, the chance of beating the reference and the
   unsettled comparisons; a stale run marks its points stale and reopens their stop.
3. **Q-QAANNEX, what the quality annex holds** (`research-findings-stage` FND18): nine generated parts, from the
   state of the inputs to what would change the verdict.
4. **The second case's size** (`competitor-analysis`): 41-63 session-days, wave W7.

### Still open: not decided here

- **Q-CLIENTNUM** (the methodologist): the rule that admits client numbers; `client-data-in-analysis#0`.
- **Q-RATERS** (Aram and the methodologist): 5 raters for Vlivy, 12 experts for the expert map.
- **Q-MASTERSW** (Aram): when the question layer and its models come into the repository; IQR3 and IQR5 wait on it.
- **Q-DATALIC** (Aram): the licences of the public data behind the models, before the release.
- **Q-MAPMODELS** (Aram): where the models that place options on the 2D map live.
- **Q-SYS13**: one id, two works; this branch leaves SYS13-SYS24 to Aram's branch and starts at SYS25.
- **The competitor case material** (CA0): nobody is named to write it.
- **ID clash, fixed here:** the scope record's `report-delivery#RD13` (release eligibility) is written as
  `report-delivery#RD14`, because RD13 already exists.

## The scope baseline (2026-10-20), for the owner's signature

**Status: signed by the owner, 2026-10-20, about 23:10 UTC** ("ok lets sign it", in the coordinator's
session). The scope freeze (the owner, 2026-10-20, about 15:25 UTC) held every feature chunk until
this signature; it is lifted for the chunks in **In**, in their waves. The baseline is written against
`develop` @ `47e5536`, from the owner's 48 answers of the same day, recorded word for word in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (decision ids from
[`decision-list.md`](../evidence/scope-freeze/decision-list.md), #516), and the inputs' proposed
edits, consolidated in [`proposed-edits.md`](../evidence/scope-freeze/proposed-edits.md) (#522).
Signing settles **In** and **Out**, including the owner's answers to Q1-Q8; it does not answer
**Open**, whose items each name who answers and what waits on them.

### In

**The MVP as already planned.** The goal of §1; the fifteen criteria of `MVP-ACCEPT-2` (AC-01 to
AC-15), as amended below; the core plans of §3.1 with their open chunks and waves
(`mvp-execution-contracts.md`); every settled decision of §11.1.

**Added or settled by the freeze** (D-nn is the decision's id):

| Area | What is in | Chunks |
|---|---|---|
| Money | The four names: Rozpočet klienta, Rozpočet studie (renaming "Strop rozpočtu"), Peněženka, Práh potvrzení (D-01). A plan's approval confirms each step ceiling it showed; a grown ceiling parks (D-02). No raise above the client's wallet ceiling; only the ceiling moves (D-03). A plan finishes the steps tied to its revision when the design moves (D-04). Deep Research charged at its ceiling until M11 (D-05) | `lead-orchestration#LO0`, `lead-orchestration#LO1`, `lead-orchestration#LO4`, `lead-orchestration#LO10` |
| Working copy | Conflicts per field (D-06); an unaccepted change `REJECTED`, `DROPPED_STALE` on conflict (D-07); the lock covers the declared inputs and the sets they rate (D-30); structural auto-accept by a named server path under the person's standing choice, switched per stage on Můj Vedoucí, off by default (D-31) | `working-copy-edit-ops#WCE5`, `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c`, `working-copy-edit-ops#WCE8`, `working-copy-edit-ops#WCE11` |
| The Lead | Each researcher builds and names their own Lead, never transferred (D-32 to D-34); Deep Research from the Lead (D-12); stopping a turn and an approved plan (D-18); conversation controls (D-38); streaming, a file from the composer, unprompted comments as paid turns in the wallet (D-39) | `lead-orchestration#LO5a`, `lead-orchestration#LO17`, `lead-orchestration#LO18`, `research-lead-workbench#29`, `research-lead-workbench#30`, `lead-orchestration#LO11` |
| Sociomap | `aia-sociomap-5` is the only method of new runs; the old methods leave every product path; maps are drawn from `-5` (D-13). Only the methodologist edits methodology (D-14). Matrix and comparison modes (D-42) | `signed-off-sociomap-method#8`, `signed-off-sociomap-method#9`, `signed-off-sociomap-method#10`, `research-lead-workbench#20`, `segment-maps-and-drilldown#11` |
| Evidence and reports | An assumption is supported or contradicted only with an admitted respondent claim (D-16); after a replacement the newer run is read, both named (D-36); results charts and a CSV/XLSX export (D-41); Deep Research context in the client report (MVP-26); stimuli shown to respondents (D-45) | `assumptions-and-open-answer-coding#AOC0`, `run-qc-and-checkpoint#RQC5`, `report-delivery#RD12`, `research-lead-workbench#31`, `report-delivery#RD11`, `working-copy-edit-ops#WCE14`, `run-qc-and-checkpoint#RQC13` |
| Deep Research | A refused run fails, worded by cause, retryable under fresh pins (D-10); the acceptance study cites one known dead URL for the archive (D-11); a run's routes on its record | `deep-research-web-search#53`, `deep-research-web-search#54`, `deep-research-web-search#51a` |
| Client pages and Settings | Posture (built by `deep-research-web-search#53`) and wallet ceiling on Profil → Pravidla, listed read-only in Settings (D-17); the data contract accepted in the Brief drawer, the Data tab read-only (D-37); delete: a client by an admin, a source by a researcher, knowledge retired (D-29); deactivating a member (D-27); a cross-client portfolio, project memory over approved reports, an organization's monthly spend (D-47); Simulace hidden (MVP-31); no paid start outside the Lead over HTTP (D-15) | `client-knowledge-lifecycle#K11`, `client-data-in-analysis#10`, `study-data-lifecycle#SDL3`, `study-data-lifecycle#SDL4b`, `two-roles-human-ai-gates#8`, `client-knowledge-lifecycle#K9`, `client-knowledge-lifecycle#K10`, `develop-spend-attribution#6`, `client-knowledge-lifecycle#K12`, `system-prompts-settings#14` |
| Acceptance | AC-14 reads typed settings plus a composition digest on each run (D-09); AC-01's 404 is for another organization (ADR 0019); accessibility (axe) and performance budgets are release gates (D-48) | `lead-orchestration#LO12c`, `mvp-acceptance-harness#14`, `mvp-acceptance-harness#10`, `mvp-acceptance-harness#18` |
| Production and release | Egress blocks private and metadata ranges only (D-19); the proposed sizes (D-20); tagged inference profiles (D-21); production starts empty, bootstrapped by an operator command (D-22); an external security review (D-23); per-member rate limits (D-24); RPO 24 h, RTO 4 h (D-25); GlitchTip for errors (D-26); terms, privacy notice, client DPA and the panel-licence confirmation before the first client (D-28) | `production-environment#PE4`, `production-environment#PE7`, `production-environment#PE10`, `production-environment#PE11`, `architecture-enforcement#12`, `production-environment#PE9a`, `production-environment#PE9b` |
| Added by the follow-ups | Stage-to-stage handoff: every stage worker's declared inputs, hypotheses in the analysis, staleness on pending proposals, pending proposals in the Lead's context (Q12); Lead-proposed study notes (page Q10); the RETIRED status (page Q11) | `lead-orchestration#LO9d`, `assumptions-and-open-answer-coding#AOC3`, `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c`, `lead-orchestration#LO7`, `lead-orchestration#LO19`, `assumptions-and-open-answer-coding#AOC0` |
| Added by Q1-Q8 | The Metodik mark (Q4); Metodika's full `-5` comparison (Q8); the study's context file (Q5); free report edits with every number a ref, and the Lead's governed web search (Q6); a GlitchTip uptime monitor (Q7) | `signed-off-sociomap-method#10`, `signed-off-sociomap-method#11`, `lead-orchestration#LO19`, `report-delivery#RD6`, `lead-orchestration#LO20`, `deep-research-web-search#56`, `research-lead-workbench#32`, `production-environment#PE9b` |
| Proposals | The ADRs 0028 to 0038 (#512) as Proposed; the owner's yes to amend ADR 0026 and ADR 0008 as each is accepted, including the "frozen retrieval" wording (D-08) | `mvp-master-plan#MP5` |

### Out

- Map node drag as a stored view override; camera-only operations satisfy AC-09 (D-40).
- A locked attention-check question (D-43); MVP-24's QC warnings stay.
- The question chain: the Brief's decisions, expected answers and done-when (D-44).
- Known-truth anchors, an instrument library, schedules and pause, "society insights" (D-46).
- Handing a Lead over and an admin reading another researcher's Lead files (D-32 to D-34; a departed
  member's Lead is sealed, then deleted, Q14), and assigning a study to one researcher's Lead (Q5); ADR 0030 is narrowed to the
  Lead's own file history.
- `aia-sociomap-1` to `-4` in any product path (D-13, Q3); a stored older run keeps its data and says
  its map is from an older method (Q2).
- Export of a client's data and erasing one person as features: an operator procedure in the
  runbook for about ten users (D-29).
- As before the freeze: Simulation (§3.2 `simulation-studio`), the Class B search route (§3.3; an EU
  processor of its own, apart from Brave's Class B queries under page Q20),
  SOMECS (`sociomapping-engine`), the holdout validation and client-facing analysis prose
  (`panel-grounded-respondents`), and every POST row of §3.2.

### The owner's answers to the baseline's questions (2026-10-20, 19:37-19:46 UTC)

Answered on the PM status page by the owner's account, relayed by the coordinator, and recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (second table). They are part
of **In** and **Out** above.

| # | Answer | Chunks |
|---|---|---|
| Q1 | The switch to `-5` merges when built; every `-5` map stays internal, and none reaches a client, until the methodology owner's register entry (MQ-01) | `signed-off-sociomap-method#8` |
| Q2 | A stored `-1`/`-3` run keeps its data; its map panel says "Mapa ze starší metody; spusťte běh znovu" | `signed-off-sociomap-method#8`, `research-lead-workbench#20` |
| Q3 | `-1` to `-4` leave every product path; the old engine and its golden fixtures stay as tested reference | `signed-off-sociomap-method#8` |
| Q4 | A "Metodik" member mark, granted by an OWNER, held by A. Bahbouh, gates storing and activating methodology versions | `signed-off-sociomap-method#10` |
| Q5 | No study assignment: every researcher's own Lead works in every study they open. **New scope:** a per-study context file every Lead reads, kept current | `lead-orchestration#LO11`, `lead-orchestration#LO19`, `research-lead-workbench#32` |
| Q6 | Free report edits, every number still a ledger ref; the Lead's governed "Hledat na webu" through `RetrievalGate`, OPEN clients, charged to the wallet, with a fast, rich result (several results, inline citations, no extra clicks) | `report-delivery#RD6`, `lead-orchestration#LO20`, `deep-research-web-search#56`, `research-lead-workbench#32` |
| Q7 | GlitchTip stays the error tracker; production adds a GlitchTip uptime monitor alerting Nigel Blount | `production-environment#PE9b` |
| Q8 | Metodika's comparison shows all of `-5`'s outputs in the MVP (against the recommendation) | `signed-off-sociomap-method#11` |

### The owner's answers to the questions those raised (2026-10-20, about 20:35 UTC)

Answered on the PM status page (page ids in brackets), relayed by the coordinator, and recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (third table).

| # | Answer | Chunks |
|---|---|---|
| Q9 (page Q10) | The study context file is code-built plus "Poznámky ke studii" that any researcher's Lead proposes and a person accepts; the auto-accept toggle applies. His note on live-editing documents is being clarified and is not planned yet | `lead-orchestration#LO19` |
| Status set (page Q11) | An assumption is UNTESTED, SUPPORTED, CONTRADICTED or RETIRED; no UNVERIFIED | `assumptions-and-open-answer-coding#AOC0` |
| Stage handoff (page Q12) | (a) all five gaps closed: every stage worker gets its declared upstream inputs, hypotheses reach the analysis, staleness reaches pending proposals, the Lead sees pending proposals, a card-started job returns to the Lead | `lead-orchestration#LO9d`, `assumptions-and-open-answer-coding#AOC3`, `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c`, `lead-orchestration#LO7`, `lead-orchestration#LO6` |

### The owner's answers of 20:50-21:04 UTC (page Q13 to Q18)

Relayed by the coordinator from the PM status page; recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (fourth table).

| Page | Answer | Chunks |
|---|---|---|
| Q13 | A Lead's edits reach the study context file and reports as each researcher chooses: tracked-change suggestions (default) or direct, undoable rewrites; the editor is open (Wordcraft?) | `lead-orchestration#LO19`, `report-delivery#RD6` |
| Q14 | A departed member's Lead is sealed, then deleted at MVPQ-07's retention end | `lead-orchestration#LO11` |
| Q15 | Production's hostname is `app.ai-analytics.ai` | `production-environment#PE1e` |
| Q16 | Brave at release for OPEN clients; Brave for Class B queries is being confirmed (Open) | `deep-research-web-search#53` |
| Q17 | Approved old-method reports stay downloadable; an old-method retry is refused with a link to a new `-5` run | `signed-off-sociomap-method#8`, `report-delivery#RD3` |
| Q18 | A Lead web lookup needs no card: 3 queries, 5 pages and 2 lookups per turn, a wallet hold, OPEN clients only | `lead-orchestration#LO20` |

### The owner's answers relayed at 21:41 UTC (page Q19 to Q21)

Relayed by the coordinator from the PM status page; recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (fifth table).

| Page | Answer | Chunks |
|---|---|---|
| Q19 | Evaluate before adopting: a W1 spike compares Wordcraft, ONLYOFFICE Docs and Collabora Online against Tiptap, a go/no-go to the owner | `research-lead-workbench#33` |
| Q20 | The owner's determination: Brave may receive Class B (design-derived) queries for every client, CLASSIFIED included; Class A only as code-extracted fields (Q22), operators in (Q23) | `deep-research-web-search#57` |
| Q21 | The coordinator keeps merging reviewed, green PRs | — (no plan edit) |

### The owner's answers of 21:55-21:57 UTC (page Q22 to Q24)

Relayed by the coordinator from the PM status page; recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (sixth table).

| Page | Answer | Chunks |
|---|---|---|
| Q22 | Class A reaches a query only as fields code extracts from approved knowledge (category, market, named competitors); never free text or documents; code picks the fields | `deep-research-web-search#57a` |
| Q23 | Search operators (`site:`, `filetype:`, `intitle:`) are in the MVP, written by the model; RetrievalGate checks every URL and hop | `deep-research-web-search#58` |
| Q24 | The Lead's lookup works for CLASSIFIED clients behind a plan card; OPEN clients need none | `lead-orchestration#LO20`, `deep-research-web-search#56` |

### The owner's Lead chat decisions of 22:39-22:42 UTC (page Q25 to Q30)

Relayed by the coordinator from the PM status page (Q29 answered at 22:48-22:51); recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (seventh table). They
apply to the Lead conversation plan (`lead-conversation.md`, LC0-LC18, #529) and its Proposed ADR 0041,
which a design session is writing; their chunks get waves when that plan lands.

| Page | Answer | Chunks |
|---|---|---|
| Q25 | A long conversation is kept as a decision digest plus a model summary, its context preserved as fully as possible | `lead-conversation#LC3`, `lead-conversation#LC7`, ADR 0041 |
| Q26 | Feedback on the Lead's answers is in the MVP | `lead-conversation#LC12` |
| Q27 | Messages queued while the Lead works are stored on the server and answered together | `lead-conversation#LC5` |
| Q28 | The 96 KB context cap stays, with a budget per layer | `lead-conversation#LC4`, ADR 0041 |
| Q29 | No threads within a study: the study is the thread | `lead-conversation.md` |
| Q30 | Regenerate and edit-and-resend are in the MVP | `lead-conversation#LC10` |

### The owner's input decisions of 22:48-22:51 UTC (page Q31 to Q34)

Relayed by the coordinator; recorded in
[`answers-2026-10-20.md`](../evidence/scope-freeze/answers-2026-10-20.md) (eighth table). They apply
to the input-interactions plan (#528).

| Page | Answer | Chunks |
|---|---|---|
| Q31 | Inline edits of a knowledge item are batched into one revision per editing session | `input-interactions#2` |
| Q32 | Scale ranges as presets plus "Vlastní"; every scale point (1-10) gets a verbal label, not only the ends | `input-interactions#3b1`, `input-interactions#3b2` |
| Q33 | Report approval stays a modal naming the document | `input-interactions#6` |
| Q34 | Any member may rename a client, audited, under EDIT_CLIENT_PROFILE | `input-interactions#7` |

### The owner's audit answers of 2026-10-25 (about 21:15 UTC)

Relayed by coordinator 3 from the audit page; all thirty are in
[`mvp-owner-decisions.md`](../mvp-owner-decisions.md) § The audit answers of 2026-10-25 and summarised in
`overview.md`. Those that move this register:

| Id | Answer | Chunks |
|---|---|---|
| MP3 | (b) go plan by plan: each §3.2 disposition confirmed with its plan's owner, one plan at a time. **Being reviewed, not decided** | `mvp-master-plan#MP3` |
| SCOPE-OVERRIDES | (d) another combination: "i want to review each individually"; S2-S5 go to a review page. **Being reviewed, not decided** | §11.3 |
| MVPQ-06 (rest) | (a) the plan's proposed targets adopted for evaluations 25, 26 and 39 | `deep-research-web-search#25`, `deep-research-web-search#26`, `deep-research-web-search#39`, `deep-research-web-search#27` |
| COHESION-Q5 | (c) no dates: I-2 and I-4 stay undated | `mvp-cohesion.md` §5 Q5 |
| PERF-BUDGETS | (b) planning proposes per-journey numbers in that chunk's PR; the owner approves them there | `mvp-acceptance-harness#18` |
| ADR-0041 | (b) accept with amendments; the amendment is being drafted, the ADR stays Proposed | `lead-conversation#LC0` |
| ADR-HELD | (a) 0027, 0034, 0036 and 0037 each accepted once its methodology answer is written in | `mvp-master-plan#MP5` |

### Open: signing does not answer these

| # | Question | Who answers | Waits on it |
|---|---|---|---|
| — | The editor's go/no-go after the spike (page Q19): Wordcraft, ONLYOFFICE Docs or Collabora Online, against Tiptap | the owner | `research-lead-workbench#33`, `lead-orchestration#LO19`, `report-delivery#RD6` |
| — | Scale labels in what respondents read (input-interactions 3b, finding IA-7, PR #528): it moves the respondent-system fingerprint the holdout validation binds to; the wording rule is the methodology owner's | A. Bahbouh | `input-interactions#3b3` (switching on `AIA_AI_SCALE_LABELS_IN_PROMPT`, which 3b1 built off); `panel-grounded-respondents` 7f-7h |
| — | ADR 0041 (the Lead's conversation and context, #529) accepted. *2026-10-25: (b) accept with amendments; the amendment is being drafted* | the owner | `lead-conversation#LC0` |
| — | The methodology owner's decisions MQ-01 to MQ-24, MQ-01 (the `-5` register entry) first | A. Bahbouh | `mvp-methodology-packet.md` (#510); §11.4 |
| — | The scope overrides S2 to S5, only if wanted (§11.3). *2026-10-25: (d), the owner reviews each individually; not decided* | the owner | §11.3 |
| — | Each ADR 0028 to 0038 accepted (the owner; A. Bahbouh on the method parts), and the new ADR for the Lead's web lookup (Q6) written. *2026-10-25: 0034, 0036 and 0037 (with 0027) accepted once each methodology answer is written in* | the owner | `mvp-master-plan#MP5`, `lead-orchestration#LO20` |

### Signature

Signed: Nigel Blount, product owner ("ok lets sign it", relayed by the coordinator at his word)   Date: 2026-10-20

## 2. The three failures this plan exists to prevent

1. **A plan that is right and not connected.** `deep-research.md`'s status table said Wikipedia was the
   only live search route while Brave, public fetch and most connectors were built; the owner was
   told "only Wikipedia". (The first version of the reach plan swung the other way and said every route
   family was built; tracing showed procurement has no live source, the crawler and the triage readers no
   caller, and the connectors run only under `AIA_DEEP_RESEARCH_AGENT_DIRECTED`.) Rule: a status that a machine can read is read by a machine (`deep-research-web-search#52`), and a status a person writes names its SHA.
2. **A switch nobody threw.** Every AI button in every stage fails on develop with `route
   bedrock-eu-primary is not approved for CLASS_A_CLIENT_CONFIDENTIAL`, because the route is approved
   for Class C only until an operator records the Bedrock retention and sets four parameters
   (`deploy/develop/README.md` § AI route classes), and the deploy's smoke never looks:
   `smoke.py:207-214 @ 769917f` reports the AI check "not runnable ... never a pass". A green deploy
   hid a product that could not run. Rule: §4's activation matrix is declared in the repository and
   checked on every deploy (`mvp-master-plan#MP6`).
3. **Two plans owning one surface.** `client-workspace` C8 says a dataset's use in a study is "V AIA
   zatím není"; `client-data-in-analysis` builds exactly that. Rule: §3 names one owner per surface
   and one disposition per plan; a plan that disagrees is re-scoped, not left to win by being later.

## 3. The plan register

**Role.** `CORE`: carries an MVP gate. `SUPPORT`: needed, gates nothing alone. `CLOSE`: finished or
superseded, to be verified and closed by its owner. `FOLD`: its remaining work belongs inside another
plan. `POST`: after the MVP, by decision. The dispositions of plans outside the development plan were
**proposed** (◇) and the owner reviewed them plan by plan in `MP3` (2026-10-25: (b)); **he answered every
one on 2026-10-26** in the Decision Review (relayed by the PM coordinator), recorded row by row in §3.2.
A CLOSE or FOLD unticks and deletes nothing: the plan keeps its chunks and its status, its body records
the disposition, and its owner closes it with a pointer when the receiving plan has the work.

### 3.1 Core: carry an MVP gate

| Plan | Session | Gate | Needs first |
|---|---|---|---|
| `research-lead-workbench` | S1 | I-1 to I-4 | edit vocabulary, `LeadWorkerSpec` |
| `evidence-integrity` | S2 | I-1, I-3 | D04 before final empty-module policy; external-context producer/consumer contract |
| `complete-study-report` | S2 | I-0 | the AI route widened for Class A and B (§4), audience 4 |
| `deep-research-web-search` | S2 | I-R, I-4 | Brave sign-off (owner) |
| `deep-research` | S2; migration reviewed by S3 | I-4, I-5 | tool-spend contract and serial migration lane; before AC-15 reconciliation |
| `client-budget` | S3 | I-1 | none |
| `client-knowledge-lifecycle` | S3 | I-1, I-3, I-5 | reviewed-source contract; K7 Simulation coverage remains post-MVP |
| `client-data-in-analysis` | S3 (4-5 S2) | I-3 | accepted ADR 0027 before runtime; the early interface proposal does not admit data |
| `research-integrity-report` | S3 | I-3 | none |
| `two-roles-human-ai-gates` | S3 | I-2, I-3 | a client-report contract |
| `develop-spend-attribution` | S3 | I-0, I-5 | semantic model identity versus invocation target resolved before profile configuration |
| `mvp-acceptance-harness` | S3 | I-0, I-5 | #503 acceptance reconciliation and one shared provider fixture |
| `system-prompts-settings` | S1 | I-3 | worker row |
| `working-copy-edit-ops` | S1 | I-1, I-2 | WCE0 covers structural operations and text-only default; S2 supplies lock fields before W1 writers |
| `lead-orchestration` | S1 | I-1, I-3 | money/authority and early worker contracts; card revision binding before the first card |
| `lead-conversation` | S1 | I-1, I-3 | ADR 0041 accepted (`lead-conversation#LC0`); after `lead-orchestration#LO7`'s first layer |
| `lead-identity` | S1 (proposed) | I-1 (proposed) | core, W3, after `lead-conversation#LC5b` and `#LC10` (Nigel, 2026-10-25 ~23:47 UTC, relayed by the PM coordinator); LI0's money amount needs its ADR 0028 amendment |
| `lead-client-knowledge` | S1 | I-1, I-3 | LK0's licence determination (Q60) first; ADR 0042 (Proposed, written in LK1) before the read round |
| `artifact-brief` | S1 | I-1 to I-4 | the umbrella `research-lead-workbench#18` (E26); the artifact contract of `research-lead-workbench#14` and `#16` |
| `artifact-design` | S1 | I-1 to I-4 | the umbrella `research-lead-workbench#18` (E26); the artifact contract of `research-lead-workbench#14` and `#16` |
| `artifact-report` | S1 | I-1 to I-4 | the umbrella `research-lead-workbench#21` (E20); the artifact contract of `research-lead-workbench#14` and `#16` |
| `input-interactions` | S1 | I-1 | the shared primitives (`input-interactions#1`) before the artifact bodies build on them; 3b's wording rule from the methodology owner |
| `report-delivery` | S3 | I-2, I-3 | a client-report contract, the evidence gate definitions (§11.4) |
| `study-data-lifecycle` | S3 | I-5 | the deletion horizons (§11.4) |
| `study-deletion` | S3 | I-5 (proposed) | **proposed core (planning, 26 Oct): all SD questions answered** (ADR 0043 accepted 2026-10-26, Q1-Q8 and SD-F1-NOW in the Decision Review); `study-data-lifecycle#SDL3`'s study half; SD7's client half first, as its own small PR (OI-232); a proposal of this register, not the owner's scope decision |
| `production-environment` | S3 | I-5 | operator items (§11.5) |
| `settings-redesign` | lane B: the Settings builder (S1) | I-1 (proposed) | **proposed core, 2026-10-26** (was SUPPORT in §3.2): the Settings pages are step 2-3 of `prototype-build`, every open chunk W1; Nigel may change it |
| `prototype-build` | the coordinator; lane A "the second account" (Nigel's art-chain organisation account) | I-1 to I-4 | the order from the approved prototypes to the product (five steps, eight lanes; Nigel's decisions of 25-26 Oct 2026); core because lane A's chunks (`prototype-build#PBA1` to `#PBA7`) are build work with no other plan, and the five step chunks index the others |
| `study-files` | S3 (RA1-RA3 with S2, who own the fieldwork dataset) | I-2 (proposed) | **core, 2026-10-27**: Nigel's decisions of 27 Oct (~01:10-01:40 UTC, the PM coordinator's chat), folders and filing in the MVP; SF1's and SF4's migrations in the serial lane; SF2 introduces the minimal retired state (W2) and `client-knowledge-lifecycle#K6` (W3) extends it; `lead-orchestration#LO18a` before SF7; `artifact-brief#BRF7` with SF6 |
| `client-pages-redesign` | S3 (the client workspace), beside lane A's shell | I-1 to I-3 (proposed) | **core, 2026-10-27**: Nigel, "build it, the design system upgrade will take place once that's finished" (canvas v5, redrawn to v7); the visual base Petrol core v4 (the design-system session's canvas v10), brought into tokens.json by CPR21, a separate later chunk; the server chunks CPR1-CPR3 before the screens that read them; `study-files#SF1` to `#SF4` before CPR12, CPR17 and CPR18; `client-knowledge-lifecycle#K9` before CPR8 |
| `cost-model-study` | S4 and S5 (ADR 0044's sessions) | I-2, I-3 (proposed) | **core since the pivot (2026-11-02, ADR 0046 decision 4)**; the data contracts (E17) before CP4; ADR 0044 stays Proposed (the owner: "Keep it Proposed"); CP10 and CR1-CR10 after the methodology owner's answers 8-10; CS1-CS5 after `sociomapa-systemu` SYS9 |
| `situation-reports` | S4 to S6 (ADR 0045's sessions) | I-3 (proposed) | **core since the pivot**: the expert map EX1-EX2 in the MVP (the owner, 2026-11-02: "Both maps in the MVP"); SR0 (ADR 0045 accepted) before RC1-RC6; FW1 (imported fieldwork) a scope call |
| `quantitative-families` | S4 and S5 | I-3, I-4 (proposed) | **core**: the owner, 1 Nov 2026 (research-stages prototype v29, after talking to the executive), finance, accounting, operations research and market size "from the beginning", and ADR 0045 (30 Oct) for market sizing; ACC, FIN and OR in W3 after the platform, MKT2, MKT4 and MKT5 in W3 (E49); MKT1, MKT3 and LINK1 parked (survey-derived) |
| `research-findings-stage` | S1 with S2 | I-1 to I-4 (proposed) | **new, 2026-11-02**: the owner's report outline (Osnova zprávy), a research study's findings stage (every point linked to its source or method); FND0's contract first; FND1 before a new study hides the survey stages |
| `sociomapa-systemu` | S2 and the methodology owner | I-2 (proposed) | **new, 2026-11-02** (ADR 0046 decision 5): SYS0's answers before each replaced statistic; SYS11 only after the suite passes |
| `deep-research-v2` | S2 | I-4 (proposed) | **new, 2026-11-02** (ADR 0046 decision 6): DRV0 before any structured or archive route goes live |
| `public-data-routes` | S2 | I-4 (proposed) | **new, 2026-11-02** (ADR 0046 decisions 6-7): `deep-research-v2#DRV0` first; person-naming fields after `register-personal-data#RPD2` |
| `analysis-frameworks` | S1 with S2, S4 and S5 | I-2 to I-4 (proposed) | **new, 2026-11-02**: the owner's frameworks in Zadání (SWOT, PESTEL, Blue Ocean, TAM/SAM/SOM, finance, operations, logistics, governance, architecture), "Ada proposes per decision", "Sourced points only"; AF0's catalogue first; AF6 with `research-findings-stage#FND2`; portfolio frameworks after the MVP |
| `diagrams` | S1 and S2 | I-2, I-3 (proposed) | **new, 2026-11-02**: the owner's "bpmn diagrams, data flow diagrams, state diagrasm, any type of graph, and table" for the Lead to control; DG0's spike and licences before any dependency; DG1's spec type before the report outline's visuals (`research-findings-stage#FND4` to `#FND6`) |
| `decision-brief` | S1 with S4 | I-1, I-2 (proposed) | **new, 2026-11-02** (ADR 0046 W1-W4): the business Zadání; DB0's contract before any stage screen; reuses `artifact-brief`'s working copy and `cost-model-study#CR7`'s rule |
| `legal-context` | S2 and the legal counsel the owner names | I-3, I-4 (proposed) | **new, 2026-11-02** (ADR 0046 W19, decision 7): LGL0's scope and disclaimer before any legal point reaches a study; routes through `public-data-routes` |
| `register-personal-data` | S3 and the legal counsel the owner names | I-3 (proposed) | **new, 2026-11-02** (ADR 0046 decision 7): RPD0 written with counsel before any register field naming a person reaches a study |
| `competitor-analysis` | the build sessions, after W5 (proposed) | I-5 (proposed) | **new, 2026-12-07**: the second acceptance case (the owner, Q-ACCEPT c); CA0's material first; wave W7 of § The MVP line |

The waves of every chunk are in `.planning/mvp-execution-contracts.md` (the predecessor graph and the table of every other open chunk); this table no longer repeats them, so there is one place to keep true. `tools/master_check.py` fails on an open chunk of these plans with no wave.

### 3.2 Outside the development plan: disposition

The owner's answer is quoted in each row: the Decision Review, 2026-10-26, relayed by the PM coordinator
(REV-MP3-*). "Against" marks an answer that differs from the proposal.

| Plan | Role | Why | Action |
|---|---|---|---|
| `productization-coherence` | SUPPORT (S1), **accepted** 2026-10-26 ("Accept: SUPPORT (S1)") | PC5 (stage track says the design changed after the run) and PC16 (rewording a question keeps its links) land inside artifacts 17-18 | add to workbench 17-18 as acceptance lines |
| `client-workspace` | FOLD into `client-knowledge-lifecycle` (S3), **accepted** 2026-10-26 ("Accept: FOLD into client-knowledge-lifecycle (S3)") | C6-C9 overlap K3, K2, K6; C8 contradicts ADR 0027 and F19 | C6 → `client-knowledge-lifecycle#K2f`, C7 → `#K2`, C9 → `#K6`; C8 re-scoped by the lifecycle's owner under ADR 0027; recorded in the plan |
| `architecture-enforcement` | SUPPORT (S3), **accepted** 2026-10-26 ("Accept: SUPPORT (S3)") | the new tables must pass its contracts; chunk 9 (a digest on scope and claims) is security | schedule beside M1-M6; not gating |
| `ai-research-activation` | FOLD into §4 and `MP7`, **accepted** 2026-10-26 ("Accept: FOLD into §4 and MP7") | its open chunk is the activation the AI route still lacks | close when `MP7` is done |
| `run-recovery-and-truth` | CLOSE, **accepted** 2026-10-26 ("Accept: CLOSE") | chunk 4 (search beyond Wikipedia) is `deep-research-web-search` 51-52 | owner closes with a pointer |
| `research-agent-workflows` | FOLD, **accepted** 2026-10-26 ("Accept: FOLD") | 5-8 are covered by D17's workers, Interpretation Research (30) and `evidence-integrity`, its I4 (OI-64, a per-respondent checkpoint) is now owned by `run-qc-and-checkpoint#RQC0` (§6, G26); **the transfer is done in this plan** | close with a pointer to RQC0; no checkpoint work stays in the old plan |
| `mvp-workflow-assurance` | CLOSE A4, A5; keep A3 optional, **accepted** 2026-10-26 ("Accept: CLOSE A4 and A5; keep A3 optional") | A4-A5 define an older four-area MVP including Simulation; `mvp-acceptance-harness` replaces them | owner re-scopes, A3 is measured simplification |
| `connected-research-assurance`, `contextual-research-settings-ux`, `desktop-ux-overhaul-handoff` | **kept open as it is** (Nigel, 26 Oct: "Keep it open as it is"; against the proposed CLOSE (verify)) | housekeeping chunks ("release checks, deploy, reconcile documentation") of finished work | none; each stays in progress with its own chunks |
| `methodology-tab` | **kept open as it is** (Nigel, 26 Oct: "Keep it open as it is"; against the proposed POST) | S4d waits on the audit's author (R-1), W1c on panel source weighting, X1 is Simulation | none; outside the development plan, not POST |
| `sociomapping-engine` | **kept open as it is** (Nigel, 26 Oct: "Keep it open as it is"; against the proposed POST) | the SOMECS engine depends on the method owner's exports and decisions; the MVP uses `aia-sociomap-5` (MVPQ-13, D-13) | none; outside the development plan, not POST |
| `simulation-studio` | POST, **accepted** 2026-10-26 ("Accept: POST") | Simulation is out of the MVP (`mvp-acceptance.md`) | S0 recorded as deferred |
| `report-editor-hosting` | SUPPORT (S1, operations) | the ONLYOFFICE server and its gate for `artifact-report#RPT8`; activation (chunk 4) waits on OI-200 | registered 2026-10-25 (register drift) |
| `security-audit-2026-10` | SUPPORT (S3) | the October security audit's fixes; its open findings are OI-203 to OI-215 | registered 2026-10-25 (register drift) |
| `sonnet-5-5-switch` | SUPPORT (operations) | AUD-7 (a): develop's route model from Claude Sonnet 4.5 to Claude Sonnet 5.5; chunk 1 (the code, #907) built, chunks 2-5 the infra session's | registered 2026-10-27 (register drift) |
| `prompt-caching` | SUPPORT (planned) | prompt caching on the Bedrock route behind `AIA_AI_PROMPT_CACHE` (off), measured first (#912) | registered 2026-10-27 (register drift); no chunk is scheduled |
| `design-system-v2` | SUPPORT (S1, beside `prototype-build` lane A), **Nigel, 2026-10-27** ("register design-system-v2 as SUPPORT") | the code half of the design system: tokens, then shared components, then the screens' parts (DS0-DS26; DS12 and DS23-DS26 landed in #1022). The core screen plans build on its parts, but it gates nothing alone: no MVP gate is about the look, and its cleanup chunks (DS18, DS22) should not hold a release | registered 2026-10-27 (register drift, added by #1022). Overlaps settled by each plan's owner before building: DS23 (Petrol into `tokens.json`) already did most of `client-pages-redesign#CPR21`, which is re-scoped to what DS23 left; DS8 (one Chip), DS13 (Segmented, Tabs) and DS14 (Switch) are checked against `input-interactions`' shared primitives, which own the inputs |
| `brief-analysis-schema-repair` | SUPPORT | a brief analysis refused for one schema shape; chunk 3 is deferred until an observed failure shows it | registered 2026-11-02 (register drift) |
| `ops-status-report` | SUPPORT (operations) | the deployment's state without a shell; chunk 3 needs the operator's GlitchTip token (Nigel) | registered 2026-11-02 (register drift) |
| sociomapping-engine, under the pivot | see its row above | under the pivot, its chunks 2c, 4b and 11 are predecessors of `cost-model-study` CS3-CS5 and `situation-reports` EX2 (execution contracts E40, E41); the plan stays here, its other chunks as they were | 2026-11-02, ADR 0046 |

### 3.3 After the MVP, or parked, by decision

| Plan | Why |
|---|---|
| `class-b-search-route` | deferred whole on 2026-10-19: the open posture replaces classification for Deep Research in the MVP (`deep-research-web-search#53`); the content rule stays in it as the redesign's starting point. It is **not** core. |
| `fronta-prace` | Nigel, 2026-10-26 ~00:38 UTC: "lets table this idea as a plan in the future"; the organization's work queue on Stav systému, which needs an organization-level work-queue read (an architecture decision first) |
| `audience-catalogue-cpu` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `sociomap-formula-corrections` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `segment-maps-and-drilldown` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `assumptions-and-open-answer-coding` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-questionnaire` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-sample` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-fieldwork` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-results` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-sociomap` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-audience` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-dimensions` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-analysis` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `artifact-chain-to-draft-report` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `sociomap-5-web` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `run-qc-and-checkpoint` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `signed-off-sociomap-method` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `panel-grounded-respondents` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |
| `scenario-respondent-bridge` | **PARKED**, the survey lane's freeze (Nigel, 2026-11-02: "Freeze it now"; ADR 0046 decision 2). Built work stays and runs on develop; open chunks keep their `[ ]`, count toward no wave and move only on the owner's word |

Counts are derived, not typed: `python tools/master_check.py` prints how many plans each table holds and
checks them against the plan files' front matter.

A plan not in §3 is a defect of this plan: `tools/master_check.py` (`MP8`) fails on it.

### 3.4 Acceptance criteria and what builds them

Every criterion of `docs/migration/mvp-acceptance.md` (MVP-ACCEPT-2) maps to named chunks; the proof each
needs beyond a checked box is in `.planning/evidence/mvp-master-review/codex-coordination.md` §4. The
register check fails on a criterion with no resolvable chunk.

**Since the pivot (ADR 0046)** AC-05, AC-06 and AC-07 test only the frozen survey lane, and parts of AC-02, AC-03, AC-08, AC-09 and AC-13 do; their chunks are parked and the rows stay until `mvp-master-plan#MP17` redefines the criteria. AC-16 is proposed.

| AC | Built by |
|---|---|
| AC-01 | `mvp-acceptance-harness#5`, `mvp-acceptance-harness#14`, `lead-orchestration#LO11` |
| AC-02 | `research-lead-workbench#11`, `research-lead-workbench#14`, `research-lead-workbench#15`, `research-lead-workbench#16`, `working-copy-edit-ops#WCE2`, `working-copy-edit-ops#WCE6`, `lead-orchestration#LO3`, `lead-orchestration#LO4`, `lead-orchestration#LO5`, `lead-orchestration#LO13`, `mvp-acceptance-harness#10`, `lead-orchestration#LO15`, `research-lead-workbench#26a`, `research-lead-workbench#26b`, `research-lead-workbench#26c`, `research-lead-workbench#26d`, `research-lead-workbench#26e`, `research-lead-workbench#26f`, `research-lead-workbench#27a`, `research-lead-workbench#27b`, `research-lead-workbench#27c`, `research-lead-workbench#27d`, `lead-orchestration#LO5a`, `lead-orchestration#LO17`, `lead-orchestration#LO5a.1`, `lead-orchestration#LO5a.2`, `lead-orchestration#LO5a.3`, `lead-orchestration#LO5a.4`, `research-lead-workbench#26f.1` |
| AC-03 | `research-lead-workbench#11`, `system-prompts-settings#7`, `system-prompts-settings#13`, `lead-orchestration#LO9a`, `lead-orchestration#LO9b`, `assumptions-and-open-answer-coding#AOC0`, `assumptions-and-open-answer-coding#AOC1`, `assumptions-and-open-answer-coding#AOC2`, `assumptions-and-open-answer-coding#AOC3`, `assumptions-and-open-answer-coding#AOC7` |
| AC-04 | `lead-orchestration#LO0`, `lead-orchestration#LO1`, `client-budget#CB5`, `lead-orchestration#LO15` |
| AC-05 | `audience-catalogue-cpu#4`, `complete-study-report#B6`, `run-qc-and-checkpoint#RQC6`, `run-qc-and-checkpoint#RQC8`, `run-qc-and-checkpoint#RQC10`, `sociomap-formula-corrections#I1` |
| AC-06 | `run-qc-and-checkpoint#RQC0` |
| AC-07 | `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c` |
| AC-08 | `evidence-integrity#1`, `evidence-integrity#2`, `evidence-integrity#3`, `evidence-integrity#6`, `run-qc-and-checkpoint#RQC2`, `evidence-integrity#9a`, `evidence-integrity#9b`, `assumptions-and-open-answer-coding#AOC4`, `assumptions-and-open-answer-coding#AOC5`, `assumptions-and-open-answer-coding#AOC6`, `assumptions-and-open-answer-coding#AOC8`, `assumptions-and-open-answer-coding#AOC9`, `evidence-integrity#5`, `segment-maps-and-drilldown#10` |
| AC-09 | `sociomap-formula-corrections#I0`, `sociomap-formula-corrections#3`, `segment-maps-and-drilldown#0a`, `segment-maps-and-drilldown#1`, `segment-maps-and-drilldown#2`, `segment-maps-and-drilldown#4`, `segment-maps-and-drilldown#5`, `segment-maps-and-drilldown#6`, `segment-maps-and-drilldown#8`, `segment-maps-and-drilldown#9`, `research-lead-workbench#20`, `working-copy-edit-ops#WCE8`, `mvp-acceptance-harness#10`, `signed-off-sociomap-method#8`, `signed-off-sociomap-method#9` |
| AC-10 | `client-knowledge-lifecycle#K2`, `client-knowledge-lifecycle#K5`, `client-data-in-analysis#2`, `client-data-in-analysis#3`, `client-data-in-analysis#9` |
| AC-11 | `deep-research-web-search#51`, `deep-research-web-search#52`, `deep-research-web-search#53`, `deep-research-web-search#54`, `deep-research-web-search#27`, `mvp-acceptance-harness#11`, `deep-research-web-search#36`, `deep-research-web-search#37`, `deep-research-web-search#51a` |
| AC-12 | `mvp-acceptance-harness#5`, `client-knowledge-lifecycle#K7a` |
| AC-13 | `report-delivery#RD0`, `report-delivery#RD1`, `report-delivery#RD3`, `report-delivery#RD4`, `research-integrity-report#6`, `report-delivery#RD9`, `report-delivery#RD10`, `report-delivery#RD11`, `signed-off-sociomap-method#8`, `signed-off-sociomap-method#9` |
| AC-14 | `mvp-master-plan#MP6`, `mvp-acceptance-harness#5`, `lead-orchestration#LO12c`, `mvp-acceptance-harness#14` |
| AC-15 | `develop-spend-attribution#1`, `develop-spend-attribution#3`, `develop-spend-attribution#5a`, `develop-spend-attribution#5b`, `deep-research#4`, `production-environment#PE7`, `mvp-acceptance-harness#16`, `run-qc-and-checkpoint#RQC12` |
| AC-16 | `cost-model-study#CM6` (proposed, ADR 0046: the cost-model journey from an upload under an accepted data contract to an approved report; written into MVP-ACCEPT-2 by `mvp-master-plan#MP17`) |

## 4. The activation matrix: what must be switched on, and who throws it

A feature that is built and not switched on does not exist for the owner. **The route row reaches further than the first diagnosis said:** with the route at Class C only, every Lead turn, design job, panel fieldwork request and modelled-run analysis parks (a design is Class B by rule, approved knowledge and panel personas Class A: `material_rules.py:79-91`, `ai_fieldwork.py:418-432`, `harness.py:192-203`), and the planned results layer, report writer and map interpreter would too. Production needs the same approval and retention evidence, and `AIA_AI_ROUTE_ID` must equal `bedrock-eu-primary` for panel lineage (`licence_determinations.py:44`). Each row is a switch, the
gate that needs it, who sets it, and the evidence that it is on. **`MP6` declares this profile in the repository and makes the smoke report each row `READY` or `NOT_READY` with the reason, never a paid call**, so a green deploy can no longer hide a dead product.

| Switch or parameter | Needed by | Set by | Evidence |
|---|---|---|---|
| `aia_ai_runtime_enabled`, route id, model and prices | every AI step (AC-03) | operator, SSM | Settings → AI |
| **`aia_ai_route_approved_for` = A, B, C** with `..._retention_days`, `..._eu_processing_approved`, `..._excluded_from_training` | **every design job** (the design is Class B by rule, approved knowledge Class A: `research_agents.py:675-686 @ 769917f`) | operator after the retention evidence | Settings → AI shows three classes; smoke `READY` |
| `aia_ai_research_agents_enabled` and its token and reservation limits | the workers (AC-03) | operator | Settings → AI |
| `aia_ai_research_lead_enabled` and the Lead's model keys | the Lead (AC-02) | operator | a Lead turn answers |
| `aia_ai_population_personas_enabled` | population-built respondents (AC-05); panel requests are Class A (`ai_respondent.py:322-325`), so the route row above must be widened first, or **every default run parks** and the API cannot see why (G4) | operator, after `audience-catalogue-cpu` 4 | the Run stage offers the panel **and** the smoke's route row is READY |
| `aia_ai_analysis_enabled` | the eight analysis modules (AC-08) | operator | a module is not `analysis_unconfigured` |
| `aia_ai_client_source_proposals_enabled` | AI proposals from a client document (AC-10) | operator | `client_source_proposals_unconfigured` gone |
| `aia_deep_research_enabled`, `..._web_search=brave`, key, price, `..._connectors`, Common Crawl keys | Deep Research reach (AC-11) | operator, owner signs the Brave plan | Settings → Deep Research lists each route active |
| **`aia_deep_research_agent_directed=true`** | the ladder, hence every connector, Wayback and Common Crawl (`agent_directed.py:466-528`); default false (`docker-compose.yml:102`) | operator | a run's record names a connector |
| `aia_deep_research_lead=true` (needs agent-directed mode) | the run's sources kept as a dataset, AC-11 (`deep-research-web-search#36`, `#37` are marked by the lead: `deep_research_runtime.py:459-461`); default false | operator | the run's plan records `versions.lead` |
| ADR 0022 approvals on Nastavení → Deep Research | any priced route | an organization approver | `live_settings_unapproved` gone |
| `aia_web_research_workbench` | the workbench (AC-02) | operator | `/config` |
| `AIA_LEAD_PLANS_ENABLED` (new, off) | the plan card and wallet (AC-04) | S1 on develop when built | the I-1 exit passes |
| `aia_report_pdf_enabled` | the PDF beside the internal DOCX (AC-13); the client report is DOCX only today (`report_variants.py:78`, G35) | operator, on for develop | an internal report has a PDF artifact |
| `AIA_RUN_QC_ENABLED` (new, off) | the run QC node (AC-08) | S2 when built | a run's QC artifact exists |
| `clients.data_posture` per client | web search for a real client (AC-11) | an organization OWNER or ADMIN | the client's profile |
| Cognito, Google callbacks, population assets, the error tracker | sign-in, respondents, diagnostics | operator | `smoke.sh`, `/health` |

## 5. The interfaces between plans

An interface is something one plan produces and another consumes: a table, a route, an event, a file,
an enum value, a prompt. Each has one producer, one consumer, one owner, a test, and a wave. **The
contract is written before either side builds** (`mvp-development-plan.md` §5 lists six). The
traces (§7) add the twenty-six below.

Each row is one interface with no owner in the plans before the traces. **Owner** is the session that
writes the contract first; the other side reviews. Rows are grouped by what they carry. T1-T5 name the
trace that found each (`.planning/evidence/mvp-master-traces/`).

| # | Interface | Crosses | Owner | Needed by | Contract chunk |
|---|---|---|---|---|---|
| I1 | **`ResultsContext`**: type, classes, lineage, bound, an external-evidence slot (labelled L, never respondent evidence) | S1 type; S2 and S3 providers; Deep Research bundle (T3 C1, T5 C5) | S1, **in W1**, as an ADR addendum with a `MaterialRule` and a lineage test | before any results layer | `lead-orchestration#LO8` |
| I2 | **Stage and item vocabulary**: `pipeline.RESEARCH_STAGES`, `StepKey`, the workbench stages, the Lead's `Stage`, `IMPACT_ROOTS`, `design_items` kinds. No Sociomap stage in the pipeline | S1, S2, S3 (T1 C2, T3 C8) | S1, one table beside `domain/edit_ops.py` | W1 | `working-copy-edit-ops#WCE0` |
| I3 | **Three ways to start a run** (Run button, plan card, typed `start_run`) over one `ResearchRuns.start`: which pins and confirmations each passes. The confirmation is a function argument, so a plan authority without `APPROVE_GATE` does not protect it | S1, S2, S3 (T2 C2, T4 A4) | S1 in the orchestration ADR, with a typed start API that has no `confirm_cost_usd` and an import rule | W1 | `lead-orchestration#LO2` |
| I4 | **The money vocabulary**: wallet cap, `budget_usd`, `spend_confirm_usd`, client ceiling, `clients.budget_usd`, OI-64. The spend limit is a confirmation threshold and `None` means never; the cap is `budget_usd` | S1 wallet, S3 ledger (T2 B1, T4 B1 and B15) | S1 in the orchestration ADR, defined against `budget_usd` | W1 | `lead-orchestration#LO0`, `lead-orchestration#LO15` |
| I5 | **What a "dimension" is**: a persona topic, a materialized column, or a segment descriptor | S2 (segments, personas), S3 (K5 materialization) (T2 C1, T3 A2) | S2, in `sociomap-formula-corrections` I0 | W2 | `segment-maps-and-drilldown#0a` |
| I6 | **Straight-liner**: the engine's, the unit QC's and the worker's definition; one flag artifact; what "replace" means | S1 worker, S2 engine and QC (T2 C5, T3 C3) | S2, one definition in `domain/` | W1 | `run-qc-and-checkpoint#RQC1` |
| I7 | **Fieldwork events to the Fieldwork artifact**: heartbeat, quota-cell fill, respondent grid, park reason | S2 produces, S1 consumes (T2 C9) | S2 writes the payload first | W1 | `run-qc-and-checkpoint#RQC7` |
| I8 | **The working copy's writers**: `apply_edit_ops` against the PUT, import, reuse, migration, Design Research accept, the web's whole-content autosave. A lock held in one writer is bypassed by the others | S1, S3 (T1 C7, T4 C9) | S1, with a test that no writer changes a locked item | W1 | `working-copy-edit-ops#WCE2` |
| I9 | **Per-change identity** across three accept routes (agent job, Design Research `item_ids`, Lead `indices`) | S1, S2 (T1 C1) | S1 | W1 | `working-copy-edit-ops#WCE6` |
| I10 | **Brief materials, client sources and the data contract**: `briefing.attachments`, `brief_signature` in Python and TypeScript, `design_material` | S1, S3 (T1 C3) | S3 writes the contract, S1 adopts it | W1 | `client-data-in-analysis#8a` |
| I11 | **Sociomap declarations, lock and unlock**: the editor, the lock rule and the ledger row | S1, S2, S3 (T1 C5, T3 C9) | S1 builds the editor against S2's fields | W0 lock contract; W2 editor | `working-copy-edit-ops#WCE0`, `working-copy-edit-ops#WCE8` |
| I12 | **Approve and Export panel** inside the Report artifact | S3 panel, S1 slot (T3 C2) | S1 hosts a slot, same wave | W2 | `report-delivery#RD3` |
| I13 | **Map snapshot**: the renderer, the approvable object, the ledger shape | S2 figure, S3 approval (T3 C5) | S3 owns the object, S2 the deterministic function with camera parameters | W2 | `report-delivery#RD4` |
| I14 | **Accepted report wording, map readings, flags**: an artifact type and the composer input that carries them into a report's fingerprint | S1 workers, S3 composer (T3 C7) | S3 defines the type, S1 writes the worker against it | W3 | `report-delivery#RD6` |
| I15 | **Settings**: the router (S1), the Reach panel (S2, which needs a worker-published composition record the API can read), and a read-only list of each client's posture and wallet ceiling, which are set on the client's Profil → Pravidla (posture by `deep-research-web-search#53`, the ceiling by `client-knowledge-lifecycle#K11`; D-17) | S1, S2, S3 (T4 C3, T5 C2) | S1 owns the router; S2 writes the record | W1 | `lead-orchestration#LO12b`, `deep-research-web-search#52`, `deep-research-web-search#53`, `client-knowledge-lifecycle#K11` |
| I16 | **Class and residency rules**: `material_rules.py`, `residency.py`, and the classification code in `web_retrieval.py`, `application/deep_research.py`, `aia_executors/deep_research/*` | S1, S2, S3 (T4 C2, T5 C1) | S2 for Deep Research, S1 for `material_rules`; others open small PRs | W0 | `mvp-master-plan#MP4` |
| I17 | **Ledger writers and closed sets**: `workflow_repository.py`, `workflow_templates.py`, `executors/registry.py` | S1, S2, S3 (T4 C1, C4) | S3 (the lane owner) reviews; each session registers its own kind | W1 | `mvp-master-plan#MP4` |
| I18 | **Population in production**: provisioning, the licence route id, the tier A double for AC-05 | S2, S3 (T2 C10, T4 C7) | S3 | W1 (tier A double); W3 (production provisioning) | `production-environment#PE6`, `run-qc-and-checkpoint#RQC10` |
| I19 | **Evidence into Client Knowledge**: three plans (`verified_sources`, K2e, deep-research chunk 37), three semantics (item or proposal) | S2, S3 (T5 C3, C6) | S3 decides once; S2 supplies the bundle reader | W2 | `client-knowledge-lifecycle#K8` |
| I20 | **Tool spend, the ledger and AC-15**: Brave and Athena spend is in `budget_reservations`, not the usage ledger | S2 ledger, S3 reconciliation (T5 C9) | S3 | W3 | `deep-research#4` |
| I21 | **A single-origin analysis input** against client-reported numbers | S2, S3 (T3 C4) | S2 designs a two-origin input and its fingerprint before S3's client-data chunk 5 | W3 | `evidence-integrity#8a`, `evidence-integrity#8b` |
| I22 | **The cost function for a Deep Research start** lives in `routers/deep_research.py:292-340` on the API's env copy; a plan step in the worker needs the same ceiling; the quote (`POST …/deep-research/quote`) is the same function (DRL-0) | S1, S2 (T5 C4) | S2 moves it to the application layer | W1 | `deep-research-web-search#55` |
| I23 | **Client-level paid AI** (source proposals, `clients.budget_usd`) against "every AI action goes through the Lead" | S3, S1 (T4 C10) | S3, with an explicit exception recorded in AC-02 | W1 | `lead-orchestration#LO13` |
| I24 | **`apps/web/src/lib/api.ts` and `i18n/cs.ts`**: one large file each, edited by every session, carrying every refusal message | S1, S2, S3 (T4 C8) | S1 for refusal wording; others by area | W0 | `lead-orchestration#LO12a` |
| I25 | **Prompt slots**: wiring the analysis and Deep Research prompts needs those executors to take a pin | S1 slots, S2 executors (T4 C5) | S2 for the executor half | W3 | `system-prompts-settings#7`, `system-prompts-settings#13` |
| I26 | **Delete path, ledger, audit and backups**: the ledger FK, audit rows and a restore after a deletion need one rule | all S3 (T5 C7) | S3 | before W5 | `study-data-lifecycle#SDL0`, `study-data-lifecycle#SDL1`, `study-data-lifecycle#SDL5` |


## 6. The gap register

### 6.1 Gaps and their implementation owners

These rows preserve the original findings; assigning chunks resolves planning ownership, not the implementation gap. Grouped by what they block. **Chunks** are the named chunks (written plan, then #, then the chunk ID) that close the row; a row is closed when they are built and tested, never because it has a destination plan.

**Activation and operations**

| # | Gap | Chunks |
|---|---|---|
| G1 | **No one can tell a user how to fix a route-class refusal.** Each surface says what is refused (the job error, the Lead pane, source proposals, Progress parks); none says who fixes it; the API cannot evaluate class; `/config` omits retention. The fix is an operator's (SSM), Settings is read-only (T4 A2, B9) | `lead-orchestration#LO12a`, `lead-orchestration#LO12b`, `research-lead-workbench#11`, `mvp-master-plan#MP6` |
| G2 | **Production route classes and retention evidence** are in no plan; ADR 0010's amendment is develop-only (T4 A3) | `production-environment#PE5` |
| G3 | **Readiness cannot see worker egress**: the panel default parks every run when the route lacks Class A, and the API reads no egress key (T2 A1) | `run-qc-and-checkpoint#RQC8`, `mvp-master-plan#MP6` |
| G4 | **The activation profile is not declared** (chunk 6 of this plan) | `mvp-master-plan#MP6` |
| G5 | **Each connector is UNVERIFIED**, none run live; Common Crawl's AWS side has no Terraform; the focused crawler, triage readers and procurement source are not usable though chunks 16 and 20 were ticked (T5 A5, A6, A16, B1, B15) | `deep-research-web-search#54`, `deep-research-web-search#16`, `deep-research-web-search#20`, `deep-research-web-search#36` |
| G6 | **No Terraform validation in CI**; two documents assume it; no freeze of auto-deploys during a tier B run; production needs its own ADR 0022 approvals (T5 A10, A11, A17, B9) | `production-environment#PE3`, `production-environment#PE5`, `production-environment#PE8` |
| G7 | **Production environment has no plan file**: `infra/production`, the workflow, RDS, Cognito, the egress proxy (which contradicts fetch from any public host), tag-conditioned IAM (T5 A8, A9, B14) | `production-environment#PE0`, `production-environment#PE1a`, `production-environment#PE1b`, `production-environment#PE1c`, `production-environment#PE1d`, `production-environment#PE1e`, `production-environment#PE1f`, `production-environment#PE2`, `production-environment#PE4` |
| G8 | **The delete path is blocked four ways**: `ai_usage_events.study_id` and `population_dataset_versions.owner_client_id` have no `ondelete` (`tables.py:1833, 1938-1939`); IAM grants no delete on population children (`main.tf:364-368`); `delete_prefix` exists only on the filesystem store (`storage.py:366`); versioned buckets keep deleted objects 30 days with no `DeleteObjectVersion` grant (T5 A7, B12) | `study-data-lifecycle#SDL1`, `study-data-lifecycle#SDL2`, `study-data-lifecycle#SDL3`, `study-data-lifecycle#SDL5` |
| G9 | **The tagged-profile plan conflicts with the code**: its ARNs would be refused at worker start (`ai_runtime.py:254, 516` need an `eu.` id), "no Environment tag" is wrong (`versions.tf:34-40`), tool spend is not in the usage ledger so AC-15 reconciles model spend only (T5 A12, B8) | `develop-spend-attribution#5a`, `develop-spend-attribution#5b`, `deep-research#4`, `production-environment#PE7` |
| G10 | **The harness is not scheduled**: chunks 4 (doubles for the Lead and workers) and 8 (parity never blocks) are in no wave, the `acceptance` marker is unregistered under `--strict-markers` (`pyproject.toml:276-282`), tier B depends on the deferred `class-b-search-route`; tier A has no population double so cannot prove AC-05 (T5 A13, B6; T2 A11) | `mvp-acceptance-harness#4`, `mvp-acceptance-harness#8`, `mvp-acceptance-harness#9`, `run-qc-and-checkpoint#RQC10` |

**Money and orchestration**

| # | Gap | Chunks |
|---|---|---|
| G11 | **The wallet is defined against the wrong quantity.** The architecture and F13/F16 call the spend limit "the hard stop"; in code it is a confirmation threshold (null means never ask) and the cap is `budget_usd`, defaulting to 0 for a new study (T2 B1, T4 B1; `routers/scope.py:95`) | `lead-orchestration#LO0`, `lead-orchestration#LO1` |
| G12 | **The wallet, plan card and typed `start_run` are in no plan file.** The workbench plan puts "continue until you need me" after the MVP (D16, chunk 24) and MVP-13 says "one card at a time" (T2 B3, T4 B3) | `lead-orchestration#LO2`, `lead-orchestration#LO3`, `lead-orchestration#LO4`, `lead-orchestration#LO5` |
| G13 | **There is no continuation turn**: turns are person-started only; the Lead sees run id and status, not park reasons or spend (T4 A1, T2 C3) | `lead-orchestration#LO6` |
| G14 | **A plan's own steps defeat its stale rule**: `proposal_accept.py:117-118` refuses on "head moved" before comparing items, and any job start, rebuild, Lead approval or a visit to the Run stage submits a Design Revision, killing every other pending proposal; a second researcher's action kills the first's (T1 #2, T4 B7) | `working-copy-edit-ops#WCE5` |
| G15 | **`approve_request` is not bound to the card's revision**; the Lead's 96 KB context against the agents' 64 KB likely returns a 500 on approval ◇ (T4 A10) | `lead-orchestration#LO10` |
| G39 | **No chunk enforces the spend limit on the server.** `ResearchAgentJobs.start` reads no `spend_confirm_usd` (`application/research.py:1311-1407`, against `ResearchRuns.start` at `:739`); cohesion F5 adopts the check as the first code change, the development plan's W0 names it, but no child chunk did, and workbench D15 said removing the buttons closed F1. `budget_usd` is the cap; the wallet and the confirmation are distinct (review of 2026-10-20, item 1) | `lead-orchestration#LO15` |
| G40 | **D12 and D15 disagreed below 1100 px or with the switch off**; settled by MVPQ-11 (2026-10-20): the Lead stays accessible at every width (a compact drawer or stacked layout), no manual AI start in any layout, and an honest fallback with the workbench or the Lead's kill switch off | `research-lead-workbench#26a`, `research-lead-workbench#26b`, `research-lead-workbench#26c`, `research-lead-workbench#26d`, `research-lead-workbench#26e`, `research-lead-workbench#26f`, `research-lead-workbench#27a`, `research-lead-workbench#27b`, `research-lead-workbench#27c`, `research-lead-workbench#27d`, `lead-orchestration#LO15` |
| G16 | **The three new workers have no binding, accept path, price or `MaterialRule`**: no `REPORT_WRITING` binding, no result kind for interpretation, wording or flags, no rule for results, module text, maps or report text (T4 A5, T3 A9, A10, T2 A5) | `lead-orchestration#LO9a`, `lead-orchestration#LO9b`, `report-delivery#RD6`, `run-qc-and-checkpoint#RQC3` |
| G17 | **Lead files cannot be rolled back** (`revisions()` has no caller); admin read and handover are out (D-32 to D-34); a departed member's Lead is sealed, then deleted (Q14); (T4 A6, A7, A12); turns stay private (Q26), and shared proposals are G42, not this row | `lead-orchestration#LO11` |

**Working copy and design stages**

| # | Gap | Chunks |
|---|---|---|
| G18 | **Edit vocabulary, operations log, presence, change feed and per-change accept have no chunk**; `apply_edit_ops` as sole writer ignores six existing writers including the web's autosave; the person's editing is 33 `store.update` sites in 9 files and about 1,900 lines of TypeScript with 18.6.6 parity tests: moving it server-side is unsized (T1 A1, A8, T4 A9) | `working-copy-edit-ops#WCE2`, `working-copy-edit-ops#WCE3a`, `working-copy-edit-ops#WCE3b`, `working-copy-edit-ops#WCE3c` |
| G19 | **Stable identity for objectives, research questions, hypotheses and options**: keyed by normalised text (`design_items.py:120-172`), so a reword is remove plus add, `FOCUS_ID` cannot encode them, two people adding different questions both touch `content:section:s1`, section reorder is no item (T1 A3, #7) | `working-copy-edit-ops#WCE1` |
| G20 | **The Lead is never told what a person did with its edits, what others changed, or readiness and outlook**; ADR 0026 decision 2 (Accepted) lists them and `freeze_context` has none (T1 A2, B6) | `lead-orchestration#LO7` |
| G21 | **Nobody can set `sociomap_rating` or `context_objects`** (zero web hits), so the hard lock and `sociomap_unlock` have no subject and no chunk (T1 A4, T3 A3) | `working-copy-edit-ops#WCE8` |
| G22 | **No readiness on a working revision**, no impact or "stage current with revision" surface for a study, so AC-07 as worded cannot be tested; hand edits create no Design Revision (T1 A5, A6, B11, B12) | `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c` |
| G23 | **The Lead cannot edit Audience, Dimensions or Sample** (its ops are `set_text`, `list_*`, `question_*`, `set_n`; `propose_audience` returns prose; `suggest_dimensions` returns an empty list); the valid n differs in four places (web 50-5000, Lead 30-40,000, readiness 20-10,000, sampler) (T2 A7, B5) | `working-copy-edit-ops#WCE10`, `run-qc-and-checkpoint#RQC9` |
| G24 | **`touched_items` never reaches the browser; no undo or old-revision route; no dependency rule between coupled change blocks; the Lead vocabulary extension needs a prompt version** (T1 A7, A10-A12) | `working-copy-edit-ops#WCE6`, `working-copy-edit-ops#WCE9` |
| G25 | **Brief to client-source contract**, the attachment-bytes lifecycle and the 64 KB design ceiling with uncapped attachments (T1 A9, C8, C9) | `client-data-in-analysis#8`, `study-data-lifecycle#SDL4` |

**Sample and execution**

| # | Gap | Chunks |
|---|---|---|
| G26 | **Fieldwork repays every respondent on every attempt (OI-64, open) and AC-06 is marked built.** Each attempt starts at the first respondent and stores the dataset at the end (`ai_fieldwork.py:283-326`), `max_attempts=3`, a clean shutdown is a RETRY, and the plain whole-run `retry` of a failed or cancelled run "spends again" (`research.py:835-862`). **An analysis-only retry does not: `retry_analysis` reuses the frozen dataset (`research.py:865-895`).** So the claim covers interrupted fieldwork and the plain retry, and each post-fieldwork step the MVP adds is another way to repay unless the checkpoint exists (T2 #1, A2, A3, B2; narrowed by the independent review, CR-11) | `run-qc-and-checkpoint#RQC0` |
| G27 | **QC is not wired**: no template node, step kind, `AIA_RUN_QC_ENABLED` switch or run-key identity; three definitions of straight-liner; no "replace" path from a completed run; no `MaterialRule` for run-derived data (T2 A4-A6, B7, T3 A15) | `run-qc-and-checkpoint#RQC1`, `run-qc-and-checkpoint#RQC2`, `run-qc-and-checkpoint#RQC3`, `run-qc-and-checkpoint#RQC4`, `run-qc-and-checkpoint#RQC5` |
| G28 | **An own dimension is built but read by nothing**: K5 (the definition step) is open, no web code calls the materialize route, personas read a fixed column list so a run over a child draws the same respondents; and building costs no money, so "refused when the wallet has no room" has nothing to refuse (T2 #3, A8, B4, B11) | `client-knowledge-lifecycle#K5`, `research-lead-workbench#22` |
| G29 | **Quotas and a panel support forecast before a run** do not exist; the Fieldwork artifact's feeds (heartbeat, quota fill, respondent grid, park reason) are unspecified (T2 A9, A10) | `run-qc-and-checkpoint#RQC6`, `run-qc-and-checkpoint#RQC7` |

**Evidence and delivery**

| # | Gap | Chunks |
|---|---|---|
| G30 | **No respondent attributes are stored** (`FieldworkRespondent` holds id, donor, weight, answers: `fieldwork.py:172-181`), so segment maps, filters and the drill-down have nothing to read; "segments by the study's dimensions" has no variable (a dimension is a persona-topic allowlist) (T3 A1, A2; T2 B6) | `segment-maps-and-drilldown#0a` |
| G31 | **Results shows raw aggregates, not admitted claims**, with suppression decided in the browser (`research-execution.ts:373`); no API serves the evidence table or `PrintGrade`; workbench chunk 20 lists "Missing: —" (T3 A4, B15) | `evidence-integrity#6` |
| G32 | **MVP-23 is a new rule, not a tightening.** AIA has no 95 % threshold (that is the unit's); it checks numbers in prose only, a finding with no claim ids passes, and the report needs all eight modules complete, so one uncitable module blocks the whole internal report; two parity cases flip (T3 #1) | `evidence-integrity#1` |
| G33 | **The live external-context producer is not wired**: `AnalysisInputs.external_context` already exists and participates in the prompt/fingerprint (`application/analysis.py:101,138,176`); `application/analysis_results.py:570-579 @ 0d525bc8` constructs it without external context. Trace the sealed-bundle provider into preparation and the Lead, preserving the existing context-not-evidence boundary (corrected T3 A5, T5 A15) | `evidence-integrity#7`, `lead-orchestration#LO8` |
| G34 | **AC-13 asks for what does not exist**: no client report PDF (`report_variants.py:78`); "evidence audit" and "legal source-use gate" are NOT_STARTED with no plan; "exports only after approval" contradicts the code (drafts download freely, approval follows: `research.py:2395-2449`); no map-snapshot object, route or renderer; two ledger shapes for it; no reader of the approval ledger for "approved by whom" (T3 A6-A8, A13, B3, B4, B9) | `report-delivery#RD0`, `report-delivery#RD1`, `report-delivery#RD2`, `report-delivery#RD3`, `report-delivery#RD4` |
| G35 | **Client-data steps are not placed in the run**: no graph node, no contract-version pin, no impact root; no class or lineage for client-reported numbers going to a model; no accept target for the three new workers (T3 A9, A11, A12) | `client-data-in-analysis#9`, `report-delivery#RD6` |
| G36 | **Evidence into knowledge has three semantics** and a document item holds only `source_id`, so Deep Research never sees the file text (`knowledge_access.py:75-90`); the data-contract permission differs between plans (`APPROVE_GATE` against `PROPOSE_CLIENT_KNOWLEDGE`); ADR 0027 decision 3 uses a blocklist, the plans an allowlist (T5 #8, B10; T3 B8) | `client-knowledge-lifecycle#K8`, `client-data-in-analysis#2` |
| G41 | **Two settled features have no ADR yet.** ADR 0026 decision 4 (Accepted) gives semantic report edits and respondent replacement no command until each has its own ADR and a deterministic admission rule; the report-wording worker and replacement chunks did not name that prerequisite (review item 4) | `report-delivery#RD6`, `run-qc-and-checkpoint#RQC5` |
| G42 | **A proposal one researcher's Lead prepared cannot be accepted by another member.** Q16 (decided 2026-10-19): any member with the accept permission may accept another's proposal; the chat stays private (Q26). Today `decide_edits` takes the caller's own completed turn (`application/research_lead.py:515-518`; `study_lead_repository.py:60-76` reads only the caller's turns), so an edit block is reachable only through its author's private turn. A proposal must be a shared artifact-level item identified by its change identity, with no chat text (review of 2026-10-20) | `working-copy-edit-ops#WCE6`, `working-copy-edit-ops#WCE4`, `working-copy-edit-ops#WCE12` |
| G43 | **Three lane migrations had no owning chunk.** M3 (the ledger's subject types, W0, first) was in a development-plan row only; M8 (`client_data_contracts`, `client_dataset_copies`) and M9 (`inference_profile_arn`) named no chunk that creates them, while consumers write those subjects and tables (review of 2026-10-20) | `lead-orchestration#LO16`, `client-data-in-analysis#2`, `client-data-in-analysis#3`, `develop-spend-attribution#5a` |
| G44 | **Tracked assumptions have no producer, store or consumer.** MVPQ-02 (2026-10-20) requires them at first release; an item kind with a stable id and a status, evidence from Deep Research as cited context, human-approved status changes, and the Design artifact, Lead context, analysis payload and report as consumers, UNTESTED tracking available at once, evidence-backed statuses behind the evidence policy and the ADR of AOC2 | `assumptions-and-open-answer-coding#AOC0`, `assumptions-and-open-answer-coding#AOC1`, `assumptions-and-open-answer-coding#AOC2`, `assumptions-and-open-answer-coding#AOC3`, `report-delivery#RD9` |
| G45 | **Open-answer coding has a raw-answer producer and nothing after it.** MVPQ-02 requires it; per-answer codes under a versioned method, a coding node with its impact root, deterministic counts as admitted claims, a model coder only if the method permits one, and Results, Analysis and report consumers, behind a method not yet approved (`MVPQ-02b`) | `assumptions-and-open-answer-coding#AOC4`, `assumptions-and-open-answer-coding#AOC5`, `assumptions-and-open-answer-coding#AOC6`, `assumptions-and-open-answer-coding#AOC7`, `assumptions-and-open-answer-coding#AOC8`, `report-delivery#RD10` |
| G46 | **A module with no supported finding had no stored form and no refusal.** MVPQ-04 (2026-10-20): the report is blocked until it is resolved; a structured diagnostic, not a finding, and a composer and exports that refuse while any module is blocked or empty | `evidence-integrity#9a`, `evidence-integrity#9b` |

**Deep Research and the open posture**

| # | Gap | Chunks |
|---|---|---|
| G37 | **The open posture needs a setter route, permission test, audit row, profile UI and `api-contract` entry** (specified in `deep-research-web-search` 53 after this review) (T5 A2, T4 A8) | `deep-research-web-search#53` |
| G38 | **A second live Deep Research run (Interpretation) is needed for "cited context in the report"** (`contextual_report.py:985`) and is absent from AC-11's wording, gate I-4 and the USD 25 budget table (T5 A14) | `mvp-acceptance-harness#1`, `mvp-acceptance-harness#11` |

**From the independent cross-check (2026-10-20)**

Four track maps built from the code before this plan existed were compared with it at `129a800e`; each difference went to a verifier told to refute it against the code and every plan file. 16 of 101 findings held; merged, they are these rows and five corrections in §6.2. Anchors are `@ 085abe0`.

| # | Gap | Chunks |
|---|---|---|
| G47 | **The three new workers have no job shape.** A `research_agent` job is keyed on a Design Revision with a design snapshot (`application/research.py:1311-1356`) and `ResearchAction` is closed (`domain/research_agents.py:35-43`); the map interpreter, report writer and straight-liner check need a job keyed on a run and a target (X2) | `lead-orchestration#LO9c` |
| G48 | **The Segments module could never pass, so no report could compose.** MVPQ-04 blocks the report on a module with no supported finding, and nothing produces SEGMENT-level admitted evidence (`domain/evidence/claims.py:81` has no producer). The owner, 2026-10-20: build segment evidence (X1) | `segment-maps-and-drilldown#10` |
| G49 | **A questionnaire proposal drops protected inputs and item identity.** `proposal_result` discards declared batteries and renumbers every item (`domain/research_agents.py:748-787`), so an accept on a map study trips the lock or loses the declarations, and per-change accept sees everything replaced (X3) | `working-copy-edit-ops#WCE8b` |
| G50 | **No report document model is stored or served.** The steps store DOCX bytes and discard the `ReportDocument` (`aia_executors/report.py:140-157`), so tracked changes, the sentence check, the Lead's report text and the V2 draft have no source (X4) | `report-delivery#RD5a` |
| G51 | **A client number has no support or metric kind.** `assess_support` suppresses a number with no n, and the metric vocabulary has no count, amount or rate, so the AC-10 dataset would be suppressed whatever the policy (X5) | `client-data-in-analysis#0` |
| G52 | **The client dataset's rows and quality report have no producer.** The stored reading is cut at 250,000 characters and the accessor is client-scoped only, so an analysis copy could total a truncated dataset; nothing computes the quality report the person accepts (X6, X7) | `client-data-in-analysis#3a`, `client-data-in-analysis#3b`, `client-data-in-analysis#2a` |
| G53 | **Routing cannot run.** Readiness fails any conditional question and fieldwork asks everyone everything; the V2 design shows routing and a filtered base. The owner, 2026-10-20: build routing end to end (X8) | `working-copy-edit-ops#WCE13`, `run-qc-and-checkpoint#RQC11`, `evidence-integrity#10` |
| G54 | **No respondent-map or segment-map figure or chapter.** The report reads contract-3 object maps only, and the run graph has no segment-map node for the report (X9) | `segment-maps-and-drilldown#9` |
| G55 | **Settings' draft test is a paid AI start outside the Lead.** It contradicts AC-02 and MVPQ-11. The owner, 2026-10-20: remove the test button (X10) | `system-prompts-settings#14` |
| G56 | **Structural auto-apply has no actor, setting place or post-fieldwork rule.** A continuation turn finishing with no browser open applies nothing today (X11) | `working-copy-edit-ops#WCE11` |
| G57 | **A retry's analysis prompt pin is undecided.** `_restart` has no prompt parameter, so a person who fixes a prompt cannot tell whether `retry_analysis` uses it (X12) | `system-prompts-settings#7` |

**From the scope freeze's cross-check of tracks 5-7 (2026-10-20, #515)**

| # | Gap | Chunks |
|---|---|---|
| G58 | **The shipped method, `aia-sociomap-5`, can be neither pinned nor approved.** A new run pins `-1` + `-3` (`research_sociomap.py:323-330 @ 854c209`); a stored version is always `<base>+e<n>` (`pins.py:84-95`, `versions.py:71-75`); the register approves `-3` only (`sociomap_register.py:51-69`). D-13 makes `-5` the only method | `signed-off-sociomap-method#8` |
| G59 | **AC-09's respondent and segment maps are scheduled on the contract-3 route**; under D-13 a descriptor-defined segment's map is computed with `-5`, and `-5`'s taste segments are only a clustering candidate (MQ-02) (`models_v3.py:424-557`); E14, E29, E30, E31 are `-3`-shaped | `segment-maps-and-drilldown#1`, `segment-maps-and-drilldown#2`, `sociomap-formula-corrections#3` |
| G60 | **The report's map figure misdraws a `-5` map**: nodes at `heights.values` over a relative terrain, a fixed caption, `objects_not_placed` dropped (`object_map_figure.py:39, 64-104`; the figure is a hypothesis, not rendered) | `signed-off-sociomap-method#9`, `segment-maps-and-drilldown#9` |
| G61 | **AC-08's authority and RELIGION clauses are missing from its row**, and chunk 5's test cannot hold over `instrument:` fields (`policy.py:310-311`) | `evidence-integrity#5`, `segment-maps-and-drilldown#10` |
| G62 | **`evidence-integrity#1` sat in W3 (E20), after its W1 consumer 9a (E32)**; moved to E32 by the freeze | `evidence-integrity#1`, `mvp-master-plan#MP8` |
| G63 | **RD0's "no number without an admitted claim" has no number classes**: the client report's fixed text has design and method numbers (`client_report.py:194`, `report_design.py:62-68, 122-124, 141`) | `report-delivery#RD0` |
| G64 | **The "Interní dokument" gate has nothing to read**: the frozen `KnowledgeSource` carries no mark (`contracts.py:206-225`) | `report-delivery#RD0`, `client-knowledge-lifecycle#K8` |
| G65 | **AC-15's per-number provenance walk has no chunk** | `mvp-acceptance-harness#16` |
| G66 | **A client-report approval is answered on the wire as internal** (`research.py:2500-2506`, `review.py:46-50`) | `report-delivery#RD3` |
| G67 | **No response names the routes a run used** (`coverage.py:42-56, 102-125`) | `deep-research-web-search#51a` |
| G68 | **A run refused for its class or approval parks as `ai_runtime_unavailable`**, with a Resume that parks it again (`plan.py:127-137, 166-174`; `workflow.py:601-607`); D-10: it fails | `deep-research-web-search#53`, `lead-orchestration#LO12a` |
| G69 | **From W1 to W4 Deep Research had no Lead start**; D-12 | `lead-orchestration#LO5a`, `research-lead-workbench#26f`, `lead-orchestration#LO5a.1`, `lead-orchestration#LO5a.2`, `lead-orchestration#LO5a.3`, `lead-orchestration#LO5a.4`, `research-lead-workbench#26f.1` |
| G70 | **The required archive route is reached only by chance** (`archive.py:159-188`); D-11 | `deep-research-web-search#54`, `mvp-acceptance-harness#11` |
| G71 | **AC-11's dataset clause needs `AIA_DEEP_RESEARCH_LEAD`** (`deep_research_runtime.py:459-461`), which §4 did not name | `mvp-master-plan#MP6`, `deep-research-web-search#36`, `deep-research-web-search#37` |
| G72 | **AOC2 names no producer**: subjects are QUESTION, OBJECT or CROSS only (`contracts.py:138-144`) | `assumptions-and-open-answer-coding#AOC2` |
| G73 | **AC-01's "another client's user gets 404" contradicts ADR 0019** (`scope.py:244-247`, `test_scope_isolation.py:209`) | `mvp-acceptance-harness#14` |
| G74 | **AC-14 had no subject**: no edition file by design (`module-inventory.md:321`), no configuration recorded on a run; D-09 | `mvp-acceptance-harness#14`, `lead-orchestration#LO12c` |
| G75 | **`parity_status.py` ties the acceptance verdict to parity readiness** (`:375-378`) | `mvp-acceptance-harness#3` |
| G76 | **The study cannot be provisioned over HTTP**: no route creates the organization or its owner (`scope_repository.py:103`) | `mvp-acceptance-harness#3`, `production-environment#PE10` |
| G77 | **No tier-A projection of each criterion is written**; the record is per criterion, not per tier | `mvp-acceptance-harness#6`, `mvp-acceptance-harness#14` |
| G78 | **Weight identity is recorded but not served over HTTP** (`research.py:375-388`) | `run-qc-and-checkpoint#RQC12` |

### 6.2 Statements that are wrong or stale: fix the document, not the code

| Statement | Where | What is true | Fix |
|---|---|---|---|
| "The spend limit is the hard stop for everything" | `mvp-target-architecture.md:134`, F13, F16 | a confirmation threshold; the cap is `budget_usd` | `lead-orchestration`, the architecture's docs PR |
| "Every route family is built" | the first reach plan | procurement, crawler, triage not usable | fixed in #500 |
| "An administrator widens the route on Nastavení → AI" | the first W0 note | Settings is read-only; an operator does it | fixed in #500 |
| "Czech Wikipedia is the only live route" | `deep-research.md:519` (contradicts its own `:3-9`) | not true; see the Reach section | chunk 52, then replace with a pointer |
| "Three maps are approved only after D6" | `ARCHITECTURE.md:395-398`, `native.py:20-34` | the register approves `aia-sociomap-3` since 2026-10-13 | docs PR |
| AIA "passes when 95 % of findings cite" | `evidence-integrity.md` | the unit's rule; AIA has none | `evidence-integrity` 1 |
| Analysis modules receive the Deep Research bundle | `deep-research.md:260`, `research-journey.md:265` | `analysis_results.py:570-578` passes none | G33 |
| AC-06 "loses no work" is built | `mvp-acceptance.md:81`, `mvp-cohesion.md:558` | OI-64 is open | G26 |
| AC-07 "reuses every other stage's artifacts" | `mvp-acceptance.md:82` | AI fieldwork is never reused; `impact_preview` is unused for studies | `working-copy-edit-ops` |
| AC-13 "DOCX and PDF", "exports after approval", "evidence audit and legal gate" | `mvp-acceptance.md:88`, `overview.md:332` | G34 | `report-delivery`, then the criterion |
| "A second person for the client report" | `mvp-acceptance.md:40, 88`, target-architecture §7 | withdrawn by the owner; follows self-approval | docs PR |
| "The working copy is written only by `apply_edit_ops`" | target-architecture §8 against §3.1 | the whole-copy route stays | I8 |
| "After any accept the head equals the working copy" | target-architecture `:179-183` | the Lead's accept saves only and submits no revision (`research_lead.py:592-601`) | G14 |
| "A plan stops at the next step if the design moved" | target-architecture `:144-146` | an accepted `agent_job` moves the head | G14 |
| Structural edits may auto-apply per stage (D18, MVP-14) | `research-lead-workbench.md:155-158` (D18) | cohesion and architecture say text only | settled, §11.1: off by default, text-only is the only automatic accept until a researcher turns a stage on; `working-copy-edit-ops#WCE11` (corrected 2026-10-20 by the cross-check) |
| The three new workers are `research_agent` actions, "each a job like today's" | `mvp-target-architecture.md:254`, `mvp-consolidation.md:190` | a `research_agent` job is keyed on a Design Revision; `ResearchAction` is closed (G47) | `lead-orchestration#LO9c`; both rows corrected 2026-10-20 |
| AC-09 is built by six chunks | §3.4's AC-09 row | the respondent map is `sociomap-formula-corrections#3` (open) and the segment map, register entry, artifact and figures are `segment-maps-and-drilldown` 1, 2, 4, 8, 9 with `research-lead-workbench#20` | row completed 2026-10-20 |
| Any other origin is refused at `instrument.py:112-121` | `client-data-in-analysis.md`, `mvp-cohesion.md` F3 | those lines are constants; the refusal is `_declared` at `instrument.py:184-196 @ 085abe0` | anchors corrected 2026-10-20 |
| `system-prompts-settings` chunk 8 is built, including the settings document's versions | that plan's chunk 8 `[x]` | `research_analysis` still lists no version (`routers/settings.py:486-492 @ 085abe0`) | `system-prompts-settings#7` takes it over |
| MVP-13 "one card at a time" | `overview.md:584`, AC-02 | superseded by the wallet (F13) | docs PR |
| "A client report is produced by whoever first downloads it" | `research.py:2478-2485` | with self-approval off, the reviewer who opens it first cannot approve it ◇ | `report-delivery` |
| Settings "FAST_EXTRACTION unused", analysis and Deep Research prompt slots "not run" | `settings.py:529`, `prompt_slots.py:121-140` | both are registered and run | `system-prompts-settings` |
| "No Environment tag" | `develop-spend-attribution.md:28` | `versions.tf:34-40`, `main.tf:597-607` | G9 |
| "Segments by the study's dimensions" | `segment-maps-and-drilldown` 1 | a dimension does not partition respondents | G30 |
| Chunks 16, 20, 23 ticked | `deep-research-web-search.md` | procurement, triage, the light-model key not built | 16 and 20 reopened in #500 |
| `class-b-search-route.md:61` "mandatory" | the plan | deferred | fixed in #500 |
| "The MVP uses `aia-sociomap-3`" | §3.2 (`sociomapping-engine` row) | the owner chose `-5` (MVPQ-13), the only method (D-13) | corrected by the freeze |
| #504 "open" | `mvp-owner-decisions.md:69-71` | merged as `18d59ea` | the owner packet, with MVPQ-13 |
| "The built ones first (AC-01, 06, 07, 12, 14)" | `mvp-acceptance-harness.md:8` (chunk 5) | only AC-12 has an existing path | `mvp-acceptance-harness#5` |
| `sociomapping.core`: `-3` "INTERNAL_ONLY while D6 is open"; `project.memory` NOT_STARTED | `parity-matrix.json:3485`, `:2573` | approved 2026-10-13; built and tested | `mvp-acceptance-harness#3` (a full-suite PR) |
| E30 "the map figure carries Stress-1" | `mvp-execution-contracts.md` E30 | `-5` computes no Stress-1 | noted in the contracts by the freeze |

### 6.3 New plan files these gaps need

The traces found work no plan owns. Each is now one plan file with open, named chunks (`MP13`),
written by the session named, before its wave starts. A plan is not new work: its first line says which
gap rows it takes.

| New plan | Takes | Session | Before |
|---|---|---|---|
| `working-copy-edit-ops` | G14, G18, G19, G21, G22, G24 and I2, I8, I9, I11 | S1 | W1 |
| `lead-orchestration` | G11, G12, G13, G16, G17, G20 and I1, I3, I4, I22 | S1 | W1 plan code |
| `run-qc-and-checkpoint` | G26, G27, G29 and I6, I7 | S2 | W1 |
| `report-delivery` | G34, G35 (the accept paths), I12, I13, I14 | S3 | W2 |
| `study-data-lifecycle` | G8, G25 (bytes), I26 | S3 | before W5 |
| `production-environment` | G2, G6, G7, I18 | S3 | W1 infra apply |
| `assumptions-and-open-answer-coding` | G44, G45 (added by the owner's MVPQ-02 answer, 2026-10-20) | S1, S2, S3 | W1 |

Segment attributes (G30) are `segment-maps-and-drilldown#0a`, not a plan, because the method owner
decides what a segment is.


## 7. How this was checked

**Five read-only traces** followed each stage and each cross-cutting capability down and back up the stack
(screen, route, service, rule, table, worker, external call, artifact, back to the screen and the Lead),
one line per link: EXISTS with an anchor, PARTIAL, MISSING with the plan chunk that builds it or NONE,
CONTRADICTION. About 530 links were traced: 200 EXISTS, 92 PARTIAL, 166 MISSING, 70 CONTRADICTION. They
are kept as evidence under `.planning/evidence/mvp-master-traces/`, with their method and limits in its
README. They are an audit, not a proof: nothing was run, and what the live develop host holds in SSM is
unknown. Eight findings that contradicted earlier statements were opened against the code before they
were written down here, and all eight held. The first version of this plan and of the reach plan
contained claims the traces disproved; §6.2 lists them and the corrections are in #500.

**The V2 prototype** (`prototypes/research-lead-v2`, the owner's "desired state") was walked in a real
browser, all twenty scenarios and the panels, and compared row by row with AIA in
`.planning/evidence/mvp-prototype-v2/conformance.md`.

## 8. The execution protocol

The cross-plan predecessor table and gate evidence rules are in
[execution contracts](../mvp-execution-contracts.md). This is a schedule/contract view, not another progress store.

**Environments.** `local` (the UI workbench, SQLite, fictional respondents, USD 0) → **CI tier A** (every
PR; `ci.yml` jobs: What changed, Backend, Frontend, API contract, Application starts, Security and
dependency scan, Documentation checks on a docs-only PR, and the parity jobs, informational by the
owner's decision of 2026-10-19) → **develop** (deployed when CI is green on a push to `develop`:
the `Dispatch verified develop deployment` job; `deploy-develop.yml` serialises deploys with
`concurrency: deploy-develop, cancel-in-progress: false`, `:30-32 @ 769917f`) → **tier B** (the live
acceptance on develop, within USD 25, run by a person) → **production** (a second Terraform root and
workflow in the same AWS account, with RDS; manual release).

**Branches and merges.** One prefixed branch per chunk group from a fresh `origin/develop`; a PR into
`develop`; never a direct commit to `develop` or `main`. A feature PR edits only its own plan file;
the shared files (CLAUDE.md, ARCHITECTURE.md, AGENTS.md, `overview.md`, `open-items.md`, the indexes)
change in a docs PR that applies the merged PRs' Doc follow-ups. **Merge order inside a wave:** the
contract, then its producer, then its consumer.

**The migration lane.** One Alembic head. S3 owns the lane. A migration PR names its `down_revision`,
is rebased on `develop` immediately before merge, and migration PRs merge one at a time (`§4` of the
development plan lists M1 to M10).

**Gates.** A wave ends when its gate passes in CI over HTTP, not when its chunks are ticked
(`mvp-development-plan.md` §1). A gate that needs a switch (§4) says so in its exit line.

**Definition of done for a chunk.** Its tests pass, including a test of the refusal path; `make
verify` is green; its anchors are in its plan; any shared-file change is written as Doc follow-up; its
switch, if any, is in §4 with its evidence; the plan's front matter is ticked.

**Status.** Progress lives only in plan front matter and the PR body (`python tools/progress.py`).
This plan's register is re-verified at every gate (`MP10`), and a session that finds a plan not in
§3, or a chunk a wave names that does not exist, fixes §3 in its PR, never in chat.

**Incidents and rollback.** A bad deploy is rolled back by the workflow's own input (an older
schema-compatible SHA with migrations unchecked, `deploy-develop.yml:24`); the runbook is
`deploy/develop/README.md`. Production adds the same with an RDS snapshot first.

**Who throws a switch.** An operator, from the runbook, with the evidence written down (`MP7`). A
session never asks for credentials in chat: a read-only credential goes in the environment's secrets,
and a write step is a person's.

## 9. Gates, and the release to production

**Three states, never one.** *Tier A passed*: every criterion green in CI over HTTP, with browser journeys
where the criterion is an interaction (hand edits, pointing, proposals, keyboard and focus, stale states,
the eleven stages, view-only map operations: `mvp-acceptance-harness#10`). *Tier B passed*: the live
acceptance on develop, run by a person, inside the USD 25 allocation. *Released*: production, after the
checklist below. Each is evidenced separately; an HTTP pass is not browser evidence, and tier B passing
does not release anything.

**Allocation.** The USD 25 of tier B is a table with a ceiling per category, summed before any recorded
run (`mvp-acceptance-harness#1`): fieldwork, analysis and its repairs, the Lead's turns and each worker,
Deep Research search and tool spend (priced search, the archive), the Interpretation run, a retry round.
The Deep Research evaluations (25, 26, 39) and the commercial comparison arm (50) have an allowance stated
apart. Model usage, tool and search spend, open reservations and uncertain calls are separate lines;
AC-15's tolerance (USD 0.01 against the usage ledger) applies to what the ledger holds, and tool spend
reconciles against `budget_reservations` until `deep-research#4` moves it (`develop-spend-attribution#5b`).
Cloud billing lag is recorded, never read as zero.

**Deep Research order.** Early activation (`deep-research-web-search#51`) on a fictional client or a public
topic proves reach, not quality, and gives no acceptance evidence. Evaluations 25, 26 and 39 come before
the final live run 27; their thresholds and owner are an open question (§11.4); waiving one is a labelled
scope override, never an omission. A W0 smoke may omit the archive; **I-R is then BLOCKED, not passed**,
unless the owner changes I-R.

### Before the first production release

Before the first release: the delete path and approved backup/object-version deletion horizons
(14/30 days remain infrastructure defaults until decided), an exercised restore, cost alarms and
tagged profiles. AC-15 reconciles model usage to the usage ledger within USD 0.01; tagged cloud billing
has its own stated window, lag and tolerance and must not be called that exact model-ledger check.
Also required are the cutover rollback
rehearsed on develop, the Cognito and Google callbacks for the production hostname, and the
activation profile of §4 `READY` on the production host. The proposed sizes are accepted (D-20); production's hostname is `app.ai-analytics.ai`
(page Q15), and the Bedrock quota is an operator's (`mvp-target-architecture.md` §9).
Legal's confirmation of OI-61 (panel-derived material to `bedrock-eu-primary`) is obtained before
the first production release (ADR 0024 Q3 (a), "Before production", the owner, 2026-10-26).

## 10. Risks of the whole

| Risk | Consequence | What holds it |
|---|---|---|
| A built feature stays switched off | the owner sees a broken product (§2.2) | §4 and `MP6` |
| S1 is the critical path and carries the Lead, the artifacts and the plan card | the date slips | the fewest side tasks; S2 and S3 carry everything that can wait |
| The method owner has not answered | segment maps, clustering and register entries wait | decisions named in `mvp-cohesion.md`; no dates yet |
| Classification is deferred and a client is marked OPEN | an OPEN client's queries reach Brave unchecked | the audited flag is the only guard, stated |
| Plans drift again | this plan goes stale | the register check (`MP8`), and the rule in §8 |

## 11. Questions for the owner

Only choices that are genuinely open are asked. Decisions already made are listed in 11.1 and are not
re-asked; a different answer to one of them is a **scope override** and is said to be one (11.3), with the
work it moves. Each answer is recorded in `mvp-cohesion.md`'s register (`MP11`). "Row" means a row of
`.planning/evidence/mvp-prototype-v2/conformance.md`.

### 11.1 Settled, not asked again

MVPQ-01 was answered on 2026-10-20: the browser's Czech Research Lead V2 build is the canonical reference for both the workspace and all eleven artifact bodies; V3 is supporting reference only. Preserve newer recorded domain/methodology decisions; verify deltas in MP12.

| Decision | Settled by | Where it is built |
|---|---|---|
| Canonical design is the browser's Czech V2 build, including its artifact bodies; the earlier V2/V3 blend recommendation is superseded | MVPQ-01, owner 2026-10-20 | `research-lead-workbench#15`, `research-lead-workbench#17`, `research-lead-workbench#22`, `mvp-master-plan#MP12` |
| Tracked assumptions and open-answer coding are both required at first release (scope only; the coding method stays open, `MVPQ-02b`) | MVPQ-02, owner 2026-10-20 | `assumptions-and-open-answer-coding#AOC1`, `assumptions-and-open-answer-coding#AOC5` |
| A module with no supported finding blocks the report until resolved; no invented finding | MVPQ-04, owner 2026-10-20 | `evidence-integrity#9a`, `evidence-integrity#9b`, `report-delivery#RD0` |
| The Lead stays accessible on narrow screens (a compact drawer or a stacked layout); no alternate AI start; availability stated honestly on switch-off and rollback, compact Lead access kept while its backend is enabled and a disabled backend kept disabled | MVPQ-11, owner 2026-10-20 | `research-lead-workbench#26a`, `research-lead-workbench#26b`, `research-lead-workbench#26c`, `research-lead-workbench#26d`, `research-lead-workbench#26e`, `research-lead-workbench#26f`, `research-lead-workbench#27a`, `research-lead-workbench#27b`, `research-lead-workbench#27c`, `research-lead-workbench#27d` |
| Defined segments start from the sampler's stored descriptors; the internal drill-down shows stored attributes and answers only, no generated persona prose (the methodology parts stay open) | MVPQ-03, owner 2026-10-20 | `segment-maps-and-drilldown#0a`, `segment-maps-and-drilldown#1` |
| The accepted data contract alone is the client dataset's evidence policy; "z dat klienta" beside each number, source and period disclosed once (benchmark interval and survey grounding stay open) | MVPQ-05, owner 2026-10-20 | `client-data-in-analysis#2`, `client-data-in-analysis#9` |
| Common Crawl stays required for I-R; the owner owns evaluations 25, 26 and 39, with USD 50 apart from the USD 25 study (thresholds stay open) | MVPQ-06, owner 2026-10-20 | `deep-research-web-search#25`, `deep-research-web-search#26`, `deep-research-web-search#39`, `mvp-acceptance-harness#11` |
| Deleted content lasts at most 30 days in backups and versions; a deletion journal is replayed after restore; content-free usage rows stay, admins only; **the kept AI spend and audit rows for 365 days, and a sealed Lead deleted 365 days after sealing (closed 2026-10-26: "lets do 365 days")** | MVPQ-07, owner 2026-10-20; retention closed by Nigel 2026-10-26 | `study-data-lifecycle#SDL0`, `study-data-lifecycle#SDL5` |
| Client-level source extraction stays in Client Knowledge, a recorded exception to AC-02 | MVPQ-08, owner 2026-10-20 | `client-knowledge-lifecycle#K8` |
| A client deliverable's gate: no "Interní dokument" source, no drill-down content, no number without an admitted claim; an unsupported claim blocks approval; no separate legal review | MVPQ-09, owner 2026-10-20 | `report-delivery#RD0`, `report-delivery#RD1`, `report-delivery#RD3`, `report-delivery#RD7` |
| Segment evidence is built: per-segment admitted claims, so the Segments module can state a finding and the report composes | X1, owner 2026-10-20 | `segment-maps-and-drilldown#10` |
| Questionnaire routing is built end to end: conditions set and validated, fieldwork routes, results on the filtered base | X8, owner 2026-10-20 | `working-copy-edit-ops#WCE13`, `run-qc-and-checkpoint#RQC11`, `evidence-integrity#10` |
| Settings' draft-prompt test is removed; no paid AI start outside the Lead, no exception for it in AC-02 | X10, owner 2026-10-20 | `system-prompts-settings#14` |
| The study's spending cap is the **wallet** in code and plans (`study_wallets`, `study_wallet_raises`, `study_wallet_charges`, `clients.wallet_ceiling_usd`, "wallet cap"; a plan card runs inside the study's wallet) and **Peněženka** in the Czech UI; formerly "the envelope". `budget_usd` and `spend_confirm_usd` unchanged; the Sociomap, Deep Research and error-tracking envelopes are other things | the product owner, 2026-10-20 | `lead-orchestration#LO0`, `lead-orchestration#LO1` |
| Each researcher has their own private Lead, built and named by them, never transferred | F12, Q26; D-32 to D-34, owner 2026-10-20 | `lead-orchestration#LO0`, `lead-orchestration#LO11` |
| The Deep Research open posture replaces classification for the MVP; the posture is pinned at enqueue and a retry copies it | #500, owner 2026-10-19 | `deep-research-web-search#53` |
| Respondent replacement is a new linked run, never an edit of a completed one | F18 | `run-qc-and-checkpoint#RQC5` |
| The report wording worker exists | MVP-12 | `report-delivery#RD6` |
| Structural edits may auto-accept per stage | MVP-14, D18 | `working-copy-edit-ops#WCE11`, `research-lead-workbench#11` |
| The report and the map snapshot are approved separately; the client report follows self-approval, no second person | F17 (withdrawn requirement) | `report-delivery#RD3`, `report-delivery#RD4` |
| A person may start a conversation with the Lead directly | Q25 | `lead-orchestration#LO5` |
| Client PDF stays in AC-13; its gate is MVPQ-09's (no internal source, no drill-down content, no unadmitted number; no separate legal review) | the acceptance document; MVPQ-09, owner 2026-10-20 | `report-delivery#RD0`, `report-delivery#RD1` |
| The negative cases X2 (missing evidence) and X6 (methodology refusal) are release tests | prototype review | `mvp-acceptance-harness#13` |
| OI-64 (fieldwork repays every respondent) is an engineering prerequisite, not a product question | G26 | `run-qc-and-checkpoint#RQC0` |
| The delete path is required before release | MVP-30 | `study-data-lifecycle#SDL1`, `study-data-lifecycle#SDL3` |
| The MVP ships `aia-sociomap-5`; it is the only method of new runs, the old methods leave every product path, maps are drawn from `-5` | MVPQ-13 and D-13, owner 2026-10-20 | `signed-off-sociomap-method#8`, `signed-off-sociomap-method#9`, `research-lead-workbench#20` |
| Only the methodologist edits the methodology | D-14, owner 2026-10-20 | `signed-off-sociomap-method#10` |
| The money vocabulary, the plan card's confirmations, ceiling raises, revision moves and Deep Research charging | D-01 to D-05, owner 2026-10-20 | `lead-orchestration#LO0`, `lead-orchestration#LO1`, `lead-orchestration#LO4`, `lead-orchestration#LO10` |
| Conflicts per field; unaccepted changes rejected; the lock's reach; structural auto-accept's actor and switch | D-06, D-07, D-30, D-31, owner 2026-10-20 | `working-copy-edit-ops#WCE5`, `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c`, `working-copy-edit-ops#WCE8`, `working-copy-edit-ops#WCE11` |
| Yes to amending ADR 0026 and ADR 0008 as each new ADR is accepted | D-08, owner 2026-10-20 | `mvp-master-plan#MP5` |
| The rest of the 48 answers: In, Out and Open in § The scope baseline | owner 2026-10-20 (`answers-2026-10-20.md`) | the chunks that section names |

### 11.2 Implementation fixes, no answer needed

The plans are corrected, with the owner told in the pull request:

- The spend limit is a **confirmation threshold** (`spend_confirm_usd`, null means never ask); the cap is
  `budget_usd`. The wallet is defined against `budget_usd` and never against the threshold
  (`lead-orchestration#LO1`; G11; `application/research.py:452-454`, `:724-742`).
- `retry_analysis` reuses the frozen dataset (`research.py:865-895`), so G26 covers interrupted fieldwork
  and the plain whole-run retry only (`run-qc-and-checkpoint#RQC0`).
- The evidence rule is a new rule that every finding cites admitted claims, not "a 95 % tightening"
  (`evidence-integrity#1`).
- "No Environment tag" is wrong (`versions.tf:34-40`); the tagged profile must account for the `eu.`
  identifier the worker validates (`develop-spend-attribution#5a`).
- `two-roles-human-ai-gates#5b.4` no longer says no client report exists.
- The Deep Research evaluations and the USD 25 allocation are in the harness and in §9.
- Production release is a blocker (§9, §10).
- **The server enforces the spend limit.** `ResearchAgentJobs.start` and `rebuild` get the check
  `ResearchRuns.start` has (`lead-orchestration#LO15`, W0); `research-lead-workbench` D15 no longer claims
  removing buttons closes F1, and F1 is no longer an owner decision.
- **The worker contract comes first.** `lead-orchestration#LO9a` (the `LeadWorkerSpec` row) is W0 and chunk
  11's first deliverable; `LO9b` (the three new workers' bindings) stays W3. W1 depends on `LO9a`.
- **The analysis prompt pin reaches every use.** The reuse identity and the system prompt in
  `application/analysis.py:125-139, :171` still read the code's template; `system-prompts-settings#7` and
  `#13` cover assembly, fingerprint, initial and repair calls, executor and usage provenance, with a test that
  queued work keeps its pin after an activation.
- **Semantic report edits and respondent replacement need their ADRs first** (ADR 0026 decision 4,
  Accepted): the features are settled and not re-asked; the ADR and a deterministic admission rule are the
  work (`report-delivery#RD6`, `run-qc-and-checkpoint#RQC5`).
- **Engineering invariants, not questions:** a report wording edit never reopens completed fieldwork
  (`report-delivery#RD5`); a coupled change is one group, accepted or refused together, and the server's
  validation refuses a split that leaves the copy invalid (`working-copy-edit-ops#WCE6`); an artifact's
  "content from revision n" is computed from where its items last changed, never a second store
  (`working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c`).

### 11.3 Proposed scope overrides: only if you want them

The earlier S1 (draw the V3 header strip) is closed by MVPQ-01: the canonical V2 build's compact header is the reference, which is what `research-lead-workbench#15` plans. S2 and S3 stay labelled overrides because the recorded budget and private-Lead decisions govern where the prototype shows otherwise.

| # | The plans say | The override | What it moves |
|---|---|---|---|
| S2 | Two meters (wallet and spend) | One meter, as the prototype shows | `lead-orchestration#LO1`, `research-lead-workbench#15` |
| S3 | One private Lead per researcher | One conversation per study, as the prototype has it | storage, retention, the return summary; reopens F12/Q26 |
| S4 | The permission panel shows the client's posture (OPEN or CLASSIFIED) and the strict class text applies to CLASSIFIED | Show the strict text for every client | `deep-research-web-search#53`; contradicts the open posture's intent |
| S5 | Client PDF in the MVP | Client report DOCX only; amend AC-13 | `report-delivery#RD1`, `docs/migration/mvp-acceptance.md` |

**2026-10-25 (SCOPE-OVERRIDES (d)):** "i want to review each individually". S2 to S5 went to a review page,
one at a time.

**Decided 2026-10-26** (the Decision Review, relayed by the PM coordinator): **none is taken**, and the
plans stand as written. S2 (a) "Don't take it: keep two meters"; S3 (a) "Don't take it: keep a private
Lead per researcher"; S4 (a) "Don't take it: wording follows the posture"; S5 (a) "Don't take it: keep
the client PDF" (RD1's client PDF is built, #883).

### 11.4 Open, with the chunks each blocks

Answer-ready wording, stable decision ids, decision owner and permitted independent work are in
[the owner decision packet](../mvp-owner-decisions.md). These are unanswered choices, not expired questions. The scope freeze's own open questions (Q1 to
Q8) are in § The scope baseline; the methodology owner's are MQ-01 to MQ-24 in
[the methodology packet](../mvp-methodology-packet.md) (#510).

| # | Question | Blocks | Recommendation |
|---|---|---|---|
| 3, 5, 6, 9 (rest) | **The methodology and quality halves of four answered questions** (owner parts recorded 2026-10-20, §11.1): MVPQ-03 segment combinations, support, own dimensions, clustering and its register entry (reconcile with PR #504's `aia-sociomap-5`); MVPQ-05 the benchmark interval and whether a client survey may ground AI respondents; MVPQ-06 the evaluation tasks, metrics and thresholds (*answered 2026-10-25: the plan's proposed targets adopted*); MVPQ-09 any scientific check beyond admitted support | `segment-maps-and-drilldown#1`, `client-data-in-analysis#9`, `deep-research-web-search#27`, `report-delivery#RD1` | The methodology owner (03, 05, 09) and the product owner (06) |
| 10 | **Replacement weighting and support.** What a replaced respondent does to the weights, the effective n and the support rules (a methodology dependency; the feature itself is settled, F18) | `run-qc-and-checkpoint#RQC5` | The method owner defines it; until then the chunk builds the mechanism and labels the limit |

| 12 | **Canonical Sociomap decisions.** Confirm the still-open Q5/Q6/Q7 meaning and evidence policy, fixed-ruler kernel widths, F10 misfit threshold and F16 disposition with the methodology owner; use the existing decision sheets, not new invented defaults. *Under MVPQ-13 (2026-10-20), answered by `aia-sociomap-5` except the packet's MQ-04, MQ-05 (i, ii) and MQ-07 to MQ-10* | `sociomap-formula-corrections#0b`, `sociomap-formula-corrections#I0`, `sociomap-formula-corrections#3`, `sociomap-formula-corrections#4c` | Canonical F1-F16 remain the baseline; checked implementation chunks do not approve the audit's provisional parameters |
| 02b | **The open-answer coding method (`MVPQ-02b`, a subpart of MVPQ-02).** The codebook and rules, permitted labels and multi-label semantics, denominator and missing-answer treatment, review and acceptance, support and suppression of small codes, what a model may do. The feature is settled; the method is the methodology owner's | `assumptions-and-open-answer-coding#AOC4` | The methodology owner writes it; until then the contract and refusal tests proceed and no count is produced from prose |

### 11.5 Operator and owner checklist (not methodology, not yet done)

The Brave plan and sign-off; the production hostname `app.ai-analytics.ai` (page Q15), Cognito and Google callbacks; RDS sizing; Bedrock
quota and the model per tier; the Bedrock retention evidence that lets the four route parameters be set
(`MP7`); the Lead's cost per turn, measured on develop; provider terms. None is portrayed as performed. The
activation profile (`MP6`) makes each READY or NOT_READY.

### 11.6 Recommendations withdrawn

Earlier drafts of this question list recommended things that reduced approved scope: a text-only edit
vocabulary (Q9), client DOCX only and amending AC-13 (Q7), skipping replacement and the return summary
(Q8), leaving out the archive "for good" (Q14), and releasing scenarios H to K, M, X2 and X6 only after the
first release (Q15). They are withdrawn; the first four now appear above as scope overrides or open
questions, and X2 and X6 stay release tests.

## 12. The independent review (2026-10-20): where each finding is closed

`.planning/evidence/mvp-master-review/codex-coordination.md` lists fifteen findings. The table names their implementation owners. They are planned, not closed: each remains open until its chunks are built and tested.

| Finding | Implementation owners |
|---|---|
| CR-01 executable chunks | the seven child plans (`MP13`); §5 and §6.1 name a chunk per row |
| CR-02 threshold against budget | `lead-orchestration#LO1`, `develop-spend-attribution#5a`, §11.2 |
| CR-03 plan authority and AC-02 | `lead-orchestration#LO3`, `lead-orchestration#LO4`, `lead-orchestration#LO5`, `mvp-acceptance-harness#14` |
| CR-04 OPEN posture in the harness | `deep-research-web-search#53`, `mvp-acceptance-harness#11` |
| CR-05 reach is not a side chain | `mvp-development-plan.md` § Reach, `deep-research-web-search#54`, §9 |
| CR-06 stale 5b.4 | `two-roles-human-ai-gates#5b.4`, `report-delivery#RD3`, `report-delivery#RD4` |
| CR-07 client PDF | `report-delivery#RD1` |
| CR-08 evidence rule wording | `evidence-integrity#1` |
| CR-09 prompt scope | `system-prompts-settings#7`, `system-prompts-settings#13`, `lead-orchestration#LO9a`, `lead-orchestration#LO9b` |
| CR-10 segment descriptors | `segment-maps-and-drilldown#0a`, `client-knowledge-lifecycle#K5` |
| CR-11 checkpoint | `run-qc-and-checkpoint#RQC0` |
| CR-12 browser journeys | `mvp-acceptance-harness#10` |
| CR-13 tier A, tier B, release | §9, `production-environment#PE9a`, `production-environment#PE9b`, `mvp-acceptance-harness#12` |
| CR-14 evaluations 25, 26, 39 | `deep-research-web-search#27`, `mvp-acceptance-harness#11`, §9 |
| CR-15 spend reconciliation | `develop-spend-attribution#5b`, `deep-research#4`, §9 |

Readiness conditions 1 to 7 of that review: 1 and 2 are the tables of §3.4, §5 and §6.1; 3 is
`tools/master_check.py`; 4 is the settled list of §11.1 and the acceptance follow-up; 5 is §11.3 and §11.4;
6 is that ADRs awaiting owner decisions stay Proposed and every implementation chunk stays open; 7 is that
no calendar is promised: capacity and external decisions (§11.4 1, 3, 5, 6, 7) are the dependency risk.



## MP12 conformance inventory (2026-10-20)

[Canonical V2 disposition](../evidence/mvp-prototype-v2/current-disposition.md)
compares every artifact and all 34 historical walk rows with the recorded decisions
and executable child chunks. It records private-Lead/shared-proposal, budget,
own-dimension, replacement, permission and evidence deltas. The historical audit is
preserved with a supersession notice. Workbench 15/20/21 explicitly own message
origin/return UI and the four-way result/display/interpretation/context distinction;
their minimal context/cursor contract is W1, their complete UI W4.

MP12 is complete as a planning inventory only. It does not pass any acceptance
criterion or close UI implementation, MVPQ-10 and 12, the open methodology parts of MVPQ-03, 05, 06 and 09, the coding method (`MVPQ-02b`), scientific approvals or the
parallel crosscheck's not-yet-received final output. Segment-map/filter work is not
proof that compare_segments supplies admitted comparative analysis; until a named
producer/method passes admission, the capability and affected coverage remain
explicitly unavailable. Apply the owner's empty-module/report policy when answered.

### MP4: contracts and shared-surface owners, checked 2026-10-28

Checked against `develop` @ `6309d390`. Paths are repo-relative; `core/` is
`packages/aia_core/src/aia_core/`, `exec/` is `apps/executors/src/aia_executors/`. The shared fixtures
live under `packages/aia_core/tests/fixtures/`, not a root `tests/fixtures/` (there is none).

**The six contracts of `mvp-development-plan.md` §5**

| Contract | State | Anchor | Needed by | What remains |
|---|---|---|---|---|
| Edit vocabulary | WRITTEN | `core/domain/edit_ops.py:803` (`CATALOGUE`, 30 operations, 9 `applied=True`, 21 declared), `:871` (`REFUSALS`), `:1041` (`locked_items`), `:341` (`TEXT_EDIT_OPS`) @ 6309d390; fixture `packages/aia_core/tests/fixtures/edit_ops/cases.json`, read by `test_edit_ops.py::test_the_case_file_holds_the_catalogue_exactly` and `apps/web/src/lib/edit-ops.cases.test.ts`; `working-copy-edit-ops#WCE0` ticked | W0 (S1, S2 locks, S3) | the 21 declared operations are refused `op_not_available` until the chunk that gives each its payload |
| `LeadWorkerSpec` row | WRITTEN | `core/domain/lead_workers.py:88` (`LeadWorkerSpec`), `:171` (`WorkerRegistry`) @ 6309d390; fixture `packages/aia_core/tests/fixtures/lead_workers/workers.json` (8 rows, the design workers), `test_lead_workers.py::test_the_rows_are_the_fixture_s`, `::test_a_row_missing_any_field_is_refused_at_registration`; `lead-orchestration#LO9a` ticked | W0 (S1); S2 straight-liner, S3 report writer | rows for the results and report workers: `lead-orchestration#LO9c` (W2), `#LO9b` (W3) |
| `ResultsContext` | PLANNED (W1) | no type in code (no `ResultsContext` definition in any `.py` or `.ts` @ 6309d390); `lead-orchestration#LO8` open, W1 (`mvp-execution-contracts.md` E11); ADR 0041 reserves its layer (`docs/architecture/adr/0041-lead-conversation-and-context.md:100` @ 6309d390) | before W2 (§5); I1 says W1 | the whole contract: type, `MaterialRule`, lineage, bound, the L slot |
| Plan authority capability | PLANNED (W1) | ADR 0028 decision 4, Accepted (`docs/architecture/adr/0028-orchestration-scope-wallet-and-plan-card.md:104` @ 6309d390); ledger subjects admitted (`core/domain/approval_ledger.py:55-56, 92-93` @ 6309d390); no capability in code, `exec/activation.py:391-394` @ 6309d390 reports `lead_plans` not built; `lead-orchestration#LO3` open, W1 (E07); `#LO0` ticked | before W1 plan code | the capability, its `ScopeResolver` issue and the `layer_check` rule ADR 0028:228 promises (not in `tools/layer_check.sh` yet) |
| Origin `CLIENT_REPORTED` and the evidence policy | PLANNED (W1 design, W3 code) | code MISSING: `DataOrigin` has three members (`core/domain/fieldwork.py:59-78`), `CLIENT_ADMISSIBLE_ORIGINS` is `MODELLED_AI_PANEL` alone (`:88`) @ 6309d390, held by `test_evidence_admission.py::test_every_origin_is_decided_once`; `evidence-integrity#8a` open, W1 (E11); `client-data-in-analysis#0` (policy) and `#1` (origin) open, W3 (E17); ADR 0027 and ADR 0037 Proposed, 0037 held for the methodology owner | W3 (S3) | the policy decision, both ADRs, the two-origin input (8a) and the origin |
| Acceptance fixtures and the scripted provider | PLANNED (W0), the provider partly written | provider: `exec/recorded_models.py` (respondent, analysis, Lead, the eight design workers; `:25` lists what is not recorded: client-source extraction and the Deep Research agents), `exec/acceptance_recorded.py:12` refuses Deep Research @ 6309d390, `tests/acceptance/test_acceptance_harness.py::test_a_run_is_answered_by_recorded_models_behind_the_gateway`; harness `#1`, `#3`, `#9` ticked; **`mvp-acceptance-harness#2` (fixed inputs) and `#4` (doubles behind the gateway and the retrieval gate) open**, W0 (E01); `tests/acceptance/` holds no inputs; no open PR for either into develop on 2026-10-28 | W0 (all) | `#2`: the fictional brief, document, dataset with a personal column, web page, past study; `#4`: recorded Deep Research agents, client-source extraction and the retrieval-gate double |

**The ADRs of §6 that W0 and W1 need**

| ADR | Decides | Status @ 6309d390 | Needed before |
|---|---|---|---|
| [0028](../../docs/architecture/adr/0028-orchestration-scope-wallet-and-plan-card.md) | orchestration scope, wallet, plan card | Accepted 2026-10-20 (`:3`) | W1 plan code |
| [0029](../../docs/architecture/adr/0029-working-copy-operation-log-merge-and-per-change-accept.md) | the operation log, merge, per-change accept | Accepted 2026-10-20 (`:3`) | W1 |
| [0030](../../docs/architecture/adr/0030-the-lead-over-time-and-its-files.md) | the Lead over time and its files | Accepted 2026-10-20 (`:3`) | W2 M7 |
| [0031](../../docs/architecture/adr/0031-production-environment.md) | the production environment | Accepted 2026-10-20 (`:3`) | W1 infra apply |
| [0032](../../docs/architecture/adr/0032-open-posture-classification-deferred.md) | open posture, amends ADR 0008 | Accepted 2026-10-20 (`:3`); built as `DataPosture` (`core/domain/client_rules.py:19`, `test_client_rules.py`) | W0 |

**The shared surfaces of `mvp-development-plan.md` §2 (I16, I17, I24)**

| Surface | Owner | Path exists? | Enforced by |
|---|---|---|---|
| `core/domain/material_rules.py`, `core/domain/residency.py` | S1 | yes, both | convention only; `test_material_rules.py`, `test_residency.py` hold behaviour, not ownership |
| the classification in `web_retrieval.py`, `core/application/deep_research.py`, `exec/deep_research/*` | S2 | yes; **two files are named `web_retrieval.py`**: the classification is `core/application/web_retrieval.py:7-9` (`RetrievalGate`), the wires `core/infrastructure/web_retrieval.py` | convention for ownership; `layer_check` holds the egress fence (`tools/layer_check.sh:653`, `:752`) and the import contract "only the executor compositions import a live network wire" (`pyproject.toml:209`) |
| `core/infrastructure/workflow_repository.py` (ledger writers) | S3 | yes | convention for ownership; `layer_check` keeps the ledger to its repositories (`tools/layer_check.sh:472`) and cross-study queries to `WorkQueue` (`:296`) |
| `core/domain/workflow_templates.py`, `exec/registry.py` | S3 reviews | yes, both | convention; a new type fails `test_workflow_templates.py::test_the_set_of_workflow_types_is_closed` and a new ledger subject `test_approval_ledger.py::test_every_subject_is_listed_once_and_says_who_writes_it` until listed, which makes the addition visible, not reviewed |
| `apps/web/src/lib/api.ts`, `apps/web/src/i18n/cs.ts` | S1 for refusal wording | yes, both | convention only |
| `apps/api/src/aia_api/routers/settings.py` | S1 (Reach panel S2) | yes | convention only |

No `CODEOWNERS` exists (`.github/CODEOWNERS`, `CODEOWNERS`, `docs/CODEOWNERS` absent @ 6309d390); the
repository has no rulesets (`GET /repos/…/rulesets` answered `[]`); branch protection on `develop` is
unknown (the API refused this session, 403). The rule "a small PR the owner reviews first" is therefore
convention: the sessions keep it, nothing in CI does. `layer_check` and the import contracts enforce
*who may call what*, which narrows where a change can land, never *who reviews it*. Every session-owned
path in §2's first table also exists @ 6309d390.

**Verdict.** MP4 is **not met** for W0. Of the four things W0 needs, three are in place: the edit
vocabulary (WRITTEN), the `LeadWorkerSpec` row (WRITTEN) and the open-posture ADR (0032, Accepted and
built). The acceptance fixtures and the scripted provider are not: `mvp-acceptance-harness#2` and `#4`
are open, and the provider double covers the Lead, the design workers, respondents and analysis but not
Deep Research, client-source extraction or the retrieval gate. They are the only missing piece, so
**MP4 ticks when harness #2 and #4 merge.** The shared-surface owners are named and every path stands;
their review rule is convention. `ResultsContext`, the plan authority and `CLIENT_REPORTED` are not W0
contracts: each is PLANNED under its own chunk before the wave that needs it, and is re-checked at its
gate under MP10.

**Ticked 2026-10-28.** The acceptance fixtures and the scripted provider landed:
- `mvp-acceptance-harness` #2, the fixed fictional inputs, in #1058 (`98a8fd1d`);
- `mvp-acceptance-harness` #4, recorded doubles behind the gateway and the retrieval gate, in #1062 (`088a5d18`).

Both are ticked on develop @ 088a5d18. All four of W0's contracts are therefore WRITTEN, and MP4 is met. The
contracts W1-W3 need (`ResultsContext`, the plan authority, `CLIENT_REPORTED`) stay PLANNED under their own chunks,
re-checked at their gates (MP10).
