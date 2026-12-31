<!-- Text of the MVP Map page, version 1798683206-3c8f, exported 31 Dec 2026. Drawn, not edited. -->

# Models and Database > Progress  (#mdb-progress)

MODELS AND DATABASE
Progress

Where the build stands on 08-12-2026: the first real requests, what has been reached, what comes next, the build tracks and every model family with its versions.

About 70 / 100

Toward the internal working system of 31-12-2026; about 10-15 / 100 toward the full vision of hundreds of models. A rough estimate by the build team on the system map (08-12-2026), not the owner's figure and not a measured one.

First real requests
C
test pending (clicked, fitted, forecast sealed 08-12-2026)

14: When to invest: now or later? (producer prices of capital goods)

22 (EU and EFTA; no CZ, LV, SK) · Eurostat sts_inppd_m, divisions C25-C30, 124 series

Next: Register the pending entry; hold-out download and the single test after publication (about February 2027).

B
template ready, not clicked

4: Buy, rent or build? (construction costs of new residential buildings)

21 publishing countries, CZ and LV included · Eurostat sts_copi_q

Next: Confirm question, design review, click by 18-12-2026; test after the version-54 stage-1 seal.

A
template ready, not locked

8: Which sector or segment to enter? (new-firm survival by country and industry)

29 · Eurostat bd_size, 1,376 expected series

Next: Locked in January 2027 by ruling; 2026 data about October 2028.

Reached
29-11-2026
D4 insolvency model passed its single 2026 test

Czechia and Latvia passed; sealed and closed, never rerun. Czech output is a ranking only.

01-12-2026
Plan for 31-12 signed

MODEL_PLAN, U1 re-signed and U9 signed; goal: the whole system end to end, internal only.

01-12-2026
Question layer, router and answer record built

A client question becomes a record; the router finds a model or asks for a new one; app Questions tab with the owner click.

02-12-2026
Version 54 stage 0 sealed

Completed run r3 (after run r2 refused at the Czech fit and amendment 54-A3 fixed the cause), sealed at 5afec2e; independent review: stands with corrections.

04-12-2026
Whole system runs end to end on test data

Question, router, pipeline and answer: all 14 gaps of the S5 list (G01-G14) closed on synthetic data; the app drives the pipeline steps.

05-12-2026
Same questions spotted; partial inputs handled

Question matcher and the input-coverage rule in the router.

05-12-2026
First data licence confirmed

Eurostat: lc_lci_lev, sts_inppd_m and sts_copi_q (the dry run and requests B and C). bd_size for request A followed on 07-12-2026.

07-12-2026
master.db built on real data

739,918 Czech, 309,780 Latvian and 477,192 Slovak companies; every build and post-build check passed.

07-12-2026
Version 63 locked

The Latvian multi-outcome model's pre-registration locked by the owner's merge (e206ae6).

08-12-2026
First real owner click (request C)

Click c-20261208-f63559d7fe72 after the independent design review stood; it approves the download and the single 2026 test.

08-12-2026
M18: first real question through the pipeline

Request C: question, click, download cut at 2025, fit on 124 series, sealed forecast; the single test is pending until Eurostat publishes 2026.

08-12-2026
Latvian licences confirmed

Six Latvian register files (CC0) accepted; this unblocks the version-63 click once its tool exists.

Ahead
by 18-12-2026
Request B clicked

Construction costs, 21 countries: confirmed question, design review, click, download, fit, sealed forecast.

December 2026
Live rankings (block C)

Version 58 completeness check, then the single runs of the Czech A-live ranking and the Latvian version-62 ranking, then their seal.

December 2026
Version 63 click, fit and seal

Needs the click tool (#214); its test waits for the version-54 stage-1 seal.

January 2027
Client release decision; request A locked

The owner decides about client use, after audit gates, verified licences and a lawyer's review. Request A locks by ruling. Question 2 (region) proposed.

about February 2027
Request C's single 2026 test

After Eurostat publishes December 2026: hold-out download, the one test, result review, registration.

on or after 01-03-2027
Version 54 stage-1 seal

Opens the Czech and Latvian 2026 data for the tests of request B, version 63 and others.

after 31-12-2026
Labour and cost families rebuilt; more models

Then many more models through the same pipeline, new countries in the order Slovakia, United Kingdom, Denmark, Estonia, Lithuania.

Build tracks
S0
Plan and rules

Owner rulings of 01-12-2026, the 2026 hold-out rule (4.13), the reserve amendment; merged 01-12-2026 and 02-12-2026 (PRs #65, #76).

S1
Question layer, router, answer, app entry

Interfaces, question layer, router with product limits, answer record, Questions tab, D4 scope keys; later the matcher and input coverage.

S2
New-model pipeline

Templates, data plan, fit, test step, review, register; first real request reached 'test pending' on 08-12-2026; no model tested on 2026 yet.

S3
master.db, guard, version 63

master.db and the hold-out file built on real data 07-12-2026; guard and ledger in use; version 63 locked.

S4
2026 tests of existing families

Drafts v64 (descriptive), v66 and v69 (parked), v67, v68, v70 (drafts, not locked); v65 dropped.

S5
End-to-end check and Mac steps

All 14 gaps (G01-G14) closed on synthetic data by 04-12-2026; Mac steps M1-M18 under way, M18 reached 08-12-2026; M14 (v54 stage-1 seal) in 2027.

Model families and versions
insolvency_d4
Version | What it is | Result |
v50 | Single confirmatory test, CZ and LV, six months | CZ AUC 0.681 (ranking only); LV AUC 0.847 (chances for the window) |
v54 | Decision-value test of the top-tenth flag; Czech recalibration | Stage 0 sealed 02-12-2026; inconclusive by design (54-P) |
v58 / v60 | Insolvency-register completeness checks | Scripts merged, not run |
v62 | Latvian live ranking of the frozen v50 model | Script merged, not run |
v63 | Latvian multi-outcome, one year: insolvency, liquidation, stops filing | Locked 07-12-2026; not fitted |
company_failure
Version | What it is | Result |
v15 (19 entries) | Exit models by country | Several passed on past years (cz_v4b 0.741, cz_rx 0.694, lv 0.832); withdrawn as insolvency evidence 28-11-2026 |
v64 | Sealed Latvian forecast on 2026 insolvencies | Descriptive only, draft |
v65 | Czech cz_rx on 2026 | Dropped by the owner |
industry_profit
Version | What it is | Result |
v17 (9 variants) | Country and sector ranking, survival base rates | Rankings did not beat the baseline; survival base rates usable (held 0.76) |
v66 | Country ranking on 2026 | Parked, no click |
v70 | Survival base rates on reference year 2026 | Draft; data about October 2028 |
cost_and_price
Version | What it is | Result |
v40-v48 | Range tables, exposure, relations, route B case | Ranges too narrow after 2021; links did not hold; no go |
v67 | Range tables on 2025-2026 | Draft, not locked |
request C | Pipeline range model, producer prices, 22 countries | Forecast sealed 08-12-2026; test pending |
request B | Pipeline range model, construction costs | Template ready |
tender
Version | What it is | Result |
v21 | Outsider wins a tender | AUC 0.822 vs 0.780 (partly seen years) |
v68 | 2026 award notices | Draft; waits for a privacy review |
deals
Version | What it is | Result |
q05_deals | Acquisition goes bad within 3 years | 0.606 vs 0.572: not passed |
v69 | 2023 deals ending fiscal 2026 | Parked, out of v1 |
labour
Version | What it is | Result |
- | Wages and labour supply by country and job | Data loaded; no model |
entities
Version | What it is | Result |
- | Shared company ID for CZ, SK, LV | Built |

State as of 08-12-2026. Written from the AIA repository, the binding model plan and the project owner's rulings. Every file named here is explained where it appears and under Files and terms.
