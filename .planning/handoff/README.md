# Start here: AIA, as it stood on 31 December 2026

For a Claude session, or a person, that has this repository and nothing else. Nigel works from two Claude accounts; they cannot see
each other's projects, memory, files or private artifacts. This folder and the ones it links carry what they need.

**Setting up a new Claude project?** [`new-project.md`](new-project.md) has the goal, the instructions and the first message to paste.
**Starting to build?** [`first-build-tasks.md`](first-build-tasks.md) has the first tasks, in order.

**Read `develop`.** The default branch, `main`, is old: its CLAUDE.md predates the current rules, and it has none of this.

## The project in short

AIA helps a company make a big, expensive decision and defend it. A study runs through nine steps: Zadání (brief), Data, Rešerše
(research), Předpoklady (assumptions), Model, Výsledky (results), Sociomapa, Osnova reportu (outline), Report. The client gets a
recommendation, how sure we are, what would change it, and a report where every number leads to its source.

- **Nigel** is the product owner and builds the study, the cost model and the report. **Aram** owns the method: maps, prediction models and their database.
- **AIVyzkumnik** is the name of the AI lead (before 7 Dec: Ada). One word, no diacritics.
- **The MVP's scope is approved** (Nigel, 30 and 31 Dec). The budget and the dates are not: treat the dates on the map as a proposal. The MVP is waves 1 to 5 and ends when the fictional ChemVitro case runs end to end on the development site. Production hardening and the competitor case come after.
- **From the ground up** (Nigel, 31 Dec): the MVP gets a new, clean codebase. This repository is the store of proven parts: a part moves over only after it passes a check. The rough size for that is 323 to 501 build days. It lives in the private repository `AiAnalytics-AIA/aia-mvp`. Anything here that says "inside this repository" is out of date; [`first-build-tasks.md`](first-build-tasks.md) is current.
- **Next:** the build is planned to start on 4 January 2027 with five shared contracts, agreed by Nigel and Aram.

## Read in this order

1. [`prototypes/mvp-map/text/build-plan.md`](../../prototypes/mvp-map/text/build-plan.md): the newest plan. A proposal: Nigel has not confirmed the split or the dates.
2. [`decisions.md`](decisions.md): every decision, answer and open question on the map.
3. [`prototypes/study-drawing/`](../../prototypes/study-drawing/): the screens. Start with the pictures in `reference/`.
4. [`prototypes/mvp-map/`](../../prototypes/mvp-map/): the whole map, page by page. **It is the source of truth; where the repo differs, the map wins.**
5. [`working-rules.md`](working-rules.md): how Nigel wants the work done, and what needs a yes.
6. [`connections.md`](connections.md): what the second account must connect, and who can open what.
7. `CLAUDE.md`, `ARCHITECTURE.md`, `AGENTS.md`, then `python tools/progress.py` for the status of every plan.

## Where everything is

| What | Where |
|---|---|
| The MVP map, its saved answers, Aram's model pages | `prototypes/mvp-map/` |
| The presentation, and the earlier one | `prototypes/presentation/` |
| UI and UX: the current study screens | `prototypes/study-drawing/` |
| UI and UX: the earlier canvas of the business study | `prototypes/obchodni-model/` |
| UI and UX: clients, settings, design system | `prototypes/clients/`, `settings/`, `design-system/`; index in `prototypes/README.md` |
| Ideas boards | `prototypes/mvp-mindmap/`, `sociomap-lifecycles/`, `ml-in-aia/`, `rebuild-exploration/` (rejected) |
| Methodology: ten gaps in the drawn study | [`analyses/methodology-gaps-2026-12-28.md`](analyses/methodology-gaps-2026-12-28.md) |
| Methodology: ours compared with Aram's | [`analyses/method-comparison-aram-2026-12-29.md`](analyses/method-comparison-aram-2026-12-29.md), scripts in `method-comparison/` |
| Plans by feature, and which one is the MVP | `.planning/plans/`, `mvp-master-plan.md` |
| The 701 features behind the MVP cards, with dependencies | `data/aia-feature-catalogue-701.json` (2 Dec; the map is newer) |
| Which plan built or will build each card, 7 Dec | `data/card-plan-trace-2026-12-07.json`; current version in `prototypes/mvp-map/mvp-line.json` |

## Open pull requests and branches (31 Dec)

| | State | Next |
|---|---|---|
| [#1155](https://github.com/AiAnalytics-AIA/AIA/pull/1155) ChemVitro case, Aram | Open, two medium (P2) findings | Aram was asked on 30 Dec to fix them: Odrzyca's trucking cost never ends, and the purchase history is not tied to EUR 1,470/t. The MVP is checked against this case |
| [#1174](https://github.com/AiAnalytics-AIA/AIA/pull/1174) Ada becomes AIVyzkumnik | Draft | Merge `develop` in, get it green, then Nigel's word |
| [#1172](https://github.com/AiAnalytics-AIA/AIA/pull/1172) Faster CI | Draft | The same |
| [#1171](https://github.com/AiAnalytics-AIA/AIA/pull/1171) The map of 13 Nov | Stale | Replaced by `prototypes/mvp-map/`; Nigel can close it |
| [#1170](https://github.com/AiAnalytics-AIA/AIA/pull/1170) The MVP as twenty modules | Stale draft | Nigel decides |
| Branch `feature/sociomapa-systemu-decisions`, Aram | No pull request, CI never ran | Nine map statistics (decisions SM10 to SM18). SYS22 to SYS24 are open |

#1173, #1175, #1176 and #1177 were merged into `develop` on 30 Dec, and #1178 (this handoff) on 31 Dec. #1177 (`43e946f2f`) fixed the lint and dependency audit failures. The merge deploys to the development site only after its CI passes, so check the latest "Deploy develop" run before relying on the site. The pillow exception it added has to be rechecked by 30 January 2027.

## What waits for Nigel or Aram

- **Nigel:** confirm the build plan and the screens; answer Q-CHAT, Q-TIE, Q-RESOUT and Q-QAANNEX.
- **Aram, before the contracts on 4 January:** Q-AR3, Q-AR4, Q-AR5, Q-AR9 and Q-AR10.

## Known gaps, so nobody rediscovers them

- Aram's own system (the question layer, router, models, about 207 GB of data) runs only on Aram's Mac. It is **not in any repository**. The map's pages describe it; the plan rebuilds it inside AIA.
- As of 8 Dec none of Aram's tested models can answer ChemVitro's question or a client question dated today. The study's own cost model carries the MVP, and no cost-model code exists yet.
- The scored comparison (options ranked by weighted criteria, no cost model; D-SCORED, 30 Dec) is in the MVP but has no plan file, no screen in the drawing and only a rough estimate.
- The repo's plan files still say "decision rule" and "production release" in places. The client's goals and priorities replaced the rule (28 Dec), and the MVP ends at wave 5 (16 Dec).
- Methodology v5 (9 Nov, `prototypes/obchodni-model/methodology`) is partly replaced by those decisions and by Aram's closeness rule (14 Dec).
- The sociomap's frozen test results (F1 to F9) pin the old map method. The new method needs new ones, made deliberately; never edit the old ones to pass.

## Left out on purpose

Working notes, screenshots from calls, and older drafts of the drawing. Ask Nigel if something seems to be missing.
