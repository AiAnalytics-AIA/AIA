# The first build tasks

Wave 1 of the MVP, "Contracts and Data": 34 to 51 build days on the [MVP map](../../prototypes/mvp-map/text/waves.md). Ids such as `CP3` are chunks in
`.planning/plans/`; build each one from its own plan. Written 31 Dec 2026 from map version `1798666181-f0ef` and `develop` at `3817810ca`.
None of the chunks below was built at that point.

**Approved:** the scope (Nigel, 31 Dec). **Not approved:** the budget and the dates. The start on 4 January and the end between 23 February and
22 March are a proposal, worked out at 8 build sessions a day.

**Read the plans with three corrections.** The map is newer than the plan files:

1. Where a plan says *decision rule*, the client's goals and priorities now pick the winner, with a few real limits, all locked before the first result (D-GOALS, 28 Dec).
2. The MVP ends with wave 5 on the development site. Production (wave 6) and the competitor case (wave 7) come after (16 Dec).
3. The MVP also ranks options by weighted criteria without a cost model (D-SCORED, 30 Dec). No plan file has it yet.

## In this order

| # | Task | Builds | Lead | Can start |
|---|---|---|---|---|
| 1 | Check the setup | – | Nigel's side | now |
| 2 | Bring the plan files in line with the map | plans only | Nigel's side | now |
| 3 | The nine-step study frame | `cost-model-study` CP3, `research-findings-stage` FND1 | Nigel's side | after 1 |
| 4 | The five shared contracts, one page each | the pages, then `AS1` on the map | Nigel and Aram | draft now; agreed after Aram's five answers |
| 5 | Client files under a data contract | `client-data-in-analysis` 3a, 3b, 2, 2a, 3, 10 | Nigel's side | after 1 |
| 6 | The brief and its goals as data | `decision-brief` DB0, DB3, DB3b; `cost-model-study` CR0 | Nigel's side | DB0 after 3; the goals after 4 |
| 7 | Inputs and evidence as data | `cost-model-study` CP1, CP1b; `research-findings-stage` FND0, FND2 | Nigel's side | after 4 |
| A | The independent ChemVitro calculation, with known answers | `cost-model-study` CR10b | Aram | after #1155 is fixed |
| B | Test tables with planted answers, and the map plan reworded | `sociomapa-systemu` SYS1, SYS26, SYS27 | Aram | now |

### 1. Check the setup
Run `make setup`, `make services`, `make migrate` and `make verify` on `develop`. Report which tests pass, and whether the last "Deploy develop" run succeeded.
**Done when** the checks pass, or each failure has a named cause.

### 2. Bring the plan files in line with the map
Apply the three corrections above to `mvp-master-plan`, `decision-brief`, `cost-model-study` and `mvp-execution-contracts`. Write a new plan for the scored
comparison; `competitor-analysis` CA1, CA2 and CA9 hold parts it can reuse. Its two method questions are open: how to score a criterion with no hard
number, and what an empty cell does.
**Done when** `python tools/progress.py --check` and `python tools/master_check.py` pass and the waves match the map. `master_check` already
reported one problem on 30 Dec: `input-questions-research` is missing from the master plan's §3.

### 3. The nine-step study frame
A new study opens with Zadání, Data, Rešerše, Předpoklady, Model, Výsledky, Sociomapa, Osnova reportu and Report. The Model step shows only when the brief says a
model is needed. New studies do not show the survey stages; old surveys stay readable. Follow the screens in `prototypes/study-drawing/reference/`.
**Done when** a new study can be created and all nine steps open, tested over HTTP and in a browser, with no paid calls.

### 4. The five shared contracts
One page each, with ChemVitro as the example:
1. the decision: options, goals, limits, priorities
2. an input: value, range, source, guarantor
3. a model run and its result
4. a question and its answer
5. the table behind a map

**Done when** Nigel and Aram have both agreed to each page. After that a contract changes only if both agree.

### 5. Client files under a data contract
Read every row of a client's file within stated limits, never a partial copy. A person accepts which columns may be used, after seeing missing, duplicate and
out-of-range counts. Personal columns never leave the analysis copy.
**Done when** statement M-1 holds in tests (`prototypes/mvp-map/text/acceptance.md`).

### 6. The brief and its goals as data
Options, goals, limits and priorities are stored as data and locked before the first result. A change after the lock is a new version with its reason.
**Done when** no result can be computed before the lock, and a stale version is refused. The proposed defaults are in Q-TIE, Q-AR3, Q-AR4 and Q-AR5.

### 7. Inputs and evidence as data
Every number the model reads has a unit, period, source, grade and guarantor. Every point in the report's outline links to what stands behind it.
**Done when** an input without a source, or a point whose link does not resolve, is refused by name.

### A. The independent calculation
Written by someone, or a session, that never works on AIA's cost model. Frozen with its expected middle steps and tolerances. It needs the two fixes on
[#1155](https://github.com/AiAnalytics-AIA/AIA/pull/1155) first.

### B. Planted-answer tables
Generators only, with fixed seeds. The map statistics that depend on Aram's answers wait for them.

## What to ask, and of whom

- **Aram, before the contracts are agreed:** Q-AR3 what picks the winner, Q-AR4 who sets the weights, Q-AR5 when options are tied, Q-AR9 numbers nobody has confirmed, Q-AR10 where an input's range comes from. Aram's answers go on the map. Until then, draft with the proposed defaults and mark them as proposed.
- **Nigel:** Q-GROUND (a new study inside this repository, proposed) and Q-CHAT (the core assistant chat in the MVP, proposed). Tasks 1 to 7 follow both proposals; a different answer to Q-GROUND would change task 3.
- **Do not ask** how many days Aram has. Nigel closed that on 31 Dec.

## After wave 1

`prototypes/mvp-map/text/build-plan.md` has waves 2 to 5 with the split between Nigel and Aram. `prototypes/mvp-map/mvp-line.json` lists, for every card, the chunks that build it and its waves.
