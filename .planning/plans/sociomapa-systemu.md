---
status: planned
chunks:
  - "[ ] SYS0. The methodology owner's ten questions (the pivot research's § Questions for the methodology lead) sent to A. Bahbouh as one message with each recommendation, with the SOMECS name and the published method's licence for him to check (ADR 0046 Q4); each answer recorded here as it comes; no replaced statistic built before its answer"
  - "[ ] SYS1. The synthetic validation suite, generators only: null worlds (independent random walks, AR(1) at 0.3, 0.7 and 0.95, seasonal series with no cross-relation), known factors (12 KPIs from 3 factors), a sparse VAR(1), contamination (10 % outliers, one level shift), compositional shares, 40 units × 10 drivers, 800 scenarios × 7 options from a cost model with a known Iman-Conover correlation; 1,000 seeded replicates at T or n 24, 36, 60, 120; fixtures pinned by SHA-256 like F1-F9"
  - "[ ] SYS1b. The suite run over today's -5 statistics, as the baseline the replacements are judged against; the spike's three sets (36 × 12, 40 × 10, 800 × 7) re-run with planted ground truth and its script committed"
  - "[ ] SYS2. Declared preprocessing per variable before results are seen: unit, transformation (log, log-ratio for shares), detrend or difference, deseasonalise only with two cycles, robust standardisation; reported beside every relation (answers 2, 6)"
  - "[ ] SYS3. The relation statistic: Pearson on the transformed series, or a skipped correlation where outliers are flagged, fixed before results are seen (answer 6)"
  - "[ ] SYS4. The baseline: per-variable surrogates (IAAFT by default) after detrending, checked to reproduce each series' autocorrelation; for scenarios, the imposed input correlation (answer 5)"
  - "[ ] SYS5. Pair floors replaced by an autocorrelation-adjusted effective-sample-size floor, the formula and the floor from the synthetic power curves (answer 3)"
  - "[ ] SYS6. Multiple testing: Benjamini-Yekutieli by default, q and the method reported; a resampling-calibrated FDR only on the methodology owner's approval after the suite (answer 1)"
  - "[ ] SYS7. Credibility: a block bootstrap of rows (block length declared) with Procrustes-aligned displacement per object in place of split-half; stability only, no intervals, below the minimum length (answer 4); for the scenario map no block bootstrap: stability across seeds and assumptions, with and without each future's mean (ADR 0046 decision 5)"
  - "[ ] SYS8. Fit beside the layout: stress-1 and stress per point against a random-data benchmark and a permutation test; the layout, terrain and determinism unchanged"
  - "[ ] SYS9. The scenario mode: rows a model's Monte Carlo scenarios (>= 800, cost-model-study CR3), the imposed correlation as the baseline, grade MODELLED, the claim 'in this model, A and B move together'; consumed by cost-model-study CS1-CS5"
  - "[ ] SYS10. The expert mode: options or competitors scored by named people on criteria, grade MODELLED with the inputs stated; consumed by situation-reports EX1-EX2"
  - "[ ] SYS11. The unit and period modes, only after the suite passes at the methodology owner's thresholds (answer 7): units placed with density above a stated n, periods as a trajectory, failing edges not drawn, regimes only from a declared break; ESTIMATED, INTERNAL_ONLY until registered"
  - "[ ] SYS12. Each mode a Metodika register entry of its own (ADR 0023), INTERNAL_ONLY until approved; the never-claim list as copy on screen and in the report; the name Sociomapa systémů, never SOMECS, and A. Bahbouh's check of the name and the published method's licence recorded before any client reads it (ADR 0046 Q4, A12)"
  - "[ ] SYS9b. The futures map's shared-failure table and stability test (MVP-SCOPE.md § 2.7, review id G1): the table T8 with its denominators; Spearman on the 28 distances between every two of three settings declared before computing at 0.8 or more; a failure printed as the exemplar prints it, the retained readings tested on their own"
  - "[ ] SYS25. The weight test on every map (decision SM8; Q-WMAP answered b, 2026-12-07; Done when M-8): what changes when one row weight doubles or halves, run on each map and printed beside it; it replaces the weight-settings map, which leaves the MVP"
  - "[ ] SYS26. The row source declared before computing (soc-51) and the rule beside the map: where a map's rows come from fixes its type, preparation and test, and the two map types are never merged; each option's pass, fail or unknown on the rule's conditions shown beside the map"
  - "[ ] SYS27. This plan brought to the methodology of 13 Nov before SYS2 starts (Q-PLANWORDS answered a, 2026-12-07): one engine with its map inputs instead of four modes, the grade odhad instead of MODELLED, 20 000 futures instead of 800, Konkurence and Vlivy named, the weight-settings map removed"
---
# Sociomapa systémů: the Sociomap on business systems

Written 2026-11-02 under [ADR 0046](../../docs/architecture/adr/0046-business-decisions-pivot.md)
decision 5. The research behind it is
[`../evidence/pivot-research-2026-11-02.md`](../evidence/pivot-research-2026-11-02.md), sections A and
"Sociomapa systémů method recommendation".

**The rule.** Keep the engine's layout, terrain, sparse design and determinism. Replace its statistics
for business rows, because they do not hold on autocorrelated data (A1-A4). The modes ship in this
order:
1. The scenario map and the expert map, in the MVP at the owner's word ("Both maps in the MVP").
2. The unit and period maps, only after the synthetic suite passes.

**Owner:** S2 with the methodology owner, A. Bahbouh, who decides every statistical choice. Proposed;
the session that takes it reviews this plan first.

## Open: what the maps draw (ADR 0046 W24)

The owner, 2 Nov, in the walkthrough: "i think we still have to rethink what the maps draw, lets leave
this open for now". Who scores on the expert map and how many raters wait on it, and so do SYS9 and
SYS10. The validation suite (SYS0-SYS1b) does not wait.

## What the MVP's maps must do

The owner, 2 Nov (ADR 0046 A6, "Show option clusters"): the scenario and expert maps show which options
win in the same futures, and which hedge each other. A map explains a decision; it never makes one.
SYS9 and SYS10 are judged by this: the clusters and the hedges it draws must be the ones the synthetic
suite planted (SYS1), and each reaches the report outline as a point with its method link
(`research-findings-stage#FND10`).

## What is reused

- **The `aia-sociomap-5` engine's layout and terrain.** These are
  `domain/sociomap/signed_off_layout.py` and `signed_off_respondents.py`'s density. Only the input
  matrix and the statistics around it change.
- **The H-Model, WIND and objects × properties work.** That is `sociomapping-engine` 1a, 2a and 2c, 4b
  and 11, which `cost-model-study` CS2-CS5 and `situation-reports` EX2 consume.
- **Metodika (ADR 0023).** Each mode is a method a run pins.

## Never claim (in every mode)

- A map never says a relation is causal.
- A scenario map never says it shows how the market or the firm behaves.
- A structure is never called real unless it passes its mode's contract (ADR 0046 decision 5): the
  period map's surrogate null after FDR and the block bootstrap; the scenario map's stability across
  seeds and assumptions, with no p-value and no block bootstrap; the expert map's rater resampling; the
  unit map's cluster resampling.
- A distance is never read as an effect size, and a terrain height between observed points is never
  read as an estimate.
- Regimes are never drawn from 24-36 months without a declared break.
- The method's validity is never argued from Sociomapping's team-communication evidence (A5).

## Added for the MVP line (2026-12-07)

The owner answered the map's questions on 7 Dec 2026 (`mvp-master-plan` § The MVP line). New chunks start at
**SYS25**: the scope record of 9 Nov used SYS13 for the weight-settings map, and the branch
`feature/sociomapa-systemu-decisions` (24 Nov, no pull request yet) uses SYS13 to SYS24 for the statistics built
after the methodology decisions SM10 to SM18. Those ids are left to that branch (question Q-SYS13). When it merges,
its SYS13 to SYS24 and these lines sit side by side in the front-matter.

| Chunk | Estimate | Needs | Wave | Basis |
|---|---|---|---|---|
| SYS9b | with SYS9 and `cost-model-study#CS5`: 4-5 | SYS9, SYS7 | W4 | MVP-SCOPE.md § 7 |
| SYS25 | 2-3 | SYS8; each map input | W4 | half of the scope's SYS13 + CS1 (4-6): one test, no new map |
| SYS26 | 1-2 | SYS12 | W1 | SYS12's feasibility (1-2): a declaration and a panel |
| SYS27 | 1-2 | the Sociomapa tab of 13 Nov | W1 | a plan rewrite, no code |

**The weight-settings map leaves the MVP (Q-WMAP b).** The scope record's SYS13 (the weight-settings
configuration, § 4 of the scope record) and `cost-model-study#CS1`'s part for it are not built in the MVP. The
test on every map (SYS25) is what M-8 asks for. Removing the map takes 4-6 session-days out of W4 and SYS25 puts
2-3 back.

**The map inputs stay as the line places them (Q-PROFILE, 2026-12-07):** Budoucnosti, Experti, Jednotky, Čas and
the indicator profile.

**Still open, not decided here.** Q-RATERS: Vlivy needs 5 raters and the expert map 12 experts; whether that
difference is intended is for A. Bahbouh. Q-MAPMODELS: where the models that place options on the 2D map live and
when they come into the repository (Aram).
