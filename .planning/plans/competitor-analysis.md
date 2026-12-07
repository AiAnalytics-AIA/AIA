---
status: planned
chunks:
  - "[ ] CA0. The competitor case pack (modules document MOD-20.1): four to six fictional pharmacy chains with statements in both Czech layouts, a register extract, recorded web pages, a price basket and an answer key kept apart (the planted profile clusters, one statement that is not comparable, one basket error); no material exists yet"
  - "[ ] CA1. The study-type catalogue as data (MOD-5.1) and the step track composed from the type (MOD-2.2): two types in the MVP, the cost decision and the competitor analysis; the Lead proposes the type from the first sentence and the researcher confirms it; the competitor analysis has no Model step"
  - "[ ] CA2. Zadání for a comparison (MOD-5.2): the level (whole chains or single outlets), whose point of view the comparison takes, and the rule as a ranking with stated criteria, frozen before any result like the cost rule (decision-brief DB3b)"
  - "[ ] CA3. Two AI workers behind the governed gateway (MOD-3.1, MOD-3.2): propose_factors (the factor families, weighted for the point of view) and plan_sources (each factor's source and its ceiling); a person accepts each list"
  - "[ ] CA4. Two public routes (MOD-7.1, MOD-7.2): the SÚKL pharmacy register (operator, address, hours, as-of date), its licence and update rhythm confirmed first in the source register (public-data-routes PDR0); ČSÚ population per municipality"
  - "[ ] CA5. The statements the case reads (public-data-routes PDR0, PDR6, PDR7): the source register, ARES and the commercial register, and Sbírka listin statements with every value located and reviewed by a person; which statements to read is left to Deep Research company by company (Q-SBIRKA d)"
  - "[ ] CA6. The price basket (MOD-9.1 to MOD-9.3): a declared collection protocol, its entry form and its sample, the basket's items following the client's range from Zadání"
  - "[ ] CA7. Comparable statements and ratios by code (MOD-10.1): accounting standard, financial year and group against local accounts restated or marked not comparable; each ratio computed by code from located values, never written by a model"
  - "[ ] CA8. The financial-profile map (MOD-11.1, MOD-13.1, MOD-13.2, MOD-18.1): each variable's better direction declared and printed; map configurations as data; the financial-profile configuration with its family resampling, its planted-answer fixture and its register entry for the methodology owner"
  - "[ ] CA9. Výsledky and the outline for a comparison: the chains ranked against the frozen criteria, a profile and position per chain, the price and service gaps from the basket, a preset outline for research-findings-stage FND15"
  - "[ ] CA10. Ceilings for priced public routes and for collection with a cost (MOD-19.1), on the same ledger as model calls"
  - "[ ] CA11. The competitor journey on recorded doubles: CA0's case from the first sentence to an approved předběžná report over HTTP and in a browser, every planted answer found, zero paid calls; the second acceptance case of mvp-master-plan MP17"
---
# The competitor analysis: the MVP's second study type and acceptance case

**Owner:** proposed: the build sessions of the five waves, after W5 · **Started:** 2026-12-07

## Problem

The owner chose on 7 Dec 2026 how the MVP is accepted (map question Q-ACCEPT, option c): first an independent
calculation with known answers, then the ChemVitro study, **plus a competitor analysis as a second case, for
which there is no material yet**. The competitor analysis is a second study type: a supplier compares the pharmacy
chains it could sell through. No plan file builds it. Its pieces are named only in the modules document
(`prototypes/obchodni-model/MODULES.md`, draft PR #1170, § 4 and § 5, ids MOD-x.y), with no estimates. This plan
writes them as chunks, estimates them and places them in a wave of their own.

## The approach

The competitor analysis reuses everything the cost decision builds except the model: the Lead, the step track,
data contracts, Deep Research, the outline, the report and release. It adds the study type, a comparison's
Zadání, the routes and the basket its evidence needs, comparable ratios and one map configuration. The end to
end walk is the modules document's § 5, "The competitor analysis, end to end". AI tailoring of each step's fields
(MOD-3.4, MOD-4.1 to MOD-4.5) is not in this plan: it is the modules document's open decision 1, not yet
answered.

## Chunks and estimates

Session-days, as in `prototypes/obchodni-model/MVP-SCOPE.md` § 7: one session working one day, review and CI
included.

| Chunk | Estimate | Needs | Basis |
|---|---|---|---|
| CA0 | 3-5 | an author for the material (open) | `cost-model-study#CR10b`'s fixtures, 3-4, plus statements in two layouts |
| CA1 | 3-4 | `research-findings-stage#FND1`, `#FND17` | FND1 with CP3 (3-4) |
| CA2 | 2-3 | `decision-brief#DB3b` | DB3b (3-4) with the freeze reused |
| CA3 | 3-4 | the worker registry | one worker row each, as a design worker |
| CA4 | 3-5 | PDR0 | `public-data-routes#PDR6`, one register route |
| CA5 | 8-12 | `register-personal-data#RPD1`, `#RPD2` for fields naming a person | PDR0 2-3, PDR6 2-3, PDR7 4-6 (two layouts, review by hand) |
| CA6 | 3-5 | CA2 | `client-data-in-analysis#10`'s accept flow |
| CA7 | 3-5 | CA5 | `cost-model-study#CR1b` |
| CA8 | 7-11 | `sociomapa-systemu#SYS1`, `#SYS12` | the scope's SYS13 + CS1 (4-6), SYS10 (2-3), SYS12 (1-2) |
| CA9 | 3-4 | CA7, CA8, `research-findings-stage#FND15` | `research-findings-stage#FND16` |
| CA10 | 1-2 | the wallet | a ceiling on an existing ledger |
| CA11 | 2-3 | every chunk above | `cost-model-study#CM6` (2) |
| **Total** | **41-63** | | |

**Wave W7 · Druhý případ.** After W5, beside the release wave W6 (`mvp-master-plan` § The MVP line). At three
build sessions it is about three to four weeks. It can start earlier on a fourth session once CA0's material
exists, because only CA1, CA2 and CA9 wait on the cost decision's waves.

## Open

- **The material (CA0).** No competitor case pack exists. Who writes it, and from what, is not decided.
- **The SÚKL register's licence and access** (CA4) are a hypothesis until checked in the source register.
- **The financial-profile configuration** (CA8) is adopted subject to its fixture and A. Bahbouh's register entry.
  Until then the competitor report is *předběžná*.
- Parts of the competitor map card stay after the MVP: indicators scaled against a real-world population
  (soc-50) and a second scorer's agreement (soc-58).

## Doc follow-up

- `docs/architecture/code-map.md`: the study-type catalogue, the two workers and the two routes, each named by its
  chunk as built.
- `docs/architecture/deep-research-connectors.md`: the SÚKL and ČSÚ population routes.
