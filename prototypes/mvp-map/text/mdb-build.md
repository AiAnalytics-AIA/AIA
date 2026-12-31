<!-- Text of the MVP Map page, version 1798683086-2433, exported 31 Dec 2026. Drawn, not edited. -->

# Models and Database > How a model is built  (#mdb-build)

MODELS AND DATABASE
How a model is built

When no tested model covers a question, the system builds a new one. These are the steps, what must be true to pass each one, who does it, and what happened at each step for the first real model (request C, producer prices).

Step 1
Question
Step 2
Router check
Step 3
Data check and click
Step 4
Download
Step 5
Pre-registration and review
Step 6
Fit, seal, test once
Step 7
Register and freeze
Step 8
Reuse
Each step has a gate; no step is skipped. A failed test gives no output, never a second try.
1
Question

A person types the question in the app. The system proposes a structured record (type, unit, outcome, horizon, countries, information date); the person checks and confirms it. For a new kind of use, the decision specification must be signed first.

To pass this step

The record is confirmed by a person; the information date is set; for a new use case, the decision specification page is signed.

Who

owner / app

Request C, for real

08-12-2026: the owner confirmed a type-14 question (producer prices, one year, information date 31-12-2025) for 23 countries. After the design review dropped Slovakia, the question was confirmed again for 22 countries (q-20261208-0e01362a460a).

Files mentioned (click to read what each one is)
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
question_record.py PRIVATE REPOSITORY The question layer (rules)

model/question_record.py

What it is: Turns a free-text question (English or Czech) into a proposed structured question record, and checks and seals records.

What is inside: About 1,070 lines. Uses fixed keyword and pattern rules, no language model. The record holds question type, unit, outcome and horizon, as-of date, countries and options. The user must confirm the proposed record before the router reads it.

Who changes it: Agent via pull request (track S1).

Rules: Neither it nor the optional Claude draft ever chooses a model, a standing or a number.

Why it matters: Every question enters the system through this record, so it fixes exactly what was asked.

All files and terms ›
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
2
Router check

The router looks for a registered model whose tested scope covers the question. If one fits, it answers. If none does, it answers 'no data' and drafts a pipeline request for a new model.

To pass this step

Reuse outside a model's scope only after a passed transfer test; otherwise a new request.

Who

app

Request C, for real

08-12-2026: no registered model covered producer-price ranges, so the router answered 'no data' and drafted the request; request pr-20261208-2507bc12934b was created at 16:50 UTC.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
question_matcher.py PRIVATE REPOSITORY The question matcher (rules)

model/question_matcher.py

What it is: Spots when a new question is an existing catalogue question in other words, or fits a registered model's scope, so an existing model can be reused instead of building a new one.

What is inside: About 420 lines, standard library only, no network. Each proposed match lists the fields that match and differ, a class (same or similar) and reasons from fixed templates. The owner accepts or rejects each match when confirming the question.

Who changes it: Agent via pull request (issue 113).

Rules: It proposes only; an accepted match is just one more candidate that the router checks like any other. Nothing is reused silently.

Why it matters: It saves building duplicate models and writes down the scope check that reuse needs.

All files and terms ›
3
Data check and click

The request lists the data it needs from the catalogue with each source's licence and personal-data status. The owner then sees one click screen with the sources, the confirmed licences, the pre-registration and the reviewer's verdict, and approves the download and the single test run with one click.

To pass this step

Every licence verified from the owner's confirmation list; personal data decided; a passing design review ('stands'); a committed permit.

Who

agent / owner

Request C, for real

Licence for Eurostat sts_inppd_m confirmed by the owner (entry in force 07-12-2026). First real owner click on 08-12-2026 at 19:22 UTC, click c-20261208-f63559d7fe72, approving the download, the later hold-out download and the single run.

Files mentioned (click to read what each one is)
pipeline_data.py PRIVATE REPOSITORY Pipeline data step

model/pipeline_data.py

What it is: Finds candidate sources in the catalogue, builds the download plan the owner sees at the click, and runs the downloads.

What is inside: About 1,080 lines: find_sources, list_sources, download_plan (sources, licence status, personal data, blocked reasons), download and download_holdout.

Who changes it: Agent via pull request.

Rules: Downloads run on Aram's Mac only and refuse a click the app did not write.

Why it matters: It links each model to exactly the approved data.

All files and terms ›
licence_confirmations.json PRIVATE REPOSITORY Owner licence confirmations

playtest_db/licence_confirmations.json

What it is: The project owner's list of data licences that the owner has checked and confirmed, source by source and series by series.

What is inside: Each entry: source, date confirmed, the licence text and URL copied word for word, evidence (page, date read, quote) and an explicit list of series codes. On main at 08-12-2026: Eurostat (confirmed 07-12-2026 for lc_lci_lev, sts_inppd_m, sts_copi_q, bd_size; EU and EFTA countries) and the six Latvian open-data files (CC0, confirmed 08-12-2026).

Who changes it: Only the project owner adds an entry. The agent researches a licence page and proposes an entry; the owner accepts it before it is committed.

Rules: No wildcards. If the source's licence text or URL changes later, the entry lapses. A source without a licence URL cannot be confirmed. No click is possible on an unverified licence.

Why it matters: It is the legal gate before any data reach a model that might answer a question.

All files and terms ›
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
4
Download

The data are downloaded on Aram's Mac only, cut at 31-12-2025. Raw files are never changed, and each file's size, fingerprint and time are recorded.

To pass this step

Provenance recorded and committed; the date cut applied; the file name is the pipeline's own.

Who

app (on Aram's Mac)

Request C, for real

08-12-2026 at 19:28 UTC: one file downloaded under the click, cut at 31-12-2025, provenance committed.

Files mentioned (click to read what each one is)
pipeline_data.py PRIVATE REPOSITORY Pipeline data step

model/pipeline_data.py

What it is: Finds candidate sources in the catalogue, builds the download plan the owner sees at the click, and runs the downloads.

What is inside: About 1,080 lines: find_sources, list_sources, download_plan (sources, licence status, personal data, blocked reasons), download and download_holdout.

Who changes it: Agent via pull request.

Rules: Downloads run on Aram's Mac only and refuse a click the app did not write.

Why it matters: It links each model to exactly the approved data.

All files and terms ›
5
Pre-registration and review

The full test plan is generated from a template and committed before any run: data and dates, label, inputs, model, baselines, main measure, pass rule, smallest detectable gain, preference position. An independent reviewer checks the design; the plan is locked and the test step gets a permit.

To pass this step

No placeholder left; design review 'stands'; lock and permit committed.

Who

agent / reviewer / owner

Request C, for real

Pre-registration generated 08-12-2026 at 16:50 UTC and committed (404d729). An earlier review of the 23-country version stood with corrections (Slovakia publishes no series), so it was rebuilt; the review of the 22-country version 'stands' at 19:08 UTC; lock, review and permit committed (fa7100e). Smallest detectable gain 0.0888, sd estimate 0.3531.

Files mentioned (click to read what each one is)
pipeline_templates.py PRIVATE REPOSITORY Model templates and pre-registration generator

model/pipeline_templates.py

What it is: Turns a pipeline request into a pre-registration file from one of the standard templates.

What is inside: Templates: event_classification (firms or tenders, an event), range_forecast (a series change), reference_class (country x industry rate), plus existing_family for retesting older models. Output: model/preregistrations/<request_id>.md, prose plus one machine-readable JSON block.

Who changes it: Agent via pull request.

Rules: Pinned (Q24) until B's and C's tests have read.

Why it matters: It makes every new model's pre-registration follow the same rules, with the 2026 hold-out fixed.

All files and terms ›
pipeline_review.py PRIVATE REPOSITORY Pipeline reviewer step

model/pipeline_review.py

What it is: Builds the package for an independent reviewer and records the verdict.

What is inside: The package holds the owner's reviewer prompt word for word, the task scope and the pre-registration or result, each with its SHA-256.

Who changes it: Agent via pull request; the verdict comes from a reviewer who did not write the work.

Rules: It calls no model API and does not decide the verdict.

Why it matters: It puts the review rule into the pipeline itself.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
6
Fit, seal, test once

The model is fitted on data before 2026, frozen, and its forecast for 31-12-2025 is sealed. The test step then reads the 2026 hold-out exactly once through the guard; if 2026 is not yet published it records 'test pending' and reads nothing.

To pass this step

Sealed forecast committed before the test; one read only; no rerun or threshold change; the result reviewed.

Who

app (on Aram's Mac) / reviewer

Request C, for real

08-12-2026: fitted at 19:28 UTC on 40,594 rows (124 series); forecast sealed at 19:34 UTC (124 rows); test at 19:35 UTC ended 'test pending' until 2026 is published for the 22 countries, with a ledger line and no 2026 read. The real test follows after Eurostat publishes December 2026 (about February 2027).

Files mentioned (click to read what each one is)
pipeline_fit.py PRIVATE REPOSITORY Pipeline fit step

model/pipeline_fit.py

What it is: Fits a new model with standard families and computes the test-time measures.

What is inside: range_forecast: empirical quantile range by group, against the naive pooled range; event_classification: logistic regression against the fit prevalence and a one-line rule; reference_class: partially pooled cell mean against the pooled mean.

Who changes it: Agent via pull request.

Rules: Standard libraries only (numpy, scipy, scikit-learn); pinned (Q24).

Why it matters: It is where each new model learns from data up to 31-12-2025.

All files and terms ›
pipeline_predict.py PRIVATE REPOSITORY Pipeline predict step (sealed forecast)

model/pipeline_predict.py

What it is: Writes the frozen model's forecast and its seal once, after the fit and before the test.

What is inside: Output: model_store/pipeline/outputs/<request_id>.forecast.json and .seal.json (tracked); for firm-level models the rows stay local with only the seal tracked.

Who changes it: Agent via pull request; run by the owner, who commits the outputs.

Rules: Runs once; an existing file is refused; the test refuses if the sealed output changed.

Why it matters: The forecast is fixed in public before the 2026 outcomes exist, so it can be checked later.

All files and terms ›
pipeline_test_step.py PRIVATE REPOSITORY Pipeline test step

model/pipeline_test_step.py

What it is: The single registered test of a new model: one hash-locked read of the 2026 hold-out through the guard, then the pre-registered measures.

What is inside: Builds the hold-out permit, lists earlier reads of the same data, reads once, scores. If 2026 is not yet published it records "test pending".

Who changes it: Agent via pull request; run only through 'aia_model.py pipeline <id> test' on Aram's Mac.

Rules: Pinned by hash in every pre-registration; pinned on main (Q24). A second read is refused. Running the file directly would spend the single read and skip checks.

Why it matters: It is the one moment a new model meets unseen data.

All files and terms ›
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
7
Register and freeze

The model is entered in master.json with its fingerprint, tested scope, limits and preference position, through a reviewed pull request. Before its test it is registered as 'pending result'.

To pass this step

Registry change reviewed; additive keys only.

Who

app / owner / reviewer

Request C, for real

Not yet: the pending entry (runbook E9.14) is the next step for C; the final entry comes after the 2026 test and its result review.

Files mentioned (click to read what each one is)
pipeline_register.py PRIVATE REPOSITORY Pipeline register step

model/pipeline_register.py

What it is: Enters a tested (or test-pending) model into master.json with its scope and outputs.

What is inside: Scope and outputs are derived from the locked pre-registration and the download provenance, never from the caller. Czech firm and tender outputs are rank only.

Who changes it: Agent via pull request; the registry change goes through a reviewed pull request merged by the owner.

Rules: Writes the tracked master.json only with --confirm-tracked-registry.

Why it matters: It makes the new model available to the router for later questions.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
8
Reuse

A similar later question goes back to the router. Inside the registered scope the same model answers, with no new build.

To pass this step

'Tested' only inside the registered scope, and only after the test passed.

Who

app

Request C, for real

Not yet: after registration, the same question will be answered 'estimate, untested' with a direction per series; after a passed test, the range becomes 'tested'.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›

State as of 08-12-2026. Written from the AIA repository, the binding model plan and the project owner's rulings. Every file named here is explained where it appears and under Files and terms.
