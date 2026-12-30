# MVP execution contracts and evidence

Planning reconciliation, 2026-10-20, against master-plan head `0d525bc8` and the
acceptance-only PR #503 at `ac92b3a3`. This document makes the master register and
child chunks executable together. It neither marks implementation done nor
replaces a child plan's progress or an accepted methodology decision.

The master owns scope/dependencies; each child owns implementation and status.
If one changes, edit both in the same planning PR. Product/methodology choices
stay in [the owner packet](mvp-owner-decisions.md), indexed by master §11.4.
An unanswered decision blocks its consumers; it does not block independent
contract proposals, refusal tests or fixture preparation. No provisional rule
may become an approved numerical result because other work is ready.

## Predecessors across plans

`Needs` contains row ids from this table. These are merge/integration prerequisites,
not a command to build every lane serially. The development plan's wave gates still apply globally. A contract may be proposed while a
decision is open; a runtime consumer requires the contract accepted and its
producer implemented. Wave numbers are earliest integration waves, not dates.

| ID | Wave | Deliverable and owner | Needs | Consumer and observable proof |
|---|---|---|---|---|
| E01 | W0 | S3: `mvp-acceptance-harness#1`, `mvp-acceptance-harness#3`, `mvp-acceptance-harness#4`, `mvp-acceptance-harness#9`, `mvp-acceptance-harness#14` | — | The USD 25 allocation table, one ceiling per category, owner-approved before any paid dispatch (a paid probe or run names its line); one collected acceptance tree, registered marker and shared recorded providers; #503's prose/machine statements are reconciled; deliberately failing coverage fails CI |
| E02 | W0 | S1/S3: `lead-orchestration#LO0`, `lead-orchestration#LO16`, `working-copy-edit-ops#WCE0`, `mvp-master-plan#MP4` | — | Money, authority, complete text/structural edit vocabulary and M3 ledger-subject contract reviewed before dependent migrations; default automatic acceptance is text-only |
| E03 | W0 | S1: `lead-orchestration#LO9a`, `lead-orchestration#LO15`; S3: `develop-spend-attribution#5a` compatibility contract | E02 | Worker spec fixture and server confirmation rule; direct agent start/rebuild cannot evade the threshold or forge a human confirmation |
| E04 | W0 | S2: `run-qc-and-checkpoint#RQC9`, `run-qc-and-checkpoint#RQC10`; S3: `client-data-in-analysis#8a` | E01 | Single n authority, HTTP population double and proposed Brief-material signature; no client dataset admitted by attaching it |
| E05 | W0 | Operator/S3: `mvp-master-plan#MP6`, `mvp-master-plan#MP7`; S2: `deep-research-web-search#1` (the owner's Brave sign-off), `deep-research-web-search#51`, `deep-research-web-search#54` | E01 | Separate no-call composition readiness from approved live route probes; operator evidence remains required; a live probe runs only after the sign-off and a named allocation line; early probes prove reach only |
| E06 | W1 | S1: `working-copy-edit-ops#WCE1`, `working-copy-edit-ops#WCE2`, `working-copy-edit-ops#WCE5`, `working-copy-edit-ops#WCE6` | E02 | Stable ids, one writer including import/reuse/autosave, conflicts per `(item_key, field)` (D-06) and atomic dependent groups; locked-write refusal tested from every writer |
| E07 | W1 | S1: `lead-orchestration#LO1`, `lead-orchestration#LO2`, `lead-orchestration#LO3`, `lead-orchestration#LO10` | E02, E03 | Atomic wallet/holds, issued authority, immutable start pins and card revision; stale card and concurrent overspend refuse before dispatch |
| E08 | W1 | S2: `run-qc-and-checkpoint#RQC0`, `run-qc-and-checkpoint#RQC1`, `run-qc-and-checkpoint#RQC2`, `run-qc-and-checkpoint#RQC4a`, `run-qc-and-checkpoint#RQC7` | E03, E04 | Durable respondent/paid-call recovery, deterministic QC flags and event payload before Fieldwork UI; uncertain dispatched calls never replay automatically |
| E09 | W1 | S3: `client-knowledge-lifecycle#K3`, `client-knowledge-lifecycle#K4`, `client-knowledge-lifecycle#K8`; S1: `lead-orchestration#LO13` | E02 | Reviewed revisions, frozen eligible context and capture/import semantics; accepted client-level paid-work exception recorded separately from study-stage starts |
| E10 | W1 | S1: `lead-orchestration#LO4`, `lead-orchestration#LO5`, `lead-orchestration#LO6`, `lead-orchestration#LO7`, `working-copy-edit-ops#WCE4`, `working-copy-edit-ops#WCE10`, `working-copy-edit-ops#WCE12` | E06, E07, E08, E09 | Minimum plan card in the existing Lead pane, direct typed human start, continuation and two-person journey; no wait for W4's richer cards |
| E11 | W1 | S1: `lead-orchestration#LO8`, `lead-orchestration#LO8a`, `lead-orchestration#LO8b`, `lead-orchestration#LO8c`, `lead-orchestration#LO8d`, `lead-orchestration#LO8e`, `lead-orchestration#LO8f`; S2: `evidence-integrity#6`, `evidence-integrity#8a`, `run-qc-and-checkpoint#RQC3` | E02, E08 | Bounded ResultsContext, admitted/suppressed result API, proposed two-origin contract, run-derived MaterialRule/lineage; unapproved module prose stays unapproved; served through the Lead's read tools (ADR 0026 Amendment 2026-10-28), a frozen results layer only its index; depends on `lead-orchestration#LO8a`-`#LO8c` |
| E12 | W1 | S1/S2/S3: `lead-orchestration#LO12b`, `deep-research-web-search#52`, `deep-research-web-search#53`, `deep-research-web-search#55` | E02, E05 | The worker's published composition record, read by Settings, the Reach panel and the Lead pane (so a route refusal names its cause); OPEN posture pinned at enqueue/retry, one cost ceiling used by API and worker, live I-R record with required archive/connector evidence; missing archive leaves I-R BLOCKED |
| E13 | W1 | Method owner/S2: `sociomap-formula-corrections#0b`, `sociomap-formula-corrections#I0`, `segment-maps-and-drilldown#0a` | — | Approved decisions and pinned input/descriptor contract before affected W2 numerical behavior; proposal/fixture preparation may proceed, approval cannot be inferred from completed code |
| E14 | W2 | S2/S3: `sociomap-formula-corrections#I1`, `sociomap-formula-corrections#I3`, `sociomap-formula-corrections#3`, `segment-maps-and-drilldown#1`, `segment-maps-and-drilldown#5`, `client-knowledge-lifecycle#K5` | E10, E11, E12, E13 | Actual population/own-dimension values reach respondents, descriptors, filters and map consumers; missing inputs refuse; changing only a hash is insufficient proof |
| E15 | W2 | S1/S3: `working-copy-edit-ops#WCE8`, `working-copy-edit-ops#WCE9`, `working-copy-edit-ops#WCE11`, `report-delivery#RD3`, `report-delivery#RD4`, `research-lead-workbench#20`, `research-lead-workbench#22` | E06, E11, E12, E14, E29 | Declare/unlock editor, recorded undo before structural auto-accept, real Results/Sociomap/Audience/Dimensions consumers and approved stored snapshot; view operations preserve numerical hash |
| E16 | W2 | S1: `lead-orchestration#LO11` | E06, E09, E10 | Persistent Lead-file history and rollback (no handover or admin read: D-32 to D-34; a departed member's Lead sealed, then deleted: Q14); private turns and proposal text cannot leak through shared activity |
| E17 | W1 | S2/S3: `client-data-in-analysis#0`, `client-data-in-analysis#2`, `client-data-in-analysis#3`, `client-data-in-analysis#8`, `client-data-in-analysis#9` | E04, E09 | Accepted ADR 0027 and contract before runtime; pinned analysis copy excludes personal/unnamed columns; client data and modelled evidence stay distinct through run node and fingerprint **Re-waved W3 → W1 by the pivot (ADR 0046 decision 4)**: the data contracts come first; E11 dropped from its needs (the survey analysis' ResultsContext is not a contract's predecessor) and `evidence-integrity#8b` (the eight modules' two-origin input) parked |
| E18 | W3 | S3/S2: `report-delivery#RD6`, `run-qc-and-checkpoint#RQC4`, `run-qc-and-checkpoint#RQC5`; S1: `lead-orchestration#LO9b` | E03, E08, E11, E17 | First the semantic-edit/replacement ADRs and accept-result contracts; then worker bindings/proposals; replacement additionally waits for approved weighting/support and preserves the original run |
| E19 | W3 | S1/S2: `system-prompts-settings#7`, `system-prompts-settings#13` | E03, E11, E18 | Eight analysis pins reach assembly, reuse identity, repairs and usage; all eleven worker slots wired; queued work keeps its pin, new activation changes new work only |
| E20 | W3 | S2/S3: `evidence-integrity#7`, `evidence-integrity#9b`, `client-data-in-analysis#5`, `report-delivery#RD0`, `report-delivery#RD1`, `report-delivery#RD5`, `research-lead-workbench#21` | E15, E17, E18, E19, E32 | Admitted findings plus separately labelled external/client context; full Report artifact hosts approval/export; revised wording invalidates approval without recollecting fieldwork; a module with no supported finding blocks composition and export (MVPQ-04, settled) |
| E21 | W3 | S2/S3: `deep-research#4`, `develop-spend-attribution#5b`, `production-environment#PE7` | E02, E12 | Tool ledger/migration M11 and profile accounting complete before final accounting; E03 already supplies model identity versus invocation-target compatibility before early configuration; legacy reservations stay explicit and no call is charged twice |
| E22 | W4 | S2/S3: `deep-research-web-search#24`, `deep-research-web-search#25`, `deep-research-web-search#26`, `deep-research-web-search#39`, `deep-research-web-search#27` (S1's research-lead-workbench 23 re-waved to W1 on 2026-10-26, second table) | E12, E20, E21, E27, E28 | The operator screen for both purposes (24) comes first; approved evaluation metrics/thresholds and separate allowance precede final live 27; Design and Interpretation paths use captured sources and budget; mature conversation cards consume working contracts |
| E23 | W4 | S3: `study-data-lifecycle#SDL0`, `study-data-lifecycle#SDL1`, `study-data-lifecycle#SDL5`, `study-data-lifecycle#SDL6`, `production-environment#PE9a` | E21 | Accepted residual-retention/audit policy before M12; delete/restore exercise proves the independent journal is replayed before serving restored traffic |
| E24 | W5 | S3/all: `mvp-acceptance-harness#5`, `mvp-acceptance-harness#10`, `mvp-acceptance-harness#13`, `mvp-acceptance-harness#15`, `assumptions-and-open-answer-coding#AOC9`, `client-knowledge-lifecycle#K7a` | E10, E15, E16, E20, E22, E23, E26, E30, E31, E34 | All fifteen full criteria, all eleven browser artifacts and negative cases at one pinned release candidate; research intake→knowledge→dimension→report→reuse proven without a hidden Simulation prerequisite |
| E25 | W5 | S3/operator: `mvp-acceptance-harness#6`, `mvp-acceptance-harness#7`, `mvp-acceptance-harness#11`, `mvp-acceptance-harness#12`, `production-environment#PE8`, `production-environment#PE9b` | E24 | Budget (E01's allocation) respected by every paid dispatch, candidate held stable for tier B, costs/unknowns reconciled and production checklist evidenced; production release remains a separate recorded act |
| E26 | W1 | S1: `research-lead-workbench#7`, `research-lead-workbench#11`, `research-lead-workbench#12`, `research-lead-workbench#14`, `research-lead-workbench#15`, `research-lead-workbench#16`, `research-lead-workbench#17`, `research-lead-workbench#18`, `research-lead-workbench#19`, `research-lead-workbench#26a`, `research-lead-workbench#26b`, `research-lead-workbench#26c`, `research-lead-workbench#26d`, `research-lead-workbench#26e`, `research-lead-workbench#26f`, `research-lead-workbench#27a`, `research-lead-workbench#27b`, `research-lead-workbench#27c`, `research-lead-workbench#27d`, `working-copy-edit-ops#WCE3a`, `working-copy-edit-ops#WCE3b`, `working-copy-edit-ops#WCE3c`, `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c` | E03, E06 | The canonical V2 frame and the first artifacts (Brief, Design, Questionnaire, Sample and Fieldwork; Audience and Dimensions are in E15), the command registry on the worker row, the Lead reachable at every width and availability stated honestly on switch-off and rollback with a disabled backend kept disabled (MVPQ-11), the web store on the server vocabulary and readiness on a working revision; each removes its stage's manual AI starts only with the Lead able to call that stage's worker; browser journey at 1099, 1100, 768 and 390 px with keyboard, focus and Escape and a return to the artifact, a stale card, switch off, kill switch off and a direct request |
| E27 | W2 | S2, in this order: `deep-research-web-search#8`, `deep-research-web-search#20`, `deep-research-web-search#16`, `deep-research-web-search#6`, `deep-research-web-search#33`, `deep-research-web-search#34`, `deep-research-web-search#35`, `deep-research-web-search#36`, `deep-research-web-search#37` | E03, E12 | Source tiers and the register, built and shipped off until the owner approves it, before any quality rate is measured; the light model's key and `RESEARCH_TRIAGE` (20) before the extractors that use it (35), through E03's model-identity contract; procurement built against the interface E05's probes found, or closed with the probe's evidence that none is reachable (16: G5's exclusion is then recorded, never silent); documents, structured capture, records, extractors, inventory subjects and the sealed dataset in the plan's order; recorded exchanges, nothing live beyond I-R's approved routes |
| E28 | W3 | S2: `deep-research-web-search#31`, `deep-research-web-search#32` | E15, E20, E27 | The Lens as an annotation sidecar that never changes a canonical coordinate (a view operation preserves the map's numerical hash), then the report evidence graph over the five evidence families, each claim's support resolving to an admitted claim, a captured source or a knowledge item; Interpretation Research reads and never writes; before the evaluations and the final live run |
| E29 | W2 | S2: `sociomap-formula-corrections#2d` | E13 | After I0, I2 and I4 of the second table: the preset and artifact contract, `methodology_status` stays INTERNAL_ONLY; consumed by Results and the map approval (E15) |
| E31 | W2 | S2 and the method owner: `sociomap-formula-corrections#4c` | E13 | Gated by MVPQ-12's F16 and R-adapter disposition; a separate research product, not the respondent map; built or retired with the reason recorded, and the final acceptance waits for that disposition rather than for a build; approving a method stays the owner's |
| E32 | W1 | S1/S2/method owner: `assumptions-and-open-answer-coding#AOC0`, `assumptions-and-open-answer-coding#AOC1`, `assumptions-and-open-answer-coding#AOC4`, `evidence-integrity#1`, `evidence-integrity#9a` | E02, E06 | The assumption item kind's contract and fixture on the shared vocabulary; the coding method (`MVPQ-02b`) written for the owner's approval before any count is produced, and the assumptions contract with UNTESTED tracking usable at once (an evidence-backed status waits for AOC2's ADR); the empty-module diagnostic stored and shown (MVPQ-04, settled) |
| E33 | W2 | S2: `assumptions-and-open-answer-coding#AOC2`, `assumptions-and-open-answer-coding#AOC5` | E08, E12, E32 | The ADR and admission rule ADR 0026 decision 4 requires for assumption evidence and for coding, then Design Research evidence attachable to an assumption by a person's accept, and the coding node, per-answer artifact and deterministic counts with an impact root that never reruns fieldwork |
| E34 | W3 | S1/S2/S3: `assumptions-and-open-answer-coding#AOC3`, `assumptions-and-open-answer-coding#AOC6`, `assumptions-and-open-answer-coding#AOC7`, `assumptions-and-open-answer-coding#AOC8`, `report-delivery#RD9`, `report-delivery#RD10` | E19, E20, E33 | Assumptions and coded counts reach the Design artifact, the Lead's context, the analysis payload, Results and the report as admitted or cited support only; a coder worker exists only if the method permits one, as a twelfth row beyond AC-03's eleven; raw text is never admitted evidence |
| E30 | W2 | S2/S3: `sociomap-formula-corrections#5b` | E15 | Verified, not assumed: `report_maps.py:159-180` and `figures.py:76-95` already print Stress-1 and the internal status, so 5b is ticked with a test that the internal report's map figure carries both on RD4's snapshot path, or the gap it closes is listed |

The table names the earliest contract and consumer waves. W0 cost planning and
record schema work in E25's chunks begin earlier; E25 is the final combined proof.
Production infrastructure PE0/PE1/PE2/PE3/PE4 can progress alongside W1, with
PE5/PE6/PE7 completing before a release candidate needs them. No paid or write
operation is performed by this planning PR.

**Scope freeze (2026-10-20).** The owner's D-13 makes `aia-sociomap-5` the only method of new runs, so
E14, E29, E30 and E31, written for the contract-3 route, are re-aimed at the `-5` engine (segments stay
defined by descriptors, MVPQ-03) once the methodology owner answers MQ-02 and MQ-05 (`signed-off-sociomap-method#8`, master § The scope
baseline). E30's "the map figure carries Stress-1" does not hold for `-5`, which computes none.

**The Lead conversation's UI overlap (2026-10-21).** `research-lead-workbench#29` (copy, edit and
resend, ArrowUp, a queued message's send-now and edit; D-38) is the UI of `lead-conversation#LC5` and
`#LC10`. It stays the UI owner and takes LC10's replacement-turn rule and LC5's server queue as
acceptance conditions; LC5 and LC10 own the server side.

## The pivot's critical path (2026-11-02)

[ADR 0046](../docs/architecture/adr/0046-business-decisions-pivot.md) (the owner, 2026-11-02: "we are
pivoting", "Freeze it now") reorders the work: data contracts, then the model platform, then the maps,
with Deep Research v2, the public data routes and the register personal-data records beside them. The
rows above stay as they were except E17, re-waved to W1. The rows below are new.

| ID | Wave | Deliverable and owner | Needs | Consumer and observable proof |
|---|---|---|---|---|
| E35 | W1 | Method owner/S2: `sociomapa-systemu#SYS0`, `sociomapa-systemu#SYS1`, `sociomapa-systemu#SYS1b` | — | The ten questions sent to A. Bahbouh as one message and each answer recorded; the synthetic suite's generators pinned by SHA-256 and run over today's `-5` statistics as the baseline; no statistic replaced here |
| E36 | W2 | S4/S5: `cost-model-study#CP1`, `cost-model-study#CP2`, `cost-model-study#CP3`, `cost-model-study#CP4`, `cost-model-study#CP5`, `cost-model-study#CP6`, `cost-model-study#CP7`, `cost-model-study#CP8`, `cost-model-study#CP9`, `cost-model-study#CM1`, `cost-model-study#CM2`, `cost-model-study#CM3`, `cost-model-study#CM4`, `cost-model-study#CM5`, `cost-model-study#CM6`, `cost-model-study#CM7` | E17 | The platform types, the model-type contract, `BUSINESS_MODEL`, data bindings under an accepted contract, the run, API, web, report frame and Lead; cost scenarios CALCULATED end to end, AC-16's journey (CM6) over HTTP with zero paid calls |
| E37 | W3 | S4/S5 and the method owner: `cost-model-study#CP10`, `cost-model-study#CR1`, `cost-model-study#CR2`, `cost-model-study#CR3`, `cost-model-study#CR4`, `cost-model-study#CR5`, `cost-model-study#CR6`, `cost-model-study#CR7`, `cost-model-study#CR8`, `cost-model-study#CR9`, `cost-model-study#CR10` | E35, E36 | The ESTIMATED layers only after the methodology owner's answers 8-10 (ADR 0046 decision 10's corrections in each chunk's text); the method register entry before any ESTIMATED number reaches a client report |
| E38 | W2 | S2 and the method owner: `sociomapa-systemu#SYS2`, `sociomapa-systemu#SYS3`, `sociomapa-systemu#SYS4`, `sociomapa-systemu#SYS5`, `sociomapa-systemu#SYS6`, `sociomapa-systemu#SYS7`, `sociomapa-systemu#SYS8` | E35 | Each replaced statistic built only after its answer, judged on the suite against E35's baseline; layout, terrain and determinism unchanged (a rerun equal in bytes) |
| E39 | W3 | S4/S5/S2: `cost-model-study#CS1`, `cost-model-study#CS2`, `cost-model-study#CS3`, `cost-model-study#CS4`, `cost-model-study#CS5`, `sociomapa-systemu#SYS9`, `sociomapping-engine#2c`, `sociomapping-engine#4b`, `sociomapping-engine#11` | E37, E38 | The scenario map (rows: the model's Monte Carlo scenarios) MODELLED, its claim 'in this model, A and B move together', the never-claim list on screen and in the report; in the MVP (the owner, 2026-11-02) |
| E40 | W3 | S4-S6/S2: `situation-reports#EX1`, `situation-reports#EX2`, `sociomapa-systemu#SYS10` | E36, E38 | The expert objects × properties map from named experts' scores, MODELLED with inputs stated; the SOMECS name not used where a client reads it until ADR 0046 Q4 is answered; in the MVP (the owner: "Both maps in the MVP") |
| E41 | W4 | S2 and the method owner: `sociomapa-systemu#SYS11`, `sociomapa-systemu#SYS12` | E38, E39 | The unit and period maps only after the suite passes at the owner's thresholds (answer 7); every mode registered on its own, INTERNAL_ONLY until approved |
| E42 | W1 | S2/S3: `deep-research-v2#DRV0`, `public-data-routes#PDR0`, `register-personal-data#RPD0`, `register-personal-data#RPD1` | E12 | The gate's rate limits, TDM-reservation check and retention limit; the source register as data the gate reads; the processing record written with counsel and person-naming fields withheld |
| E43 | W2 | S2/S3: `public-data-routes#PDR1`, `public-data-routes#PDR2`, `public-data-routes#PDR3`, `public-data-routes#PDR4`, `public-data-routes#PDR5`, `public-data-routes#PDR6`, `public-data-routes#PDR8`, `register-personal-data#RPD2`, `register-personal-data#RPD3` | E42 | Each route behind recorded doubles with golden responses pinned by hash, admitted values byte-equal to the response; VIES never stored, NEN's login data refused; a person-naming field released only after its balancing test |
| E44 | W2 | S2: `deep-research-v2#DRV1`, `deep-research-v2#DRV2`, `deep-research-v2#DRV3`, `deep-research-v2#DRV4` | E42 | Typed inputs (value, unit, period, range, source, licence, as-of) extracted by code at F1 >= 0.90 on the labelled Czech set, accepted by a person; citation precision and recall in verify with a calibrated judge |
| E45 | W3 | S2: `deep-research-v2#DRV5`, `deep-research-v2#DRV6`, `deep-research-v2#DRV7`, `public-data-routes#PDR7` | E43, E44 | Credibility v2 from declared tables (a model's score refused), contradictions resolved by a person, as-of research with each capture's own datetime; Sbírka listin statements extracted with review and the review's cost measured |
| E46 | W1 | S1/S2: `research-findings-stage#FND0`, `research-findings-stage#FND1`, `research-findings-stage#FND2` | E06 | The report outline's contract (structure, points, visuals, links) and its ADR record; the survey stages left out of new research studies and read-only on old ones; every number and claim a link resolved by code, an unresolved one unverified |
| E47 | W2 | S1/S2: `research-findings-stage#FND3`, `research-findings-stage#FND4`, `research-findings-stage#FND5`, `research-findings-stage#FND6`, `research-findings-stage#FND7`, `research-findings-stage#FND8` | E44, E46 | Findings, typed values, tables, graphs and process diagrams in the report outline, every cell and mark linked; the Lead proposes per change; stops closed by a person |
| E48 | W3 | S1/S2/S3: `research-findings-stage#FND9`, `research-findings-stage#FND10` | E20, E40, E47 | Zpráva written from the closed report outline only (no point it does not hold), every number and claim keeping its link; the research study's Sociomapa stage over the expert map |
| E49 | W3 | S4/S5: `quantitative-families#MKT2`, `quantitative-families#MKT4`, `quantitative-families#MKT5` | E36, E43, E44 | Top-down market sizing as a chain of typed public inputs, the weakest step printed; the market-sizing Deep Research purpose with queries from a person's focus; confirmed by the owner (ADR 0046 Q6, A10: "Top-down is enough") |
| E50 | W4 | S1/S2/S3: `research-findings-stage#FND11` | E48 | A fictional research study from brief to approved report through the report outline, every link resolving; zero paid calls |

**Parked by the freeze.** Rows E08, E13, E14, E29, E30, E31, E32, E33 and E34 are parked whole. Every
open chunk of a plan the master plan's §3.3 marks PARKED is parked. So are these chunks of plans that
stay core: `research-lead-workbench#17`, `research-lead-workbench#19`, `research-lead-workbench#20`, `research-lead-workbench#22`, `research-lead-workbench#38`, `research-lead-workbench#63`; `evidence-integrity#2`, `evidence-integrity#2b`, `evidence-integrity#2c`, `evidence-integrity#3`, `evidence-integrity#4`, `evidence-integrity#5c`, `evidence-integrity#8a`, `evidence-integrity#8b`, `evidence-integrity#9a`, `evidence-integrity#10`; `client-knowledge-lifecycle#K5`; `client-data-in-analysis#6`; `mvp-acceptance-harness#15`; `working-copy-edit-ops#WCE3b`, `working-copy-edit-ops#WCE3c`, `working-copy-edit-ops#WCE8`, `working-copy-edit-ops#WCE8b`, `working-copy-edit-ops#WCE10`, `working-copy-edit-ops#WCE14`; `lead-orchestration#LO27`; `input-interactions#3b3`, `input-interactions#5`; `report-delivery#RD10`; `study-files#RA1`; `production-environment#PE6`; `settings-redesign#F23`; `artifact-design#DSN10`.

A parked chunk keeps its text and its `[ ]`, and keeps whatever wave a table gives it, for the day it
returns. It no longer counts toward that wave's gate, and nothing waits on it. Where a row that is not
parked needs a parked row (E10 needs E08, E15 needs E14 and E29, E24 needs E30, E31 and E34), the
dependency is dropped: the consumer proceeds without it, and what the parked work built keeps running
on develop. E24 and E25, the final acceptance, are rewritten with the criteria by
`mvp-master-plan#MP17`.

**The critical path since the pivot:** E17 (W1) → E36 (W2) → E37 (W3) → E39 (W3), with E35 → E38
feeding the maps and E42 → E43/E44 → E45 feeding the models and the report outline. A methodology answer that
does not come moves the forecast. It never reduces scope silently.

## Every other open chunk of a core plan

The table above names the cross-plan predecessors. This one gives every remaining open chunk of the
plans in master §3.1 an explicit wave, so none is silently unscheduled: the wave of the development plan
where it says one, a child plan's own note, or "proposed here" where nothing did (a proposal, to be
confirmed by the plan's owner). **UNSCHEDULED** is also an assignment: the chunk is in no wave, is not
in the MVP by a decision on record, and needs a scope call from the plan's owner; it is never counted as
done or as dropped. `tools/master_check.py` fails when an open chunk of a core plan is in neither table. **A wave's gate passes only when every open chunk assigned to that wave in either table is ticked, or a disposition is recorded in its plan and in the acceptance record**; a chunk outside the predecessor graph is not thereby optional. A recorded `[-]` (dropped) chunk needs the owner's or the method owner's name.

| Chunk | Wave | Basis |
|---|---|---|
| `evidence-integrity#2` | W1 | development plan §3 |
| `lead-orchestration#LO9c` | W2 | cross-check G47: after LO9a, before LO9b (E18) |
| `segment-maps-and-drilldown#10` | W2 | cross-check G48, owner 2026-10-20: after 1 (E14); before `evidence-integrity#9b` and `artifact-chain-to-draft-report#CHN10` (OI-192) |
| `working-copy-edit-ops#WCE8b` | W1 | re-waved 2026-10-26 from W2 (cross-check G49: with WCE8, before `research-lead-workbench#17` (E26) is accepted on a map study): `artifact-questionnaire#QST5`'s per-item accept is W1 |
| `report-delivery#RD5a` | W2 | cross-check G50: before RD5 and RD7 |
| `client-data-in-analysis#3a` | W1 | cross-check G52: before 2a and 3 (E17); re-waved W3 → W1 with E17 by the pivot (ADR 0046) |
| `client-data-in-analysis#3b` | W1 | cross-check G52: with 3 (E17); re-waved W3 → W1 with E17 by the pivot (ADR 0046) |
| `client-data-in-analysis#2a` | W1 | cross-check G52: after 3a, before the contract is accepted; re-waved W3 → W1 with E17 by the pivot (ADR 0046) |
| `working-copy-edit-ops#WCE13` | W1 | cross-check G53, owner 2026-10-20: with `research-lead-workbench#17` (E26) |
| `run-qc-and-checkpoint#RQC11` | W1 | cross-check G53: after WCE13, with RQC0 (E08) |
| `evidence-integrity#10` | W2 | cross-check G53: after RQC11 |
| `segment-maps-and-drilldown#9` | W2 | cross-check G54: before `report-delivery#RD4` (E15) |
| `system-prompts-settings#14` | W1 | cross-check G55, owner 2026-10-20: with the stage buttons' removal (E26) |
| `evidence-integrity#3` | W1 | development plan §3 |
| `evidence-integrity#4` | W3 | development plan §3 |
| `evidence-integrity#5` | W0 | development plan §3 |
| `sociomap-formula-corrections#I2` | W2 | development plan §3 (I0-I5) |
| `sociomap-formula-corrections#I4` | W2 | development plan §3 (I0-I5) |
| `sociomap-formula-corrections#I5` | W2 | development plan §3 (I0-I5) |
| `sociomap-formula-corrections#4d` | W2 | development plan §3 |
| `segment-maps-and-drilldown#0` | W1 | method-owner decisions (`MVPQ-03`); blocks W2 numerical behavior (E13) |
| `segment-maps-and-drilldown#2` | W2 | development plan §3 (1-6) |
| `segment-maps-and-drilldown#3` | W2 | development plan §3 (1-6); AC-09 says "optionally clustered" |
| `segment-maps-and-drilldown#4` | W2 | development plan §3 (1-6) |
| `segment-maps-and-drilldown#6` | W2 | development plan §3 (1-6): the respondent drill-down AC-09 requires |
| `segment-maps-and-drilldown#7` | W2 | proposed here: needs the W1 `ResultsContext` (`lead-orchestration#LO8`) |
| `segment-maps-and-drilldown#8` | W2 | development plan §3, with `research-lead-workbench#20` |
| `audience-catalogue-cpu#4` | W0 | development plan §3 |
| `complete-study-report#B6` | W0 | development plan §3 |
| `deep-research-web-search#38` | W4 | development plan §3 |
| `client-budget#CB5` | W1 | development plan §3 |
| `client-knowledge-lifecycle#K2` | W1 | umbrella: ticks when K2e and K2f do |
| `client-knowledge-lifecycle#K2e` | W1 | development plan §3 |
| `client-knowledge-lifecycle#K2f` | W1 | development plan §3 |
| `client-knowledge-lifecycle#K6` | W3 | development plan §3 |
| `client-knowledge-lifecycle#K7` | POST | the Simulation extension of the consumer proof; the MVP subset is K7a (E24) |
| `client-data-in-analysis#1` | W1 | development plan §3 (0-9); re-waved W3 → W1 with E17 by the pivot (ADR 0046) |
| `client-data-in-analysis#4` | W3 | development plan §3 (policy first: `MVPQ-05`) |
| `client-data-in-analysis#6` | PARKED | a client's own survey Sociomap through the survey engine: parked with the survey lane (ADR 0046); was W3 |
| `client-data-in-analysis#7` | W3 | development plan §3 (0-9) |
| `research-integrity-report#5` | W1 | proposed here: a USD 0 run on the existing fictional run, needs a deploy |
| `research-integrity-report#6` | W3 | development plan §3 (6-8) |
| `research-integrity-report#7` | W3 | development plan §3 (6-8) |
| `research-integrity-report#8` | W3 | development plan §3 (6-8) |
| `two-roles-human-ai-gates#5b` | W2 | umbrella: ticks when 5b.4 does |
| `two-roles-human-ai-gates#5b.4` | W2 | built by `report-delivery#RD2` to `#RD4` (E15); the development plan lists it in W2 and again in W3, and W2 governs |
| `develop-spend-attribution#1` | W0 | development plan §3, after 5a |
| `develop-spend-attribution#2` | W0 | development plan §3, after 5a |
| `develop-spend-attribution#3` | W5 | development plan §3 |
| `develop-spend-attribution#4` | W5 | development plan §3 |
| `mvp-acceptance-harness#2` | W0 | development plan §3 |
| `mvp-acceptance-harness#8` | W0 | development plan §3 |
| `lead-orchestration#LO12a` | W0 | development plan §3: the stage error says who can fix it, as static copy that reads no route |
| `lead-orchestration#LO14` | W1 | development plan §3 (Exit I-1) |
| `run-qc-and-checkpoint#RQC6` | W1 | development plan §3 |
| `run-qc-and-checkpoint#RQC8` | W1 | development plan §3 |
| `report-delivery#RD2` | W2 | proposed here: the reader the approvals RD3 and RD4 need |
| `report-delivery#RD7` | W3 | proposed here: with the evidence audit (RD0) |
| `report-delivery#RD8` | W2 | proposed here: the producer rule precedes the first approvals |
| `study-data-lifecycle#SDL2` | W4 | proposed here: before SDL3 and SDL5 |
| `study-data-lifecycle#SDL3` | W4 | proposed here: before SDL5 |
| `study-data-lifecycle#SDL4` | W4 | proposed here |
| `production-environment#PE0` | W0 | proposed here: the ADR precedes PE1 |
| `production-environment#PE1a` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE1b` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE1c` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE1d` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE1e` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE1f` | W1 | development plan §3 (production applied); PE1 split into PE1a-PE1f by its plan |
| `production-environment#PE2` | W1 | development plan §3 |
| `production-environment#PE3` | W0 | proposed here: precedes PE1 apply |
| `production-environment#PE4` | W1 | proposed here |
| `production-environment#PE5` | W3 | proposed here: before a release candidate |
| `production-environment#PE6` | PARKED | population provisioning in production: the frozen survey lane is not provisioned in production (ADR 0046 decision 2, proposed); was W3 |
| `signed-off-sociomap-method#8` | W1 | scope freeze, D-13 and Q1: `-5` the only method of new runs, merged when built; before E13 |
| `signed-off-sociomap-method#9` | W2 | scope freeze, D-13: the report draws `-5`; before E15 |
| `signed-off-sociomap-method#10` | W1 | scope freeze, D-14 and Q4: the Metodik mark gates storing and activating |
| `signed-off-sociomap-method#11` | W2 | scope freeze, Q8: Metodika's comparison shows all of `-5`'s outputs; after 8 |
| `lead-orchestration#LO9d` | W2 | scope freeze, Q12: after LO9a and `working-copy-edit-ops#WCE7a`, `working-copy-edit-ops#WCE7b`, `working-copy-edit-ops#WCE7c` |
| `lead-orchestration#LO19` | W2 | scope freeze, Q5: the study's context file; after LO8 and `working-copy-edit-ops#WCE4` |
| `lead-orchestration#LO20` | W3 | scope freeze, Q6: Hledat na webu; after `deep-research-web-search#56`; an ADR first |
| `lead-orchestration#LO21` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `lead-orchestration#LO21a` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `lead-orchestration#LO21b` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `lead-orchestration#LO21c` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `lead-orchestration#LO21d` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `lead-orchestration#LO21e` | W2 | CARD-1 (2026-10-22): after `lead-orchestration#LO4` (E10, W1), whose card LO21e extends; the plan states no wave (inferred, coordinator 25 Oct; registered 2026-10-25) |
| `research-lead-workbench#35` | W1 | the stage navigator of the frame `research-lead-workbench#15` (E26) (registered 2026-10-25) |
| `working-copy-edit-ops#WCE7d2` | W1 | with `working-copy-edit-ops#WCE7a` to `#WCE7c` (E26); WCE7d1 landed (registered 2026-10-25) |
| `run-qc-and-checkpoint#RQC7c` | W1 | its parent `run-qc-and-checkpoint#RQC7` (E08) (registered 2026-10-25) |
| `deep-research-web-search#56` | W3 | scope freeze, Q6: the Lead's quick lookup through RetrievalGate |
| `research-lead-workbench#32` | W3 | scope freeze, Q5 and Q6: with `lead-orchestration#LO19` and `#LO20` |
| `deep-research-web-search#51a` | W1 | cross-check G67: with E12 |
| `lead-orchestration#LO5a` | W1 | scope freeze, D-12: with `research-lead-workbench#26f` (E26) and E12 |
| `lead-orchestration#LO5a.1` | W1 | lead deep research plan (2026-10-21, Q44-Q46): the Lead's Deep Research requests and layers; with E26 |
| `lead-orchestration#LO5a.2` | W1 | lead deep research plan: a Lead card starts Deep Research on the server; after `lead-orchestration#LO10` and `deep-research-web-search#55` (E12) |
| `lead-orchestration#LO5a.3` | W1 | lead deep research plan: typed Deep Research starts; after `lead-orchestration#LO5` (E10; landed on the server, #574) and DRL-0 (`deep-research-web-search#55`, landed in #555); still waits for `lead-orchestration#LO5a.1` |
| `lead-orchestration#LO5a.4` | W1 | lead deep research plan (Q47): Deep Research plan-step kinds; after `lead-orchestration#LO3`, `#LO4` and `#LO17` |
| `research-lead-workbench#7b` | W1 | lead deep research plan: Design Research proposal review (F-DRL-1); with `research-lead-workbench#7` (E26) |
| `research-lead-workbench#12a` | W1 | lead deep research plan: Deep Research on recorded web in the UI workbench (F-DRL-6); with `research-lead-workbench#12` (E26) |
| `research-lead-workbench#23b` | W1 | lead deep research plan: Deep Research request and running cards; after #550 (chunk 23 brought forward) |
| `research-lead-workbench#23c` | W1 | lead deep research plan: the finished Deep Research card; after 23b |
| `research-lead-workbench#26f.1` | W1 | lead deep research plan (Q48): the Deep Research half of 26f; after 23b and `lead-orchestration#LO5a.3` |
| `lead-orchestration#LO12c` | W1 | scope freeze, D-09: after LO12b (E12) |
| `lead-orchestration#LO17` | W1 | scope freeze, D-18: after LO4 (E10) |
| `lead-orchestration#LO18` | W3 | scope freeze, D-39: after LO6; an ADR 0026 amendment in its PR |
| `research-lead-workbench#29` | W2 | scope freeze, D-38 |
| `research-lead-workbench#30` | W3 | scope freeze, D-39: with `lead-orchestration#LO18` |
| `research-lead-workbench#31` | W3 | scope freeze, D-41: with `report-delivery#RD12` |
| `report-delivery#RD11` | W3 | MVP-26, chunk missing until the scope freeze: after RD0 |
| `report-delivery#RD0b` | W3 | with `report-delivery#RD11`, as the plan says (registered 2026-10-25) |
| `report-delivery#RD12` | W3 | scope freeze, D-41: after RD0 |
| `segment-maps-and-drilldown#11` | W3 | scope freeze, D-42: after 8 and `research-lead-workbench#20` (E15) |
| `working-copy-edit-ops#WCE14` | W2 | scope freeze, D-45 |
| `run-qc-and-checkpoint#RQC12` | W1 | cross-check G78 |
| `run-qc-and-checkpoint#RQC13` | W2 | scope freeze, D-45: after WCE14 |
| `mvp-acceptance-harness#16` | W3 | cross-check G65: after `system-prompts-settings#7` |
| `mvp-acceptance-harness#18` | W4 | scope freeze, D-48: the budget values are open in the baseline |
| `client-knowledge-lifecycle#K9` | W3 | scope freeze, D-47 |
| `client-knowledge-lifecycle#K10` | W3 | scope freeze, D-47 |
| `client-knowledge-lifecycle#K11` | W1 | scope freeze, D-17: with `deep-research-web-search#53` and `lead-orchestration#LO1`; I15 |
| `client-knowledge-lifecycle#K12` | W1 | MVP-31, chunk missing until the scope freeze |
| `develop-spend-attribution#6` | W3 | scope freeze, D-47: after 5b |
| `develop-spend-attribution#7` | W3 | owner, Q40 (2026-10-21): per-researcher spend; after `lead-orchestration#LO1`'s wallet holds, with chunk 6; its actor columns are migration M13; landed in #583 (migration `568761e1c719`, M13) |
| `production-environment#PE10` | W1 | scope freeze, D-22: before the first production sign-in |
| `production-environment#PE11` | W4 | scope freeze, D-23: before the release candidate |
| `production-environment#PE12` | W1 | OI-35 (a), the owner 2026-10-25: before the first production sign-in |
| `two-roles-human-ai-gates#8` | W2 | scope freeze, D-27 |
| `study-data-lifecycle#SDL4b` | W4 | scope freeze, D-29: with SDL3 |
| `architecture-enforcement#12` | W3 | scope freeze, D-24 (a SUPPORT plan) |
| `client-data-in-analysis#10` | W1 | scope freeze, D-37, its place moved to the Data step by the walkthrough (ADR 0046 W6): with 2 and 2a (E17); re-waved W3 → W1 with E17 by the pivot (ADR 0046) |
| `analysis-frameworks#AF0` | W1 | the catalogue and the sourced-point type before any picker or chapter; added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF1` | W2 | after AF0 and the Lead's per-change accept (`lead-orchestration`); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF2` | W2 | after AF0; the prototype board Z4; added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF3` | W2 | after AF2 and `deep-research-v2#DRV0` (E42); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF4` | W3 | after AF2 and the model platform (E36); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF5` | W3 | after AF2 and `situation-reports#EX1` (E40); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF6` | W2 | with `research-findings-stage#FND2` (E46); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF7` | W3 | after the model platform (E36) and the data contracts (E17); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF8` | W3 | ownership structure after `register-personal-data#RPD2` (E43); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF9` | W4 | with `research-findings-stage#FND11` (E50); added 2026-11-02 (the owner's frameworks in Zadání) |
| `analysis-frameworks#AF10` | POST | after the MVP (the owner, 2 Nov: portfolio frameworks "later"); added 2026-11-02 (the owner's frameworks in Zadání) |
| `client-data-in-analysis#11` | W2 | after 2 (E17); numbers from a client's documents, checked on their page; the owner's walkthrough, 2 Nov (ADR 0046 W7) |
| `client-data-in-analysis#12` | W3 | after 4 and the methodology owner's register entry; the owner's walkthrough, 2 Nov (ADR 0046 W8) |
| `decision-brief#DB0` | W1 | the business Zadání's contract before any stage screen; the owner's walkthrough, 2 Nov (ADR 0046 W1) |
| `decision-brief#DB1` | W2 | after DB0 and `study-files#SF6`; the owner's walkthrough, 2 Nov (ADR 0046 W1) |
| `decision-brief#DB2` | W2 | after DB0 and the Lead's per-change accept (`lead-orchestration`); the owner's walkthrough, 2 Nov (ADR 0046 W2, W3) |
| `decision-brief#DB3` | W2 | after DB0, with `cost-model-study#CR7`; the owner's walkthrough, 2 Nov (ADR 0046 W4) |
| `decision-brief#DB4` | W2 | after DB3; the owner's walkthrough, 2 Nov (ADR 0046 W1) |
| `decision-brief#DB5` | W2 | after DB4 and the data contracts (E17); the owner's walkthrough, 2 Nov (ADR 0046 W1) |
| `decision-brief#DB6` | W3 | after DB5; the owner's walkthrough, 2 Nov (ADR 0046 W1) |
| `legal-context#LGL0` | W1 | scope and disclaimer with counsel before any legal point; the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `legal-context#LGL1` | W2 | with the public data routes (E43); the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `legal-context#LGL2` | W2 | after LGL1; the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `legal-context#LGL3` | W3 | after LGL2 and the model platform (E36); the owner's walkthrough, 2 Nov (ADR 0046 W18, W19) |
| `legal-context#LGL4` | W3 | after LGL2 and `deep-research-v2#DRV7`; the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `legal-context#LGL5` | W3 | after LGL2 and `research-findings-stage#FND2` (E46); the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `legal-context#LGL6` | W4 | after LGL3-LGL5; the owner's walkthrough, 2 Nov (ADR 0046 W19) |
| `research-findings-stage#FND12` | W3 | after FND8 (E47); the shared review; the owner's walkthrough, 2 Nov (ADR 0046 W26) |
| `diagrams#DG0` | W1 | the spike and the licences, before any dependency is added; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG1` | W1 | after DG0; before `research-findings-stage#FND4` to `#FND6` (E47); added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG2` | W2 | after DG1; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG3` | W2 | after DG2; with `research-findings-stage#FND4` and `#FND5` (E47); added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG4` | W2 | after DG2; with `research-findings-stage#FND6` (E47); added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG5` | W2 | after DG2; with `analysis-frameworks#AF6`; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG6` | W2 | after DG1; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG7` | W2 | after DG1 and the Lead's edit vocabulary (`working-copy-edit-ops`); added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG8` | W3 | after DG3 to DG6; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG9` | W3 | after DG2; with `research-findings-stage#FND9` (E48); added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG10` | W3 | after DG3 to DG5; added 2026-11-02 (the owner's diagrams for the Lead) |
| `diagrams#DG11` | POST | after the MVP: ArchiMate, value stream and customer journey maps; added 2026-11-02 (the owner's diagrams for the Lead) |
| `research-lead-workbench#33` | W1 | owner, page Q19: the editor spike before LO19 and RD6 build their surface |
| `deep-research-web-search#57` | W2 | owner determination 2026-10-20, page Q20: with chunk 53 (E12) |
| `deep-research-web-search#57a` | W2 | owner, page Q22: with chunk 57 (E12) |
| `deep-research-web-search#58` | W2 | owner, page Q23: with chunk 57 |
| `input-interactions#0` | W0 | done by #528's merge (the audit, standard and plan); its owner ticks it |
| `input-interactions#1` | W1 | the shared primitives before the artifact bodies (E26: `research-lead-workbench#14`-22) build on them |
| `input-interactions#2` | W1 | the owner's own example; with `client-workspace` C6 and C7; batched revisions (Q31) |
| `input-interactions#3b2` | W1 | the scale editor on chunk 1's primitives; 3b1 (the server side, IA-7) landed in #538 behind `AIA_AI_SCALE_LABELS_IN_PROMPT`, off: switching it on moves the respondent-system fingerprint, so before any holdout confirmation (`panel-grounded-respondents` 7f-7h) binds to one, on the methodology owner's wording rule |
| `input-interactions#3b3` | W2 | the scale labels switched on for respondents after the methodology owner's wording rule, with the moved fingerprint and develop evidence; before `panel-grounded-respondents` 7f-7h binds to a fingerprint |
| `input-interactions#3` | W2 | applied to the Questionnaire artifact (`research-lead-workbench#17`) |
| `input-interactions#4` | W2 | applied to the Brief and Design artifacts (`research-lead-workbench#18`) |
| `input-interactions#5` | W2 | with `research-lead-workbench#19` and `#22` |
| `input-interactions#6` | W2 | one SpendDialog: the card path's money prompts (`lead-orchestration#LO4`, `#LO10`) render through it; report approval a modal (Q33) |
| `input-interactions#7` | W2 | rename routes in the api-contract list; a client rename by any member under EDIT_CLIENT_PROFILE, audited (Q34) |
| `input-interactions#8` | W2 | with `client-knowledge-lifecycle#K11` (the wallet ceiling stepper) |
| `input-interactions#9` | W3 | after `system-prompts-settings` and `signed-off-sociomap-method#10` (the Metodik mark) |
| `input-interactions#10` | W4 | beside `mvp-acceptance-harness`'s journeys |
| `lead-conversation#LC0` | W0 | the owner accepts ADR 0041; nothing below is built before it |
| `lead-conversation#LC1` | W1 | the plan's own: with E10, after `lead-orchestration#LO7`'s first layer; no model call |
| `lead-conversation#LC2` | W1 | the plan's own: with E10, after `lead-orchestration#LO7`'s first layer; no model call |
| `lead-conversation#LC3` | W1 | the plan's own: with E10, after `lead-orchestration#LO7`'s first layer; no model call |
| `lead-conversation#LC5` | W1 | the plan's own: with E10, after `lead-orchestration#LO7`'s first layer; no model call |
| `lead-conversation#LC6` | W1 | the plan's own: with E10, after `lead-orchestration#LO7`'s first layer; no model call |
| `lead-conversation#LC4` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC7` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1; behind its own kill switch |
| `lead-conversation#LC7a` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC8` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC9` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC10` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC11` | W2 | the plan's own: with `lead-orchestration#LO19`, after LC1 |
| `lead-conversation#LC5b` | W2 | split from LC5 (#817, 2026-10-22): edit-as-replacement and requeue need LC10's `replaces_turn_id`, so it is in LC10's wave |
| `lead-identity#LI0` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI1` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI2` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI3` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI4` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI5` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI6` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-identity#LI7` | W3 | Nigel, 2026-10-25: core MVP, W3, after LC5b/LC10 |
| `lead-conversation#LC12` | W3 | the plan's own: with `lead-orchestration#LO18` |
| `lead-conversation#LC13` | W3 | the plan's own: with `lead-orchestration#LO18` |
| `lead-conversation#LC14` | POST | the plan's own: after the MVP |
| `lead-conversation#LC15` | POST | the plan's own: after the MVP |
| `lead-conversation#LC16` | POST | the plan's own: after the MVP |
| `lead-conversation#LC17` | POST | the plan's own: after the MVP |
| `lead-conversation#LC18` | POST | the plan's own: after the MVP |
| `client-knowledge-lifecycle#K4b` | W1 | with K4 (E09): the consumers read the frozen context behind a switch |
| `client-knowledge-lifecycle#K4c` | W1 | with K4b: the web's Použít v této studii |
| `sociomap-5-web#6` | W2 | the methodology owner's lane (#517); hosted by `research-lead-workbench#20` |
| `sociomap-5-web#7` | W2 | the methodology owner's lane; the report figure with `signed-off-sociomap-method#9` |
| `artifact-questionnaire#QST1` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST2` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST3` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST4` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST5` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST6` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST7` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST8` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-questionnaire#QST9` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#17` (E26) |
| `artifact-brief#BRF1` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-brief#BRF2` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-brief#BRF3` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-brief#BRF4` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-brief#BRF5` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-brief#BRF6` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN1` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26); landed in #577 |
| `artifact-design#DSN2` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN3` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN4` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN5` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN6` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN7` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-design#DSN8` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#18` (E26) |
| `artifact-sample#SMP1` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26); landed in #606 |
| `artifact-sample#SMP2` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-sample#SMP3` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-sample#SMP4` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-sample#SMP5` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26); landed in #603 |
| `artifact-sample#SMP6` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD1` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD2` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD3` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD4` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD5` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD6` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-fieldwork#FLD7` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26); landed in #614 |
| `artifact-fieldwork#FLD8` | W1 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#19` (E26) |
| `artifact-results#RES1` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-results#RES2` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-results#RES3` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-results#RES4b` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15); RES4 split, RES4a landed (2026-10-25) |
| `artifact-results#RES5b` | W3 | artifact plans: the coded counts, after `assumptions-and-open-answer-coding#AOC8` (RES5a landed) |
| `artifact-results#RES8` | W2 | the per-question CSV/XLSX export, moved from `report-delivery#RD12` by the coordinator (2026-10-21); umbrella `research-lead-workbench#20` (E15) |
| `artifact-results#RES6` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-results#RES7b` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15); RES7 split, RES7a landed (2026-10-25) |
| `artifact-sociomap#SOC1` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15); landed in #601 |
| `artifact-sociomap#SOC2` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC3` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC4` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC5` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC6` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC7` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-sociomap#SOC8` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#20` (E15) |
| `artifact-audience#AUD1` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-audience#AUD2` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-audience#AUD3` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-audience#AUD4` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-audience#AUD5` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-audience#AUD6` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM1` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM2` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM3` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM4` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM5` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-dimensions#DIM6` | W2 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#22` (E15) |
| `artifact-analysis#ANL1` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20); landed in #605 |
| `artifact-analysis#ANL2` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20); landed in #575 |
| `artifact-analysis#ANL3` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-analysis#ANL4` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-analysis#ANL5` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-analysis#ANL6` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-analysis#ANL7` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-analysis#ANL8` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT1` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20); landed in #617 |
| `artifact-report#RPT2` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20); landed in #617 |
| `artifact-report#RPT3` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT4` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT5` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT6` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT7` | W3 | artifact plans (#560, 2026-10-21): umbrella `research-lead-workbench#21` (E20) |
| `artifact-report#RPT8` | W3 | umbrella `research-lead-workbench#21` (E20), the artifact plan's wave (registered 2026-10-25) |
| `artifact-report#RPT8a` | W3 | umbrella `research-lead-workbench#21` (E20), the artifact plan's wave (registered 2026-10-25) |
| `artifact-report#RPT8e` | W3 | umbrella `research-lead-workbench#21` (E20), the artifact plan's wave (registered 2026-10-25) |
| `artifact-report#RPT9` | W3 | umbrella `research-lead-workbench#21` (E20), the artifact plan's wave (registered 2026-10-25) |
| `artifact-report#RPT10` | W3 | umbrella `research-lead-workbench#21` (E20), the artifact plan's wave (registered 2026-10-25) |
| `artifact-chain-to-draft-report#CHN1` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20); landed in #621 |
| `artifact-chain-to-draft-report#CHN2` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20) |
| `artifact-chain-to-draft-report#CHN3` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20) |
| `artifact-chain-to-draft-report#CHN4` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20) |
| `artifact-chain-to-draft-report#CHN5` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20); ticked in #621 |
| `artifact-chain-to-draft-report#CHN6` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20) |
| `artifact-chain-to-draft-report#CHN7` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20); ticked in #621 |
| `artifact-chain-to-draft-report#CHN8` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20) |
| `artifact-chain-to-draft-report#CHN9` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20); ticked in #621 |
| `artifact-chain-to-draft-report#CHN9b` | W3 | split from CHN9 (#589): the run's QC warnings in the methodology chapter, after `evidence-integrity#3` |
| `artifact-chain-to-draft-report#CHN10` | W3 | artifact plans (#560): a hand-off into the internal draft, with `research-lead-workbench#21` (E20); after `segment-maps-and-drilldown#10` (OI-192): once the refusal lands, the Segments chapter needs an admitted producer |
| `artifact-chain-to-draft-report#CHN11a` | W4 | artifact plans (#560): before CHN11 |
| `artifact-chain-to-draft-report#CHN11` | W4 | artifact plans (#560): the chain's acceptance journey, after CHN2-CHN10 and every artifact plan |
| `artifact-chain-to-draft-report#CHN12` | W4 | artifact plans (#560): the chain's acceptance journey, after CHN2-CHN10 and every artifact plan |
| `lead-client-knowledge#LK0` | W1 | owner Q60 (2026-10-21): the licence determination, a live defect (every Lead turn refused for a client with a dataset, artifact or finding); its own fix PR |
| `lead-client-knowledge#LK1` | W2 | owner Q59: the knowledge index; ADR 0042 (Proposed) with it; with `lead-conversation#LC1`'s layer table |
| `lead-client-knowledge#LK2` | W2 | after LK1: the index frozen at enqueue |
| `lead-client-knowledge#LK3` | W2 | after LK2, with `lead-conversation#LC4`'s budgets: the read in the closed contract inside 96 KB |
| `lead-client-knowledge#LK4` | W2 | after LK3: the read round behind `AIA_AI_RESEARCH_LEAD_KNOWLEDGE_READS`, off; cost and latency measured |
| `lead-client-knowledge#LK5` | W2 | owner Q62: a dataset read as its preview; after LK0 and LK4 |
| `lead-client-knowledge#LK6` | W2 | after LK4: what the Lead read, in the API and on screen |
| `lead-client-knowledge#LK7` | W3 | after LK4-LK6 and the measurement: switched on for develop |
| `research-lead-workbench#24` | POST | development plan D16: after the MVP |
| `research-lead-workbench#25` | POST | development plan D16: after the MVP |
| `research-lead-workbench#36` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh X1 + vzorek H1, built once |
| `research-lead-workbench#37` | W1 | the research build spec (2026-10-26, research chunk register): spec sber F7 |
| `research-lead-workbench#38` | W2 | the research build spec (2026-10-26, research chunk register): spec szz S5 |
| `research-lead-workbench#39` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-1 |
| `research-lead-workbench#40` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-2 |
| `research-lead-workbench#41` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-3 |
| `research-lead-workbench#42` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-6 |
| `research-lead-workbench#43` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-8 |
| `research-lead-workbench#44` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-9 |
| `research-lead-workbench#45` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-10 |
| `research-lead-workbench#46` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-11 |
| `research-lead-workbench#47` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-12 |
| `research-lead-workbench#48` | W3 | the research build spec (2026-10-26, research chunk register): spec lead LP-13 |
| `research-lead-workbench#49` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-15 |
| `research-lead-workbench#50` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-16 |
| `research-lead-workbench#51` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-17 |
| `research-lead-workbench#52` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-20 (was LP-18; corrected 2026-10-27) |
| `deep-research-web-search#59` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-14, lead B9 |
| `system-prompts-settings#15` | W1 | Nigel, 2026-10-26 (`prototype-build.md`) |
| `system-prompts-settings#16` | W1 | Nigel, 2026-10-26 (`prototype-build.md`) |
| `lead-orchestration#LO23` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-4, lead B1, szz A6 |
| `lead-orchestration#LO24` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-5, lead B2 |
| `lead-orchestration#LO25` | W1 | the research build spec (2026-10-26, research chunk register): spec lead LP-7, lead B3 |
| `lead-orchestration#LO18a` | W1 | Nigel, 26 Oct: any document to the Lead on any stage (D-a: the client's source) |
| `lead-orchestration#LO18b` | W1 | Nigel, 26 Oct: a questionnaire table as a no-model proposal; with QST12 |
| `lead-orchestration#LO18c` | W2 | the Lead worker's LO18 split, 26 Oct |
| `lead-orchestration#LO18d` | W2 | with lead-client-knowledge LK3 (ADR 0041 A3) |
| `lead-orchestration#LO27` | W1 | Nigel, 26 Oct (the Lead drafts the questionnaire without a file) |
| `artifact-questionnaire#QST12` | W1 | Nigel, 26 Oct: one editor, with LO18b in one PR or after it |
| `artifact-questionnaire#QST13` | W1 | Nigel, 26 Oct ("All verified findings"): for LO27 |
| `lead-conversation#LC20` | W2 | the research build spec (2026-10-26, research chunk register): spec lead LP-19 |
| `lead-identity#LI8` | W3 | Nigel, 2026-10-26 (`prototype-build.md`) |
| `lead-identity#LI9` | W3 | Nigel, 2026-10-26 (`prototype-build.md`) |
| `artifact-questionnaire#QST10` | W2 | the research build spec (2026-10-26, research chunk register): spec navrh D6 + Q8 |
| `artifact-questionnaire#QST11` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh Q5 |
| `artifact-brief#BRF7` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh B9, OQ18 (was cited B6; corrected 2026-10-27) |
| `artifact-design#DSN2b` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D3 |
| `artifact-design#DSN3c` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D1 |
| `artifact-design#DSN9` | W2 | the research build spec (2026-10-26, research chunk register): spec navrh B4 |
| `artifact-design#DSN10` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D2 |
| `artifact-design#DSN11` | W2 | the research build spec (2026-10-26, research chunk register): spec navrh D4 |
| `artifact-design#DSN12` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D5 |
| `artifact-design#DSN12b` | W2 | the research build spec (2026-10-26, research chunk register): spec navrh D5 |
| `artifact-design#DSN13` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D7 |
| `artifact-design#DSN14` | W1 | the research build spec (2026-10-26, research chunk register): spec navrh D8 |
| `artifact-sample#SMP2b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V6 |
| `artifact-sample#SMP3b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V4 |
| `artifact-sample#SMP4b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V5 |
| `artifact-sample#SMP5b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V7 |
| `artifact-sample#SMP10` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V5, OQ3 |
| `artifact-sample#SMP6b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V8 |
| `artifact-sample#SMP7` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V1 |
| `artifact-sample#SMP8` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V2 |
| `artifact-sample#SMP9` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek V3 |
| `artifact-fieldwork#FLD2b` | W1 | the research build spec (2026-10-26, research chunk register): spec sber F6 |
| `artifact-fieldwork#FLD2c` | W1 | the research build spec (2026-10-26, research chunk register): spec sber P2 |
| `artifact-fieldwork#FLD4e` | W1 | the research build spec (2026-10-26, research chunk register): spec sber P1 |
| `artifact-fieldwork#FLD8b` | W1 | the research build spec (2026-10-26, research chunk register): spec sber D6 |
| `artifact-fieldwork#FLD9` | W1 | the research build spec (2026-10-26, research chunk register): spec sber F1 + P6 |
| `artifact-fieldwork#FLD10` | W1 | the research build spec (2026-10-26, research chunk register): spec sber P3 / G2, lead B4 |
| `artifact-fieldwork#FLD11` | W1 | the research build spec (2026-10-26, research chunk register): spec sber P5 |
| `artifact-results#RES4c` | W2 | the research build spec (2026-10-26, research chunk register): spec sber V2 |
| `artifact-results#RES9` | W2 | the research build spec (2026-10-26, research chunk register): spec sber V1 |
| `artifact-results#RES10` | W2 | the research build spec (2026-10-26, research chunk register): spec sber V4 |
| `artifact-sociomap#SOC11b` | W2 | the research build spec (2026-10-26, research chunk register): spec szz S1 |
| `artifact-sociomap#SOC14` | W2 | the research build spec (2026-10-26, research chunk register): spec szz S2 |
| `artifact-audience#AUD7` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek A2 |
| `artifact-audience#AUD8` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek A4 |
| `artifact-audience#AUD9` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek A5 |
| `artifact-audience#AUD10` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek A6 |
| `artifact-audience#AUD11` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek A7 |
| `artifact-dimensions#DIM3b` | W1 | the research build spec (2026-10-26, research chunk register): spec vzorek D1 |
| `artifact-dimensions#DIM7` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek D3 |
| `artifact-dimensions#DIM8` | W2 | the research build spec (2026-10-26, research chunk register): spec vzorek D6 |
| `artifact-analysis#ANL2b` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A3 |
| `artifact-analysis#ANL3b` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A4 |
| `artifact-analysis#ANL9` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A1 |
| `artifact-analysis#ANL10` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A2 |
| `artifact-analysis#ANL11` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A7 |
| `artifact-analysis#ANL12` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A8 |
| `artifact-report#RPT3c` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z2 |
| `artifact-report#RPT3d` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z4 |
| `artifact-report#RPT8b.1` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z6 |
| `artifact-report#RPT8c.1` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z5 |
| `artifact-report#RPT8d.1` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z7 |
| `artifact-report#RPT11` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z1 |
| `artifact-report#RPT12` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z3 |
| `artifact-report#RPT13` | W3 | the research build spec (2026-10-26, research chunk register): spec szz Z8, OQ10 |
| `artifact-report#RPT14` | W3 | the research build spec (2026-10-26, research chunk register): spec szz T5 |
| `artifact-report#RPT15` | W3 | the research build spec (2026-10-26, research chunk register): spec szz T7 |
| `artifact-chain-to-draft-report#CHN13` | W3 | the research build spec (2026-10-26, research chunk register): spec szz A9 |
| `run-qc-and-checkpoint#RQC7d` | W2 | the research build spec (2026-10-26, research chunk register): spec sber D5 |
| `settings-redesign#F8b` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F9` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F10` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F11` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F12` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F12a` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F12b` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F14` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F15` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F16` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F17` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F18` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F19` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F20` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F21` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `settings-redesign#F22` | W1 | proposed 2026-10-26 (`prototype-build` step 2-3, lane B): `settings-redesign` proposed core, every open chunk W1; Nigel may change it |
| `prototype-build#PB1` | W0 | `prototype-build` (Nigel's order, 2026-10-26): the step's chunks are listed in the plan; ticks when they are |
| `prototype-build#PB2` | W1 | `prototype-build` (Nigel's order, 2026-10-26): the step's chunks are listed in the plan; ticks when they are |
| `prototype-build#PB3` | W1 | `prototype-build` (Nigel's order, 2026-10-26): the step's chunks are listed in the plan; ticks when they are |
| `prototype-build#PB4` | W2 | `prototype-build` (Nigel's order, 2026-10-26): the step's chunks are listed in the plan; ticks when they are |
| `prototype-build#PB5` | W3 | `prototype-build` (Nigel's order, 2026-10-26): the step's chunks are listed in the plan; ticks when they are |
| `prototype-build#PB6` | W1 | Nigel, 26 Oct ~01:52 UTC: data class gates out of the MVP (advisory in the MVP deployments) |
| `prototype-build#PBA1` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA2` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA3` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA4` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA5` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA6` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `prototype-build#PBA7` | W1 | `prototype-build` (Nigel's order, 2026-10-26): lane A, "the second account" |
| `research-lead-workbench#23` | W1 | re-waved 2026-10-26 from W4 (E22): the research build spec's job and run cards (`research-lead-workbench#37`, `#45`) stand on it (research chunk register §6.4; `prototype-build.md`) |
| `system-prompts-settings#17` | W1 | ADR 0020 Q2 (a), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): "fix the stale reason word at once"; chunks 7 and 13 stay the named follow-ups (E19) |
| `deep-research-web-search#60` | W1 | ADR 0022 Q1 (b), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): "Remove the test policies" |
| `deep-research-web-search#61` | W1 | ADR 0022 Q2 (b), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): "Remove the setting" (OI-158); takes `budgets.run_limit.*` off the live-readiness list before chunk 1's sign-off approves it |
| `client-knowledge-lifecycle#K13` | W1 | REV-5B-KNOWLEDGE (a), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): one `ai_proposal` ledger row per accept of an AI knowledge proposal, as `two-roles-human-ai-gates#5b.3` does for design proposals |
| `report-delivery#RD13` | W2 | ADR 0024 Q6 (a), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): the print grade follows the row's origin (OI-103); before RD3's first client-report approval (E15) |
| `study-deletion#SD1` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD2` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD3` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD4` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD5` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core; `study-data-lifecycle#SDL3`'s study half (SDL3's client half is SB5, #850) |
| `study-deletion#SD6` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD7` | W1 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core; REV-SD-F1-NOW (a), the product owner, Decision Review 2026-10-26 (relayed by the PM coordinator): "Yes, a small fix PR now": the client half (OI-232) as its own PR ahead of the plan; the study half with SD5 |
| `study-deletion#SD8` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD9` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD10` | W3 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core |
| `study-deletion#SD11` | W4 | proposed (planning, 26 Oct): all SD questions answered; `study-deletion` proposed core; beside `study-data-lifecycle#SDL6` (E23, W4) |
| `study-files#SF1` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF2` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF3` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF4` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF5` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF6` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF7` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF8` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#RA1` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#RA2` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#RA3` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#RA4` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF9` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF10` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF11` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `study-files#SF12` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): folders and filing; wave proposed here |
| `client-pages-redesign#CPR1` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR2` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR3` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR4` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR5` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR6` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR7` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR8` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR9` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR10` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR11` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR12` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR13` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR14` | W1 | Nigel, 27 Oct 2026 (PM coordinator's chat): remove Projektová paměť; its search and reuse fold into Výzkumy (CPR9); wave proposed here |
| `client-pages-redesign#CPR15` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR16` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR17` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR18` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR19` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client pages redesign (canvas v5); wave proposed here |
| `client-pages-redesign#CPR20` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the client canvas v7's defect (a contact removed with no undo); wave proposed here |
| `client-pages-redesign#CPR21` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the visual base Petrol core v4 (the design-system session's canvas v10) into tokens.json, a separate later chunk; wave proposed here |
| `client-pages-redesign#CPR22` | W2 | Nigel, 27 Oct 2026, Q3 (the Klienti canvas session, relayed by the PM coordinator): deleting a knowledge item, the screens; after K19 |
| `client-knowledge-lifecycle#K19` | W2 | Nigel, 27 Oct 2026, Q3: deleting a knowledge item for good, the route; before `study-files#SF2` uses it |
| `research-lead-workbench#53` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (Q44); wave proposed here |
| `research-lead-workbench#54` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (run card cancel); wave proposed here |
| `research-lead-workbench#55` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (folded card rows); wave proposed here |
| `research-lead-workbench#56` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (the Přidat tab); wave proposed here |
| `research-lead-workbench#57` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (Kam); wave proposed here |
| `research-lead-workbench#58` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the Lead's smaller gaps (B3, an operator and infrastructure chunk); wave proposed here |
| `research-lead-workbench#59` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (a price before approval on every paid card); wave proposed here |
| `research-lead-workbench#60` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (Vrátit until the next change); wave proposed here |
| `research-lead-workbench#61` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (reused-run spend); wave proposed here |
| `research-lead-workbench#62` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): MVP: Přehled fází, a V2 element checked against v73 first; wave proposed here |
| `research-lead-workbench#63` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): MVP: the fictional-data chip, a V2 element checked against v73 first; wave proposed here |
| `research-lead-workbench#64` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (revision diff); wave proposed here |
| `research-lead-workbench#65` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (the cost of re-running before an edit); wave proposed here |
| `lead-orchestration#LO28` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (Deep Research cards priced); wave proposed here |
| `lead-orchestration#LO29` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (re-ask when the ceiling grows); wave proposed here |
| `lead-orchestration#LO30` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (reused-run spend); wave proposed here |
| `working-copy-edit-ops#WCE15` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (undo an accepted proposal); wave proposed here |
| `working-copy-edit-ops#WCE16` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (undo a dismissed Lead edit); wave proposed here |
| `working-copy-edit-ops#WCE17` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (the cost of re-running before an edit); wave proposed here |
| `working-copy-edit-ops#WCE18` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (revision diff); wave proposed here |
| `client-knowledge-lifecycle#K14` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (knowledge review); wave proposed here |
| `client-knowledge-lifecycle#K15` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (names, not ids); wave proposed here |
| `client-knowledge-lifecycle#K16` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (Cena nejvýše from a document); wave proposed here |
| `client-knowledge-lifecycle#K17` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (Cena nejvýše from a document); wave proposed here |
| `client-knowledge-lifecycle#K18` | POST | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): after the MVP: the Data Library shared-layer flow |
| `artifact-brief#BRF8` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Zadání's served class sentence (B6); wave proposed here |
| `artifact-design#DSN15` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Návrh's edits bar (navrh D9); wave proposed here |
| `artifact-questionnaire#QST14` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: "All verified findings" (QST13 and LO27); wave proposed here |
| `artifact-questionnaire#QST15` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-questionnaire#QST16` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-questionnaire#QST17` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-questionnaire#QST18` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-questionnaire#QST19` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-questionnaire#QST20` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dotazník's smaller gaps; wave proposed here |
| `artifact-sample#SMP11` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Vzorek: the start's own refusal (B1); wave proposed here |
| `artifact-fieldwork#FLD13` | W1 | proposed 2026-10-27 (it had no wave, so `tools/master_check.py` failed on develop `dbaa7720`): with the respondent disc, `artifact-fieldwork#FLD8b` and `run-qc-and-checkpoint#RQC7c` |
| `artifact-fieldwork#FLD14` | W1 | proposed 2026-10-27 (it had no wave, so `tools/master_check.py` failed on develop `dbaa7720`): with the respondent disc, `artifact-fieldwork#FLD8b` and `run-qc-and-checkpoint#RQC7c` |
| `artifact-fieldwork#FLD15` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (a run stopped at the budget); wave proposed here |
| `artifact-fieldwork#FLD16` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (a run stopped at the budget); wave proposed here |
| `artifact-fieldwork#FLD17` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): money and undo safety (a run stopped at the budget); wave proposed here |
| `artifact-fieldwork#FLD18` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD19` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD20` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD21` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD22` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD23` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD24` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-fieldwork#FLD25` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Sběr dat's smaller gaps; wave proposed here |
| `artifact-results#RES11` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Výsledky' smaller gaps (the familiarity base); wave proposed here |
| `artifact-results#RES12` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Výsledky' smaller gaps (the familiarity base); wave proposed here |
| `artifact-results#RES13` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (evidence grades); wave proposed here |
| `artifact-results#RES14` | POST | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): after the MVP: Další krok · Ideální skupina |
| `artifact-sociomap#SOC15` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (evidence grades); wave proposed here |
| `artifact-audience#AUD12` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Cílová skupina's smaller gap (audience:strategy); wave proposed here |
| `artifact-dimensions#DIM9` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dimenze's smaller gaps; wave proposed here |
| `artifact-dimensions#DIM10` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dimenze's smaller gaps; wave proposed here |
| `artifact-dimensions#DIM11` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dimenze's smaller gaps; wave proposed here |
| `artifact-dimensions#DIM12` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dimenze's smaller gaps; wave proposed here |
| `artifact-dimensions#DIM13` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Dimenze's smaller gaps; wave proposed here |
| `artifact-analysis#ANL13` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): review and trust on screen (evidence grades); wave proposed here |
| `artifact-report#RPT16` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: Zpráva v78; wave proposed here |
| `artifact-report#RPT17` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: Zpráva v78; wave proposed here |
| `artifact-report#RPT18` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: Zpráva v78; wave proposed here |
| `artifact-report#RPT19` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: Zpráva v78; wave proposed here |
| `artifact-report#RPT20` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): plan fix: Zpráva v78; wave proposed here |
| `artifact-report#RPT21` | POST | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): after the MVP: board 11b as a board (design only) |
| `deep-research-web-search#62` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): MVP: a study-level Deep Research permission panel; wave proposed here |
| `sociomap-5-web#9` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): MVP: the Sociomap what-if layer; the methodology owner's sign-off before a client sees a scenario; wave proposed here |
| `sociomap-5-web#10` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): MVP: the Sociomap what-if layer; wave proposed here |
| `sociomap-5-web#11` | POST | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): after the MVP: Zajímavé skupiny |
| `sociomap-5-web#12` | W1 | Nigel, 27 Oct 2026 (PM coordinator's chat): the map's switch between the two stored IDW terrains; built in #1015 with `signed-off-sociomap-method#12` |
| `signed-off-sociomap-method#12` | W1 | the methodology owner, 26 Oct 2026, and Nigel, 27 Oct 2026: the `-5` terrain by inverse-distance weighting, both terrains stored; built in #1015 |
| `signed-off-sociomap-method#13` | W2 | Nigel, 27 Oct 2026: the report's map terrain chosen by the study's lead researcher; after `signed-off-sociomap-method#9` and #1015 |
| `study-data-lifecycle#SDL7` | POST | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): after the MVP: client data export |
| `settings-redesign#F23` | W2 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (the -5 render, once -5 is live); wave proposed here |
| `settings-redesign#F24` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (the Metodik's coral count); wave proposed here |
| `settings-redesign#F25` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (Audit categories as a dropdown); wave proposed here |
| `settings-redesign#F26` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the sealed Lead kept 365 days (ADR 0030 amendment as Doc follow-up); wave proposed here |
| `settings-redesign#F27` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): the 365-day erase of AI spend and audit (F22's finding); wave proposed here |
| `system-prompts-settings#18` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (Text / Změny); wave proposed here |
| `lead-identity#LI10` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (Náhled v chatu); lead-identity is W3; wave proposed here |
| `lead-identity#LI11` | W3 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (the Vypěstovat hero); lead-identity is W3; wave proposed here |
| `prototype-build#PBA8` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (the rail's badge dot and ring), lane A; wave proposed here |
| `prototype-build#PBA9` | W1 | the unplanned-features inventory, Nigel's decisions of 27 Oct 2026 (PM coordinator's chat): Settings' smaller gaps (the flyout's fourth column), lane A; wave proposed here |
| `evidence-integrity#8b` | PARKED | the eight modules' two-origin input, moved out of E17; survey lane (ADR 0046); added by the pivot (ADR 0046) |
| `evidence-integrity#2b` | PARKED | survey lane (ADR 0046); not scheduled before; added by the pivot (ADR 0046) |
| `evidence-integrity#2c` | PARKED | survey lane (ADR 0046); not scheduled before; added by the pivot (ADR 0046) |
| `evidence-integrity#5c` | PARKED | survey lane (ADR 0046); not scheduled before; added by the pivot (ADR 0046) |
| `situation-reports#SR0` | W2 | ADR 0045 accepted before RC1-RC6 (its own SR0); added by the pivot (ADR 0046) |
| `situation-reports#RC1` | W3 | ADR 0045 (2026-10-30: "All of it" in the MVP); generalises cost-model-study CP8; added by the pivot (ADR 0046) |
| `situation-reports#RC2` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#RC3` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#RC4` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#RC5` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#RC6` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#EX3` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#MM1` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#MM2` | W4 | ADR 0045 (2026-10-30: in the MVP); after RC1; added by the pivot (ADR 0046) |
| `situation-reports#FW1` | UNSCHEDULED | imported real fieldwork under a data contract, with the survey's statistics; a scope call for the owner after the freeze (ADR 0046); added by the pivot (ADR 0046) |
| `quantitative-families#ACC1` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#ACC2` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#ACC3` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#ACC4` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#ACC5` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN1` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN2` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN3` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN4` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN5` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#FIN6` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#OR1` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#OR2` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#OR3` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#OR4` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#OR5` | W3 | in the MVP: the owner, 1 Nov 2026 (research-stages prototype v29), finance, accounting, operations research and market size "from the beginning"; after cost-model-study CP1-CP9 (E36); added by the pivot (ADR 0046) |
| `quantitative-families#MKT1` | PARKED | survey-derived: parked with the survey lane (ADR 0046 Q3, Q6); added by the pivot (ADR 0046) |
| `quantitative-families#MKT3` | PARKED | survey-derived: parked with the survey lane (ADR 0046 Q3, Q6); added by the pivot (ADR 0046) |
| `quantitative-families#LINK1` | PARKED | survey-derived: parked with the survey lane (ADR 0046 Q3, Q6); added by the pivot (ADR 0046) |
| `register-personal-data#RPD4` | W3 | after study-data-lifecycle's delete path; added by the pivot (ADR 0046) |
| `register-personal-data#RPD5` | W2 | with E43, before a person-naming field reaches a model; added by the pivot (ADR 0046) |
| `public-data-routes#PDR9` | W3 | the owner registers for ČÚZK first; added by the pivot (ADR 0046) |
| `public-data-routes#PDR10` | UNSCHEDULED | the owner's buy-or-build decision after PDR7's measured cost; added by the pivot (ADR 0046) |
| `deep-research-v2#DRV8` | W4 | after E45; added by the pivot (ADR 0046) |
| `deep-research-v2#DRV9` | UNSCHEDULED | precedents: a scope call (COLIEE's best retrieval F1 0.34); added by the pivot (ADR 0046) |
| `decision-brief#DB3b` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR0` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR10b` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CP1b` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `sociomapa-systemu#SYS26` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `sociomapa-systemu#SYS27` | W1 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `client-data-in-analysis#13` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR1b` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR3b` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CM8` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CP7b` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND17` | W2 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR7b` | W3 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CM9` | W3 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CM10` | W3 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CR6b` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `cost-model-study#CP8b` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `sociomapa-systemu#SYS9b` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `sociomapa-systemu#SYS25` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND15` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND16` | W4 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND13` | W5 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND14` | W5 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `research-findings-stage#FND18` | W5 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `report-delivery#RD14` | W5 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `report-delivery#RD15` | W5 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7 |
| `competitor-analysis#CA0` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA1` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA2` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA3` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA4` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA5` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA6` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA7` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA8` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA9` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA10` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |
| `competitor-analysis#CA11` | W7 | MVP line of 2026-12-07 (`mvp-master-plan` § The MVP line), wave of the scope record MVP-SCOPE.md § 7; W7 · Druhý případ is new (Q-ACCEPT c) |

**Added 2026-10-27** (the unplanned-features inventory, Nigel's decisions of 27 Oct, ~01:10-01:40 UTC, in the PM coordinator's chat). Two new core plans, `study-files` and `client-pages-redesign` (master §3.1), and new chunks in the plans that own each page. Each wave is the one its chunk names, proposed here where nothing did; the after-MVP chunks are POST. `artifact-fieldwork#FLD13` and `#FLD14` had no wave at develop `dbaa7720`, so `tools/master_check.py` failed there; both are W1 now.

**Re-waves of 2026-10-26** (`prototype-build.md`, from the research chunk register §6): `working-copy-edit-ops#WCE8b` W2 → W1, because the per-item accept (`artifact-questionnaire#QST5`, W1) needs it; `research-lead-workbench#23` W4 → W1, out of E22; the money APIs in W1 (`lead-orchestration#LO23`, the ceiling before a start; `artifact-fieldwork#FLD10`, a parked step's `budget_need`); the composer's "+" menu as `research-lead-workbench#41`, W1, on today's contract, since `lead-orchestration#LO21b` is the prompt's action section only. `settings-redesign` is proposed core with every open chunk W1 (master §3.1), a proposal Nigel may change.

## Gate records

| Gate | Required evidence | Does not establish |
|---|---|---|
| I-0 | Owners, accepted prerequisites for the next work, one migration head, collected/working harness and current acceptance statements, the approved allocation table, the AI route classes and population switch reported READY by the activation profile (`MP6`, `MP7`, B6) | Full AC-06 recovery, AC-07 impact or AC-03 worker completeness |
| I-1 | Available design workers, shared edits, card/wallet/human authority, checkpoints, run QC stored and shown as warnings, the Lead reachable at 1099, 768 and 390 px, the empty-module diagnostic stored, the assumption item's contract, a client-charged paid step proven (CB5) and frozen study context; HTTP plus the relevant browser journey | Remaining W3 worker bindings, analysis pins or every artifact |
| I-R | Required live reach probes, OPEN/CLASSIFIED/retry tests, effective composition/status; archive remains required until explicitly changed | Retrieval/verification quality or final Deep Research acceptance |
| I-2 | Approved pinned methods, actual descriptor/dimension consumers, Results/map UI, the respondent drill-down (internal, never exported) and snapshot proof | Methodology approval from a passing fixture, or report delivery from a component test |
| I-3 | Evidence/client-data admission, all worker/prompt contracts, report version/approvals, assumptions and coded open answers carried as admitted or cited support only, a blocked or empty module refusing composition and export, and DOCX/PDF proof | Tier B or a production release |
| I-4 | Final Deep Research evaluations and the full Design/Interpretation/source/knowledge/report path | Complete AC-01–15 or total study billing from model-only AWS costs |
| I-5 | Full tier A including browser, live tier B within its approved allocation, production readiness and recorded release | Any unknown/skipped/refused requirement being counted as PASS |

I-0–I-3 may contain coverage of an AC without completing that AC. The final
record reports each entire criterion PASS / FAIL / NOT_EXECUTED / BLOCKED with
its reason. The full AC-03 proof waits for W3; final acceptance waits for W5.
This preserves the release scope while making intermediate gates attainable.

Each proof pins the application/deployment SHA, acceptance version, fixture and
artifact hashes, methodology/data/contract versions and prompt/model identities.
Keep the relevant HTTP trace, browser trace/screens and ledger/cost evidence under
the acceptance record's existing artifact mechanism. Evidence from a changed
candidate is re-evaluated for affected criteria; a live smoke or model-generated
audit never substitutes for the relevant proof.

## Starting work and estimating delivery

Start bounded W0 work whose policy is already settled: server confirmation,
worker/edit contracts, fixtures/harness, current configuration visibility and
operator evidence preparation. In parallel, route MVPQ-03/MVPQ-10/MVPQ-12 to the methodology
owner and the remaining product choices to the product owner. The scope and
decision owners are roles until an actual person/session accepts the lane.

Before promising end-Q1-2027, S1/S2/S3 each record capacity, remaining chunk-group
effort ranges, reviewer/migration availability, owner-decision response dates and
operator provisioning dates. The plan currently has no measured delivery estimate.
The critical sequence is shared contracts → W1 working-copy/Lead → method-backed
maps/dimensions → admitted evidence/report/workers → final research/acceptance →
release. An unresolved methodology or operator predecessor moves the forecast;
it never silently reduces scope.

## Planning readiness

Planning ownership/dependencies are ready for bounded work only when references
resolve, no integration dependency points to a later wave, and the relevant
decision/ADR/contract is accepted. The full plan is ready for implementation when
every affected decision has a recorded disposition, the parallel crosscheck's
verified final findings have a disposition, and lane owners accept their chunks.
This planning PR does not claim those external decisions or that audit are done.
