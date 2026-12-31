<!-- Text of the MVP Map page, version 1798683206-3c8f, exported 31 Dec 2026. Drawn, not edited. -->

# Models and Database > System map  (#modelsdb)

MODELS AND DATABASE
System map

The master software we are building, part by part. Click a box to read about it in the panel; click a box at the right edge to go one level deeper. The path above the map takes you back up. Rules are on their own page (Rules and safeguards).

AIA master software
Open all
Close all
PARTIAL
AIA master software
question in, tested answer out
BUILT
Question entry
app Questions tab + question layer
BUILT
Questions tab
question_tab.py
BUILT
Rules draft
question_record.py, offline
BUILT
Optional Claude draft
question_llm.py, off by default
BUILT
Question matcher
question_matcher.py, rules only
PROPOSED
Deep Research
proposed · not in MODEL_PLAN.md
DONE
+9
Router and answer
router.py, answer_record.py
PARTIAL
+10
Model library
master.json, 8 families
PARTIAL
New-model pipeline
pipeline_*.py, 8 steps
BUILT
Pipeline request
aia.pipeline_request/1
DONE
Step 1: question
structured record + spec
DONE
Step 2: router check
is a model in scope?
DONE
› 2
Step 3: data check
sources, licences, one click
DONE
Step 4: download
on Aram's Mac only
DONE
› 3
Step 5: pre-registration
written and locked first
TEST PENDING
› 2
Step 6: fit and test once
fit, predict, test
TEST PENDING
› 1
Step 7: register and freeze
master.json entry
TEST PENDING
Step 8: reuse
back to step 2
PARTIAL
› 5
Runbook block E
RUNBOOK_31-12.md §7
BUILT
+5
Database
master.db + holdout_2026.db + stores
BUILT
Maps and report
AIA_SW desktop app
BUILT
Sociomap / indicator map
map_canvas.py, layout.py
BUILT
Modelling tab
modelling_tab.py, scenario.py
BUILT
Context-risk axis
risk.py, Risks sheet
BUILT
Report
report_tab.py, report_docx.py
DONE
+4
Agent and review workflow
PRs, review, merge, CI
PROPOSED
proposal, not in our specification
Deep Research

proposed · not in MODEL_PLAN.md

Shown on For executives (the flow of 7 Dec): research on every study into the client's market, competitors and pain points, run by the AI researcher (AIVyzkumnik) and checked by a person. It is not in our model plan yet; this box shows where it can join the system without breaking a rule.

1. Context for the map and the report. Every finding is quoted with its source and tagged 'sourced', never 'tested'. The report already has a chapter for what the map cannot show; research fills it.

2. Help for new models. When the router answers 'no data', research can help write the request for a new model and find candidate data sources with their licence pages. The project owner still confirms every licence and approves the model with the one click.

3. Limits. Research never chooses a model, sets a standing or produces a number in an answer. Only the question text may leave our machine; client names and figures need the owner's ruling first (open question Q-CLIENTNAME on the Decisions tab).

Not part of the design yet: storing research findings in master.db as model inputs (master.db holds dated register events; a model can use a new input only through a new pre-registered version with its own 2026 test); 'the models keep learning' (registered models are frozen); and a second research round when an answer is 'not sure enough' (the system starts a new model only when the router answers 'no data' or an input is not covered).

Open the related tab ›

Files mentioned (click to read what each one is)
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
master.db ARAM'S MAC ONLY The master database

playtest_db/master.db

What it is: One shared data layer across countries and sources: companies, identifiers, links between companies, dated events, financial statements, observations, each row with its source snapshot.

What is inside: SQLite, at most 60 GB by owner ruling. Built on the Mac on 07-12-2026 with every build check passed: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies. It stores events, never outcome labels; every row carries known_at (when it became known). Version 1 holds Czech insolvency-case counts per company (no case numbers or persons) and Latvian SIA and AS firms.

Who changes it: Built only by playtest_db/build_master_db.py, run by the project owner on the Mac.

Rules: Read only through master_access.py. No natural persons and no sole traders. No Czech or Latvian event dated after 31-12-2025 is ingested before the version-54 stage-1 seal. The held source files it reads from are never changed.

Why it matters: It is the data base the router and all new firm models read from, with the time cut built in.

All files and terms ›
Connected to
Row 4: no data
Step 3: data check
Licence confirmations
Sociomap / indicator map
Report
Status:
PASSED
BUILT
DONE
PARTIAL
TEST PENDING
DRAFT
NOT PASSED
WITHDRAWN
NOT BUILT
PROPOSED
Dashed box = a proposal that is not in our specification yet.
The whole map as text
BUILT Question entry app Questions tab + question layer

This is where a person types a question in plain English or Czech. The system proposes a structured version of it, the person checks every field, fixes what is wrong and confirms. Only a confirmed record goes further. Nothing in this layer ever picks a model, a standing or a number.

The question layer exists so that a free-text question is turned into something a computer can check against the model library without guessing. The confirmation step is the safety catch: a wrong proposal is corrected by a person, not passed on silently.

Built and in use on Aram's Mac since early December; on 08-12-2026 it took the first real question (request C) from text to a confirmed record.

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
question_llm.py PRIVATE REPOSITORY Optional Claude API draft of a question

model/question_llm.py

What it is: An optional, opt-in layer that asks the Claude API to draft the question record from the question text.

What is inside: About 490 lines. It is used only when every gate holds: the caller opts in (command line, owner only), the API key is set in the environment, and a privacy confirmation is set. Only the question text is sent. Any draft is checked by question_record.py; on any failure the rules draft is used. A twin file, question_llm_match.py, does the same for the matcher.

Who changes it: Agent via pull request; approved by the owner (ruling A10) as the only use of the Claude API.

Rules: Key from an environment variable only, never written or logged. No client-confidential text before the client-release review. Off by default; not in the app.

Why it matters: It makes free-text questions easier to enter without letting a language model decide anything.

All files and terms ›
question_matcher.py PRIVATE REPOSITORY The question matcher (rules)

model/question_matcher.py

What it is: Spots when a new question is an existing catalogue question in other words, or fits a registered model's scope, so an existing model can be reused instead of building a new one.

What is inside: About 420 lines, standard library only, no network. Each proposed match lists the fields that match and differ, a class (same or similar) and reasons from fixed templates. The owner accepts or rejects each match when confirming the question.

Who changes it: Agent via pull request (issue 113).

Rules: It proposes only; an accepted match is just one more candidate that the router checks like any other. Nothing is reused silently.

Why it matters: It saves building duplicate models and writes down the scope check that reuse needs.

All files and terms ›
BUILT Questions tab question_tab.py

The app page where the person asks, checks the proposed record in a form, and confirms. After confirmation it shows the answer: each statement with its tier and standing, the options flagged bad, the order of the rest, reasons, quoted limits and always the 'internal only' label. It also lists pipeline requests and carries the owner's approval click and the step buttons of the pipeline.

The information date (as_of) is required and is never filled in automatically: a record without it cannot be confirmed. The answer has no export, save or print path, and any copied text starts with the internal-only banner.

There is no 'Recommended' label: the first option of an order is shown with the standing of that order. Every tier and limit is explained in plain words on hover.

Files mentioned (click to read what each one is)
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
HOW_TO_READ_AN_ANSWER.md PRIVATE REPOSITORY How to read an answer (EN/CZ)

docs/HOW_TO_READ_AN_ANSWER.md

What it is: A one-page guide for colleagues on reading an answer in the app.

What is inside: Explains the tiers, the four standings, statement kinds (tested, sourced, assumed), why a chance is often refused, and the "earlier reads" mark.

Who changes it: Agent via pull request.

Rules: If it differs from the app, the app is right.

Why it matters: It helps non-specialists read answers correctly.

All files and terms ›
BUILT Rules draft question_record.py, offline

The default way to turn text into a proposed record: fixed rules, no language model, works offline. It recognises the 20 catalogue question types, countries, outcomes, horizons and named data series (for example a Eurostat dataset and sector codes). It never sets the information date; the person must.

It is the fallback that always works, also when the optional Claude draft is off or fails. A series option is written in one standard form (source, dataset code, dimensions), so the router can check it against a model's datasets.

Files mentioned (click to read what each one is)
question_record.py PRIVATE REPOSITORY The question layer (rules)

model/question_record.py

What it is: Turns a free-text question (English or Czech) into a proposed structured question record, and checks and seals records.

What is inside: About 1,070 lines. Uses fixed keyword and pattern rules, no language model. The record holds question type, unit, outcome and horizon, as-of date, countries and options. The user must confirm the proposed record before the router reads it.

Who changes it: Agent via pull request (track S1).

Rules: Neither it nor the optional Claude draft ever chooses a model, a standing or a number.

Why it matters: Every question enters the system through this record, so it fixes exactly what was asked.

All files and terms ›
system_interfaces.md PRIVATE REPOSITORY System interfaces spec

model/design/system_interfaces.md

What it is: The contract between all parts: question record, model-library entry, route decision, pipeline request, answer record and hold-out access.

What is inside: About 2,070 lines. Each record has a schema tag (aia.question/1, aia.route/2, aia.answer/2, aia.pipeline_request/1, aia.owner_click/1, aia.holdout_permit/1, aia.holdout_read/1), fields, IDs and seals; module boundaries and file locations; who writes what. Version numbers 2.x; latest changes 2.13-2.17.

Who changes it: Owned by track S1; other tracks propose changes in their pull requests with a change-log line.

Rules: Minor versions only add; a major version changes the schema tag.

Why it matters: It keeps the app, router, pipeline and guard compatible without a shared library.

All files and terms ›
BUILT Optional Claude draft question_llm.py, off by default

An optional helper that asks the Claude API to propose the record from the text. It is gated and off by default; if any gate fails, the rules draft is used and the reason is recorded. Like the rules, it only proposes: it never chooses a model, a standing or a number, and the person still confirms.

Approved by the owner on 01-12-2026 (ruling A10) under the plan's privacy conditions. Text that names a sole trader stops the call. It was built for the command line (#73) and as an optional matcher (#155); it is not needed for 31-12.

Files mentioned (click to read what each one is)
question_llm.py PRIVATE REPOSITORY Optional Claude API draft of a question

model/question_llm.py

What it is: An optional, opt-in layer that asks the Claude API to draft the question record from the question text.

What is inside: About 490 lines. It is used only when every gate holds: the caller opts in (command line, owner only), the API key is set in the environment, and a privacy confirmation is set. Only the question text is sent. Any draft is checked by question_record.py; on any failure the rules draft is used. A twin file, question_llm_match.py, does the same for the matcher.

Who changes it: Agent via pull request; approved by the owner (ruling A10) as the only use of the Claude API.

Rules: Key from an environment variable only, never written or logged. No client-confidential text before the client-release review. Off by default; not in the app.

Why it matters: It makes free-text questions easier to enter without letting a language model decide anything.

All files and terms ›
BUILT Question matcher question_matcher.py, rules only

Many new questions are an existing catalogue question in other words. The matcher spots this and proposes the matching question type or model, so an existing model can be reused instead of building a new one. It only proposes: a match counts only after the owner accepts it, and then the router still checks it like any other candidate.

It is the written 'scope check' of pipeline step 2: it lists which fields differ and which transfer test would be needed. It reads nothing from the master database and writes no free text, only fixed reason templates.

With today's registry an accepted match changes no answer standing, because only the two D4 variants carry a scope and they are already offered by scope. It becomes effective as more models get scope keys. Built 05-12-2026 (#141); the app's accept or reject step followed (#167).

Files mentioned (click to read what each one is)
question_matcher.py PRIVATE REPOSITORY The question matcher (rules)

model/question_matcher.py

What it is: Spots when a new question is an existing catalogue question in other words, or fits a registered model's scope, so an existing model can be reused instead of building a new one.

What is inside: About 420 lines, standard library only, no network. Each proposed match lists the fields that match and differ, a class (same or similar) and reasons from fixed templates. The owner accepts or rejects each match when confirming the question.

Who changes it: Agent via pull request (issue 113).

Rules: It proposes only; an accepted match is just one more candidate that the router checks like any other. Nothing is reused silently.

Why it matters: It saves building duplicate models and writes down the scope check that reuse needs.

All files and terms ›
question_matcher.md PRIVATE REPOSITORY Question matcher design

model/design/question_matcher.md

What it is: Design note for the matcher that spots repeated or similar questions.

What is inside: Purpose and limits, input and output, owner decision, the router as gate, the rules-only matcher, the optional Claude API matcher with its gates, privacy, evaluation on a set of paraphrase pairs.

Who changes it: Agent drafts; owner rulings recorded (issue 113).

Why it matters: It explains how reuse of existing models works.

All files and terms ›
PROPOSED Deep Research proposed · not in MODEL_PLAN.md

Shown on For executives (the flow of 7 Dec): research on every study into the client's market, competitors and pain points, run by the AI researcher (AIVyzkumnik) and checked by a person. It is not in our model plan yet; this box shows where it can join the system without breaking a rule.

1. Context for the map and the report. Every finding is quoted with its source and tagged 'sourced', never 'tested'. The report already has a chapter for what the map cannot show; research fills it.

2. Help for new models. When the router answers 'no data', research can help write the request for a new model and find candidate data sources with their licence pages. The project owner still confirms every licence and approves the model with the one click.

3. Limits. Research never chooses a model, sets a standing or produces a number in an answer. Only the question text may leave our machine; client names and figures need the owner's ruling first (open question Q-CLIENTNAME on the Decisions tab).

Not part of the design yet: storing research findings in master.db as model inputs (master.db holds dated register events; a model can use a new input only through a new pre-registered version with its own 2026 test); 'the models keep learning' (registered models are frozen); and a second research round when an answer is 'not sure enough' (the system starts a new model only when the router answers 'no data' or an input is not covered).

Files mentioned (click to read what each one is)
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
master.db ARAM'S MAC ONLY The master database

playtest_db/master.db

What it is: One shared data layer across countries and sources: companies, identifiers, links between companies, dated events, financial statements, observations, each row with its source snapshot.

What is inside: SQLite, at most 60 GB by owner ruling. Built on the Mac on 07-12-2026 with every build check passed: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies. It stores events, never outcome labels; every row carries known_at (when it became known). Version 1 holds Czech insolvency-case counts per company (no case numbers or persons) and Latvian SIA and AS firms.

Who changes it: Built only by playtest_db/build_master_db.py, run by the project owner on the Mac.

Rules: Read only through master_access.py. No natural persons and no sole traders. No Czech or Latvian event dated after 31-12-2025 is ingested before the version-54 stage-1 seal. The held source files it reads from are never changed.

Why it matters: It is the data base the router and all new firm models read from, with the time cut built in.

All files and terms ›
DONE Router and answer router.py, answer_record.py

The router reads a confirmed question record and checks it against every registered model, in a fixed order of rules. It gives each part of the answer one standing: no output (a product limit forbids it), tested, estimate untested, or no data. If no model covers the question, it writes a request for a new model. Every routed answer is sealed with fingerprints of the question, the registry and the router code.

The router is plain Python over the registry file master.json, with no machine learning and no language model inside it, so the same question and registry always give the same answer. It was built and tested on a synthetic registry first (track S1), then pointed at the real master database on the Mac.

Its key promise: it never shows an out-of-scope answer as tested, never relaxes a product limit (with one written exception, A2), and never gives a chance or an amount when the standing is only 'estimate, untested'.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
answer_record.py PRIVATE REPOSITORY The answer builder

model/answer_record.py

What it is: Builds the answer record a user sees from the question and the router's sealed decision.

What is inside: About 450 lines. One statement per part and output, each with its tier and standing; tier-1 flags only from a tested flag; the order of the remaining options (never "Recommended"); reasons per option; the quoted limits that removed an output; the models used; the link to the decision by its seal; the fixed label "internal research only; not for client use"; and its own seal.

Who changes it: Agent via pull request (track S1).

Rules: The internal-only label is constant (AUDIT section 13 NO GO).

Why it matters: It is what turns a model result into a readable, sealed answer with honest standings.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
master.py PRIVATE REPOSITORY The master model command

model/master.py

What it is: The Python program that reads master.json and runs every model command. It is called through aia_model.py.

What is inside: About 490 lines. Commands: status (every model, stage, checksum, last run), questions, question <n>, run <model> <step> (every run is logged), log, and the newer propose, ask, requests and pipeline commands of the question path.

Who changes it: Code written by the agent through pull requests; run by the project owner on the Mac.

Why it matters: It is the one door through which models are run and logged.

All files and terms ›
DONE Question record aia.question/1

The structured form of a question that the router reads. It holds the question type (one of 20, or 'unseen'), one or more parts, the countries, the information date (as_of), any named companies or tenders, the options compared, and who confirmed it. Each part has one unit (firm, tender, country x industry, region x industry, series, scenario or client data), one outcome and a horizon, and is routed on its own.

For a named firm, its country, legal form and cohort are read from the master database as known at the information date, never taken from what the user typed. Only legal entities may be named: companies, public bodies, listed issuers; never natural persons or sole traders.

The original free text is held in memory only; written copies keep a fingerprint (hash) of it instead. Client figures are never inline: an exposure sheet is referenced by its local path and hash.

Options must stay inside the part's countries; an option outside them alone gets 'no data' with the reason, and the rest of the part is answered.

Files mentioned (click to read what each one is)
system_interfaces.md PRIVATE REPOSITORY System interfaces spec

model/design/system_interfaces.md

What it is: The contract between all parts: question record, model-library entry, route decision, pipeline request, answer record and hold-out access.

What is inside: About 2,070 lines. Each record has a schema tag (aia.question/1, aia.route/2, aia.answer/2, aia.pipeline_request/1, aia.owner_click/1, aia.holdout_permit/1, aia.holdout_read/1), fields, IDs and seals; module boundaries and file locations; who writes what. Version numbers 2.x; latest changes 2.13-2.17.

Who changes it: Owned by track S1; other tracks propose changes in their pull requests with a change-log line.

Rules: Minor versions only add; a major version changes the schema tag.

Why it matters: It keeps the app, router, pipeline and guard compatible without a shared library.

All files and terms ›
question_record.py PRIVATE REPOSITORY The question layer (rules)

model/question_record.py

What it is: Turns a free-text question (English or Czech) into a proposed structured question record, and checks and seals records.

What is inside: About 1,070 lines. Uses fixed keyword and pattern rules, no language model. The record holds question type, unit, outcome and horizon, as-of date, countries and options. The user must confirm the proposed record before the router reads it.

Who changes it: Agent via pull request (track S1).

Rules: Neither it nor the optional Claude draft ever chooses a model, a standing or a number.

Why it matters: Every question enters the system through this record, so it fixes exactly what was asked.

All files and terms ›
BUILT Firm facts reader master_access.router_reader

For questions about named firms, the router reads four facts from master.db: country, legal form, registration date, and whether the firm is deleted, as known at the information date. It reads nothing dated after 31-12-2025 and refuses rather than guesses when a date is malformed.

It is used only when the setting AIA_MASTER_DB names the database file; without it every firm part answers 'no data, attributes not available'. Each call is logged without any identifier. It reads no insolvency-register row.

Built 03-12-2026 (gap G10, #97); the owner ruled there is no silent fallback and four attributes are enough for now.

Files mentioned (click to read what each one is)
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
DONE Matching order rows 1-4 (+ final row 5)

For each part and each requested output (flag, rank, chance, amount, range, direction) the router checks the rows in a fixed order; the first that applies decides. Row 1 is checked first on purpose, so a limit on one model can never be bypassed by falling through to another.

A final row 5 catches any output the earlier rows do not allow, for example a chance at row 3: it answers 'no output' with the reason 'output not allowed at this standing'.

A tier-1 flag needs row 2 and a tested flag; an order is 'tested' only if the order itself was tested, otherwise 'estimate, untested'.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
DONE Row 1: product limit no output (product limit)

If a product limit registered at answer time forbids the output, the answer is 'no output', with the limit quoted. Example: Czech insolvency output is a ranking only, so a request for a Czech per-company chance gets 'no output' and the reason.

The router applies the limits of any model that covers the question, not only the one it would pick. Limits are stored both as text (product_limits) and in a machine-checkable form (limits) in master.json.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
DONE Row 2: tested inside tested scope and window

If every field of the question lies inside a model's tested scope (country, legal form, cohort, unit, outcome, horizon) and the date lies inside its tested window, the statement is 'tested', within the product limits. Example: a Latvian SIA asked about at 31-12-2025 for formal insolvency within six months is inside the D4 Latvian model's tested scope.

Since version 2.9 the unit's available inputs must also be covered by the model's test (input coverage). The first eligible candidate in preference order decides.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
DONE Row 3: estimate, untested rank or direction only

If a field lies outside the tested scope but a passed transfer test covers every differing field, or the model is in scope but its test is still pending, the answer is 'estimate, untested': a rank or a direction only. It never carries a per-entity chance or an amount of money. Request C's new model will answer this way until its 2026 test.

A rule written in a model's pre-registration is not enough for reuse outside scope: only a passed transfer test is (owner answer 3f(4)). A Latvian chance never appears at row 3.

Row 3 also covers the sealed internal live rankings after 2025 (exception A2/A9).

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
DONE Row 4: no data names the data and model needed

If no model covers the part, or the data cannot be read, the answer is 'no data', and it names the data and the model that would be needed. At this row the router writes a pipeline request for a new model, which is how the new-model pipeline starts.

No request is written for a question dated after 31-12-2025, because a model built from it could never answer it (it uses no 2026 inputs). A question of type 'unseen' always lands here. On 08-12-2026 request C's question landed here and its request was drafted.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
pipeline_common.py PRIVATE REPOSITORY Pipeline shared pieces

model/pipeline_common.py

What it is: Shared code for the pipeline: canonical JSON, hashes, IDs, the request and its states, the owner-click check and the 2026 bounds.

What is inside: About 680 lines, standard library only.

Who changes it: Agent via pull request.

Rules: Pinned (owner Q24): no change on main until requests B and C have had their tests read (2027).

Why it matters: Every other pipeline step relies on its hashing and state rules.

All files and terms ›
DONE Candidates and preference questions.<n>.candidates

Each question type lists its candidate models in a fixed preference order. Some models also come in 'by scope': D4 is offered to every firm question about formal insolvency within six months, whatever the type number, and pipeline models route by their registered scope. Where several cover a question, the preference position decides, and it is fixed in the model's pre-registration before its 2026 test.

The preference order is never set by the best result on data already seen, because a big library would then pick lucky models (rule 4.1).

Dataset match (version 2.8): a pipeline series model covers a series question only for its own datasets; with two rival datasets and none named, the answer fails closed to 'no data'.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
DONE Global rules G1-G6 hard-coded in the router

Six rules apply whatever the registry says. G1: every answer is internal only. G2: Czech firm-level output is a rank and a top-tenth flag only, no chance. G3: a Latvian chance needs the calibration gate and a re-check valid for the window. G4: the event is named ('formal insolvency declared within six months'), never 'failure risk', and no causal claims. G5: an amount of money needs its own calibration on separate data. G6: no 2026 outcome row is read for routing.

Hard-coding these rules means a mistaken registry edit cannot switch them off. Until a model has a separate amount calibration, the router refuses every amount.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
BUILT Input coverage MODEL_PLAN 3g, interface 2.9

A model is 'tested' only for the inputs it was tested with. If a firm or a client dataset lacks an input, the router uses the model only if its test covered that missing pattern. Otherwise the answer is 'no data' with a request for a reduced model; a missing value is never simply passed to a frozen model.

Colleagues asked (04-12-2026): a model learned from inputs a, b, c; a firm has only b, c, d. The owner ruled on 05-12-2026 that the uncovered model is not used. A reduced variant or a new model is a new pipeline request with its own 2026 test.

The sealed internal live rankings are exempt from this check until the owner rules. Built by #142 (05-12-2026).

Files mentioned (click to read what each one is)
input_coverage.md PRIVATE REPOSITORY Input coverage rule

model/design/input_coverage.md

What it is: Design note for the rule that a model counts as tested only for the inputs it was tested with.

What is inside: Terms, coverage levels, what today's models covered (D4 Czech 13 features, Latvian 22), checks for register-fed and client-data models, router order, registry keys, owner questions.

Who changes it: Agent drafts; approved by the owner on 05-12-2026 (PR #131).

Why it matters: It stops a model from being called tested for a firm that lacks some of its inputs.

All files and terms ›
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
DONE Exceptions A2 and A9 sealed live rankings after 2025

A9: a question dated after 31-12-2025 gets 'no data', except the two sealed D4 internal live rankings (the Czech one of version 54 and the Latvian one of version 62). A2: those rankings may be shown after D4's tested window, internal only, as a rank, labelled 'untested for this period'. This is the only case where the router relaxes a product limit.

Both rulings were made by the owner on 01-12-2026 under the re-signed U1 decision spec (carve-out U1-11) and are to be revisited at the January client release. No chance is ever shown under them.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
U1.md PRIVATE REPOSITORY U1 decision specification: company failure flags and group rates

model/decision_specs/U1.md

What it is: The signed decision specification for one use case: what decision it supports and under which rules.

What is inside: Covers: Company failure and insolvency flags (route A). Now carried by version 50 (D4); older failure models withdrawn as insolvency evidence. Re-signed with U1-11: internal research rankings (rank and top-tenth flag, no chance) are allowed. A table of use case, models, questions and sources, then numbered rules (U1-1, U1-2 ...).

Who changes it: Drafted by the agent from repository text; decided and signed by the project owner.

Rules: Signed by the project owner on 29-11-2026 (AUDIT gate N1). Changes need a new signature. Nothing on the page authorises a run or client output.

Why it matters: A use case may be built or answered only inside its signed specification (AUDIT gate N1).

All files and terms ›
DONE Sealing SHA-256 of each decision

Every routed answer is sealed: the router writes a decision record with the question, the facts read, each model checked and why, the standing given, and SHA-256 fingerprints of the registry file and the router code. Any later change to these would show.

The answer record carries the decision's seal, so an answer can always be traced back to exactly which registry and router code produced it. Decisions and answers stay on the Mac (not in git).

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
answer_record.py PRIVATE REPOSITORY The answer builder

model/answer_record.py

What it is: Builds the answer record a user sees from the question and the router's sealed decision.

What is inside: About 450 lines. One statement per part and output, each with its tier and standing; tier-1 flags only from a tested flag; the order of the remaining options (never "Recommended"); reasons per option; the quoted limits that removed an output; the models used; the link to the decision by its seal; the fixed label "internal research only; not for client use"; and its own seal.

Who changes it: Agent via pull request (track S1).

Rules: The internal-only label is constant (AUDIT section 13 NO GO).

Why it matters: It is what turns a model result into a readable, sealed answer with honest standings.

All files and terms ›
DONE Answer record answer_record.py, aia.answer/2

The answer the person sees, built from the sealed decision: per statement its tier and standing, the options flagged bad, the order of the rest, reasons, quoted limits, and the internal-only label. Shown in plain words in the app, with a how-to-read guide in Czech and English.

An answer from a model whose test is pending says 'estimate, untested' and gives only a direction, for example 'producer prices, [country]: up (estimate, untested)'. A model that failed its test gives no output for that outcome.

Files mentioned (click to read what each one is)
answer_record.py PRIVATE REPOSITORY The answer builder

model/answer_record.py

What it is: Builds the answer record a user sees from the question and the router's sealed decision.

What is inside: About 450 lines. One statement per part and output, each with its tier and standing; tier-1 flags only from a tested flag; the order of the remaining options (never "Recommended"); reasons per option; the quoted limits that removed an output; the models used; the link to the decision by its seal; the fixed label "internal research only; not for client use"; and its own seal.

Who changes it: Agent via pull request (track S1).

Rules: The internal-only label is constant (AUDIT section 13 NO GO).

Why it matters: It is what turns a model result into a readable, sealed answer with honest standings.

All files and terms ›
HOW_TO_READ_AN_ANSWER.md PRIVATE REPOSITORY How to read an answer (EN/CZ)

docs/HOW_TO_READ_AN_ANSWER.md

What it is: A one-page guide for colleagues on reading an answer in the app.

What is inside: Explains the tiers, the four standings, statement kinds (tested, sourced, assumed), why a chance is often refused, and the "earlier reads" mark.

Who changes it: Agent via pull request.

Rules: If it differs from the app, the app is right.

Why it matters: It helps non-specialists read answers correctly.

All files and terms ›
PARTIAL Model library master.json, 8 families

The library is the list of every model the system may use, kept in one file, master.json. Each model is narrow: it answers one kind of question, for named countries, units and dates, and only inside the scope where it was tested. Today one family has passed a single clean test on unseen 2026 data (insolvency_d4); others passed older tests on past years or did not pass; one new model (request C) waits for its 2026 test.

A model that is not listed in master.json does not exist for the app or a report. Entries only grow: keys are added, existing ones keep their meaning, and every change goes through a reviewed pull request.

Eight families are registered: company_failure, insolvency_d4 (stored as company_insolvency_d4), industry_profit (industry_profit_by_country), cost_and_price (cost_and_price_paths), tender, deals, labour and entities. A large library is treated as a multiple-testing problem: where several models cover a question, a preference position fixed before the test decides, never the best result on data already seen.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
PARTIAL Registry file master.json

The single definition of every model: what it predicts, its versions, frozen files, status and test result, and, for models that may answer, a 'scope' saying exactly where it was tested and which outputs its limits allow. A model without a scope never answers; today only the two D4 variants have one, with request C's entry to follow at registration.

Changes are additive and go through reviewed pull requests. The router records the file's SHA-256 with every answer.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PARTIAL 20 client question types master.json questions 1-20

The catalogue of 20 business questions the system is designed for, each with its route (A entity, B range, C reference class, scenario, or client data only) and its candidate models. As of 08-12-2026 only questions 6, 7 and 16 have a model that passed a test: 6 and 7 only inside D4's narrow scope, and 16 only on partly seen years. Any other question goes to the router and, without a covering model, becomes a pipeline request.

Routes: A is for a named company or tender (a near-yes/no outcome with thousands of recorded cases); B is for the client's own action that depends on a future cost or price (empirical ranges); C is for strategic choices with few recorded outcomes (base rates from similar past entries); scenario is 'what if X happens'; client data only is where nothing public records the outcome.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
PARTIAL Route A questions Q5, 6, 7, 10, 11, 16

Questions about a named company or tender. Q6 'Which supplier to choose?' and Q7 'Which customer or partner is safe to rely on?': passed, through insolvency_d4, inside its scope only. Q16 'Which tender or project to bid for?': passed (tender v21, partly seen years). Q5 'Which company to acquire?' (routes A and C, company_failure and deals): not passed. Q10 'Where do we stand among competitors?' and Q11 'Which competitor is the real threat?': withdrawn (company_failure).

The standing for Q6 and Q7 holds only for Czech s.r.o./a.s. or Latvian SIA/AS, formal insolvency, six months, and in Czechia as a ranking only. The older failure models behind Q10 and Q11 were withdrawn as insolvency evidence on 28-11-2026.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
TEST PENDING Route B questions Q3, 4, 14, 17, 18

Questions whose answer depends on a future cost, price or wage path. Q3 'Which storage unit or warehouse to buy?', Q4 'Buy, rent or build?', Q14 'When to invest: now or later?', Q17 'Which technology or equipment to buy?' (cost_and_price, plus company_failure for Q3 and Q17), Q18 'How many people to hire, and where?' (labour). None has a tested model yet. Q14 (request C) and Q4 (request B) are the first real pipeline models; C waits for its 2026 test, B is next for the click.

The older range tables did not pass (ranges too narrow after 2021), so route B answers rest on the new pipeline models.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT PASSED Route C questions Q1, 2, 8

Strategic choices with few recorded outcomes. Q1 'Which country to expand to?' and Q8 'Which sector or segment to enter?' (industry_profit): not passed. Q2 'Which region or city for a site?' (industry_profit, labour): not built. Request A (new-firm survival by country and industry) is the pipeline model planned for Q8; Q2 needs code changes first, proposed for January.

The only usable route C figure today is the three-year survival base rate of new firms (version 43).

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT BUILT Scenario questions Q12, 13

Q12 'Which scenario hits us hardest?' (cost_and_price) and Q13 'Which risks matter most?' (no model yet): not built as tested models. The app's scenario engine can shock map indicators, labelled 'direct first-round effect, no adaptation; not a bound and not a forecast'.

Files mentioned (click to read what each one is)
scenario.py PRIVATE REPOSITORY Scenario engine of the app

AIA_SW/src/aia/core/scenario.py

What it is: App code that makes modelled maps: a scenario changes a copy of the project, never the observed data.

What is inside: About 845 lines. A scenario can shock indicators for an affected region, shock a driver (such as electricity) that reaches indicators through each object's exposure, and show links learned from history. The unit follows the indicator: amounts move in %, rates in points.

Who changes it: Agent via pull request (design of 21-11-2026).

Rules: Hard rule: modelled is never observed. Learned links are shown, not applied, after they failed their held-out test.

Why it matters: It powers the Modelling tab's "what if" maps.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT BUILT Client-data questions Q9, 15, 19, 20

Questions no public data can answer: Q9 'Which product line to grow or drop?' (cost side through cost_and_price, product side from client data), Q15 'Which price level to set?', Q19 'How ready are we (digital, AI)?', Q20 'How do groups see us (brand, media)?' (survey data). They are answered by analysing the client's own data, with no model claim; not built as models.

Client figures stay on the local machine; future client-data models check input coverage per upload.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED insolvency_d4 company_insolvency_d4 (v50 ...)

Predicts whether a Czech or Latvian company will be formally declared insolvent within six months, with other exits (deletion, liquidation, merger) counted as competing events. It is the only family that has passed a single confirmatory test on data never seen before (the first half of 2026). Limits: Czechia gives a ranking only; Latvia may show chances, but only for the tested window.

Called D4 after the plan of the independent review of 28-11-2026 that asked for it. Scope: Czech s.r.o./a.s. and Latvian SIA/AS that were active and not already in proceedings at the forecast date.

Even the riskiest tenth of firms has a low insolvency rate over six months (well under 1 %), so the score is a ranking, not a verdict.

Files mentioned (click to read what each one is)
d4.py PRIVATE REPOSITORY Version 50 insolvency model (D4)

model/d4.py

What it is: The code of version 50 (plan D4): will a company be formally declared insolvent within six months, with other exits as competing events.

What is inside: Steps verify, build cz/lv, fit, rehearse, seal. One tree model and one age baseline per country (Czechia, Latvia), Platt calibration. Czech 13 features, Latvian 22.

Who changes it: Written before the lock; now frozen.

Rules: Sealed (CLAUDE.md rule 3): read or imported only, never edited.

Why it matters: It is the only model that has passed its single 2026 test so far.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
PASSED Version 50 single test, 29-11-2026

The single confirmatory test of the D4 models: fitted on years up to 2025, forecast made at 31-12-2025, and tested once on insolvencies of January to June 2026. Run once by the owner on 29-11-2026, reviewed (stands with corrections), sealed and closed: no rerun, refit or second test is allowed.

The model is gradient-boosted decision trees, compared with a baseline that uses only the firm's age. 'Passed' means three things: the test had at least 97 insolvencies; the AUC was clearly above 0.60; and the model clearly beat the age baseline. 'Clearly' means a one-sided bootstrap test at the 5 % level, with a Holm correction because two countries were tested.

Its rules were written down and locked before any 2026 outcome was read (pre-registration). Three amendments (50m, 50o, 50p) and two disclosure notes (50n, 50q) were added before the seal, all before any test outcome was seen.

Files mentioned (click to read what each one is)
d4.py PRIVATE REPOSITORY Version 50 insolvency model (D4)

model/d4.py

What it is: The code of version 50 (plan D4): will a company be formally declared insolvent within six months, with other exits as competing events.

What is inside: Steps verify, build cz/lv, fit, rehearse, seal. One tree model and one age baseline per country (Czechia, Latvia), Platt calibration. Czech 13 features, Latvian 22.

Who changes it: Written before the lock; now frozen.

Rules: Sealed (CLAUDE.md rule 3): read or imported only, never edited.

Why it matters: It is the only model that has passed its single 2026 test so far.

All files and terms ›
d4_test.py PRIVATE REPOSITORY The single version-50 test

model/d4_test.py

What it is: The script that ran the one confirmatory test of version 50 on 29-11-2026.

What is inside: Result: Czech AUC 0.681, Latvian AUC 0.847, both pass.

Who changes it: Run once by the project owner. Complete and closed.

Rules: Never run again by anyone (CLAUDE.md rule 2): no reruns, refits, threshold changes or confirmation tests. Test guards fail any session that loads it; CI never runs it.

Why it matters: Its one run is the evidence behind D4.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
PASSED Czech result AUC 0.681 vs age 0.533

Passed. AUC 0.681 (95 % interval 0.642-0.721) against 0.533 for the age-only baseline; gain 0.148. AUC is the chance that a firm that did go insolvent is ranked riskier than one that did not; 0.5 is a coin toss. Calibration failed (observed to predicted 1.23, chances about 20 % too low), so Czech output is a ranking and a top-tenth flag only, never a per-company percentage.

Calibration means whether a predicted '2 %' really happens about 2 % of the time. A Czech chance needs a later version that passes its own calibration gate and an owner ruling.

Files mentioned (click to read what each one is)
d4.py PRIVATE REPOSITORY Version 50 insolvency model (D4)

model/d4.py

What it is: The code of version 50 (plan D4): will a company be formally declared insolvent within six months, with other exits as competing events.

What is inside: Steps verify, build cz/lv, fit, rehearse, seal. One tree model and one age baseline per country (Czechia, Latvia), Platt calibration. Czech 13 features, Latvian 22.

Who changes it: Written before the lock; now frozen.

Rules: Sealed (CLAUDE.md rule 3): read or imported only, never edited.

Why it matters: It is the only model that has passed its single 2026 test so far.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED Latvian result AUC 0.847 vs age 0.559

Passed. AUC 0.847 (95 % interval 0.807-0.885) against 0.559 for age; gain 0.289. Calibration slope 1.01: predicted chances matched what happened. Per-company chances may therefore be shown, but only for this forecast window (to 30-06-2026), and calibration must be re-checked before any reuse.

The calibration gate rests on one window only, which is why reuse needs a re-check.

Files mentioned (click to read what each one is)
latvia.py PRIVATE REPOSITORY Latvian failure model (version 23a)

model/latvia.py

What it is: Older model of Latvian company failure from filed accounts (model lv).

What is inside: Steps build, fit, test. Its frozen model scored AUC 0.832 on 2020-2023; its failure labels include mergers, so it is withdrawn as insolvency evidence.

Who changes it: Frozen.

Rules: Sealed (CLAUDE.md rule 3).

Why it matters: It is the base of the sealed Latvian forecast 25b and was the strongest pre-D4 result.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PARTIAL Version 54 decision-value test, 2 stages

A new D4 version (not a rerun of 50) that tests whether the top-tenth flag has decision value in Czechia. Among firms paid through public contracts, it weights each firm by that money. It then asks whether the weighted share of firms that become insolvent in the second half of 2026 is higher in the flagged tenth than in the rest, and by more than for a flag based on firm age alone. It also refits the calibration on a fresh window and applies the calibration gate again (Czechia and Latvia). Stage 0 is sealed; stage 1 waits for outcomes of the second half of 2026.

Locked 30-11-2026 under decision spec U1 (U1-8). Exposure is inferred from public contracts, a proxy, not measured money at stake. The owner ruled (02-12-2026) that stage 1 runs as locked, labelled 'inconclusive by design', and a design that can reach a verdict is queued after 31-12.

Files mentioned (click to read what each one is)
u1_v54.py PRIVATE REPOSITORY Version 54 (decision value of D4 flags)

model/u1_v54.py

What it is: The code of version 54: a test of whether the D4 flags have decision value, with Czech recalibration and an internal live ranking.

What is inside: Stage 0 (main fit, rehearsal, power and the sealed forecast at 30-06-2026) was run once and sealed. Later stages read outcomes after 30-06-2026.

Who changes it: Run by the owner; frozen after stage 0.

Rules: On the owner's sealed list (HANDOFF). Its pre-registration text (version 54 in PREREGISTRATION.md) is locked with hash 307150a6...

Why it matters: It decides whether D4 flags may support a business decision.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
U1.md PRIVATE REPOSITORY U1 decision specification: company failure flags and group rates

model/decision_specs/U1.md

What it is: The signed decision specification for one use case: what decision it supports and under which rules.

What is inside: Covers: Company failure and insolvency flags (route A). Now carried by version 50 (D4); older failure models withdrawn as insolvency evidence. Re-signed with U1-11: internal research rankings (rank and top-tenth flag, no chance) are allowed. A table of use case, models, questions and sources, then numbered rules (U1-1, U1-2 ...).

Who changes it: Drafted by the agent from repository text; decided and signed by the project owner.

Rules: Signed by the project owner on 29-11-2026 (AUDIT gate N1). Changes need a new signature. Nothing on the page authorises a run or client output.

Why it matters: A use case may be built or answered only inside its signed specification (AUDIT gate N1).

All files and terms ›
DONE Stage 0 and 54-P sealed 02-12-2026, 5afec2e

Stage 0 fits the version-54 model, runs a rehearsal and makes the forecast at 30-06-2026, before any later outcome is read. Run r3 was sealed on 02-12-2026 and the seal committed (5afec2e); the independent review found it stands with corrections. Amendment 54-P then recorded its power: the test cannot reach a verdict as designed (pass chance 0), so stage 1 is labelled 'inconclusive by design'.

Power is the chance that a test detects a real effect of the stated size. Writing it down before the outcomes are read keeps the result honest.

Files mentioned (click to read what each one is)
u1_v54.py PRIVATE REPOSITORY Version 54 (decision value of D4 flags)

model/u1_v54.py

What it is: The code of version 54: a test of whether the D4 flags have decision value, with Czech recalibration and an internal live ranking.

What is inside: Stage 0 (main fit, rehearsal, power and the sealed forecast at 30-06-2026) was run once and sealed. Later stages read outcomes after 30-06-2026.

Who changes it: Run by the owner; frozen after stage 0.

Rules: On the owner's sealed list (HANDOFF). Its pre-registration text (version 54 in PREREGISTRATION.md) is locked with hash 307150a6...

Why it matters: It decides whether D4 flags may support a business decision.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
DONE Amendment 54-A3 ISIR debtor link fix

A fix found by a refused run. Run r2 stopped at the Czech fit because two insolvency-register inputs were constant; the cause was that the register's party rows (who is the debtor) sit only on service-type events. 54-A3 links the debtor through party rows of any event type; the register check then passed 17 of 17, and run r3 went through.

The amendment was committed before any outcome after 30-06-2026 was read, as the locked text allows.

Files mentioned (click to read what each one is)
u1_v54.py PRIVATE REPOSITORY Version 54 (decision value of D4 flags)

model/u1_v54.py

What it is: The code of version 54: a test of whether the D4 flags have decision value, with Czech recalibration and an internal live ranking.

What is inside: Stage 0 (main fit, rehearsal, power and the sealed forecast at 30-06-2026) was run once and sealed. Later stages read outcomes after 30-06-2026.

Who changes it: Run by the owner; frozen after stage 0.

Rules: On the owner's sealed list (HANDOFF). Its pre-registration text (version 54 in PREREGISTRATION.md) is locked with hash 307150a6...

Why it matters: It decides whether D4 flags may support a business decision.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
TEST PENDING A-live ranking (54-A2) inputs ready; run C5-C10 open

An internal live ranking of Czech firms at a date after 2025 (T_live 30-11-2026, then at the end of 2026), rank and top-tenth flag only, never client-facing. Three of its inputs were fetched on 07-12-2026: the insolvency-register update, a copy of the contracts register with November 2026 appended (amendment 54-A4), and the Latvian snapshot. The register download (C3), the checks and the single runs (runbook C5-C10) are still open.

54-A4 (07-12-2026) settled that the contracts months July-October 2026 stay as held and only November is appended. The insolvency register is frozen until the live ranking is sealed (C10).

Files mentioned (click to read what each one is)
v54_live.py PRIVATE REPOSITORY Czech live ranking (version 54)

backtest/v54_live.py

What it is: Code for an internal ranking of Czech firms by the sealed version-54 model on fresh data, at 30-11-2026 and 31-12-2026.

What is inside: About 815 lines, commands seal-record, record-hashes, check and run. It records the stage-0 seal once, fingerprints the new inputs, checks every gate without reading data, then makes the single run for each date.

Who changes it: Agent via pull request; runs started by the project owner on the Mac.

Rules: Internal only, no Czech chance figures (owner rulings of 30-11-2026). One run per date.

Why it matters: It is the Czech half of the live ranking; the Latvian half is d4_live_lv.py. Its inputs are ready; the runs are the next owner steps.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
TEST PENDING Stage 1 seal on or after 01-03-2027

Stage 1 fits the calibration maps on outcomes to 31-12-2026 and makes the next forecast, sealed before any outcome after 31-12-2026 is read. Its seal (called M14) also opens the door for other tests: Czech and Latvian 2026 rows are neither loaded into the hold-out file nor read by anyone until it is committed.

This is why request B, which includes Czechia and Latvia, cannot run its test before the stage-1 seal, while request C left those two countries out on purpose.

Files mentioned (click to read what each one is)
u1_v54.py PRIVATE REPOSITORY Version 54 (decision value of D4 flags)

model/u1_v54.py

What it is: The code of version 54: a test of whether the D4 flags have decision value, with Czech recalibration and an internal live ranking.

What is inside: Stage 0 (main fit, rehearsal, power and the sealed forecast at 30-06-2026) was run once and sealed. Later stages read outcomes after 30-06-2026.

Who changes it: Run by the owner; frozen after stage 0.

Rules: On the owner's sealed list (HANDOFF). Its pre-registration text (version 54 in PREREGISTRATION.md) is locked with hash 307150a6...

Why it matters: It decides whether D4 flags may support a business decision.

All files and terms ›
BUILT Live checks (v62, v58, v60) built, not run

Version 62 is the Latvian live ranking of the frozen version-50 model at a date after 2025, rank only. Versions 58 and 60 check that the insolvency-register fetch for July-November and December 2026 is complete before it is used. The scripts are merged; none has run yet. Version 59 (an interim look) is a draft.

Completeness matters because a test that uses the register must know that every event of the window was fetched. The 2026 surge of register events (ticket R8-06) was traced in version 53 to one service event type (address changes); D4 never reads service events, and R8-06 was cleared on 30-11-2026.

Files mentioned (click to read what each one is)
d4_live_lv.py PRIVATE REPOSITORY Latvian live ranking (version 62)

backtest/d4_live_lv.py

What it is: Code for an internal ranking of Latvian firms by the frozen version-50 Latvian model, on fresh data at 30-11-2026 and 31-12-2026.

What is inside: About 365 lines, commands record-hashes, check and run. It fingerprints the six Latvian files downloaded after the date, checks every gate without reading data, then makes the single run for that date.

Who changes it: Agent via pull request; the run is started by the project owner on the Mac.

Rules: Internal only, no chance figures shown (owner rulings of 30-11-2026). Refuses before the stage-0 seal exists and while version 62 is not in force. The held version-50 files stay unchanged.

Why it matters: It is the Latvian half of the live ranking; the Czech half is v54_live.py. Its inputs are ready; the runs are the next owner steps.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
LOCKED Version 63 locked 07-12-2026, e206ae6

The first multi-outcome firm model: Latvian companies, one-year horizon, three outcomes, each tested and gated on its own: p1 formal insolvency, p2 liquidation or other deletion, p3 stops filing accounts. Its pre-registration was locked by the owner's merge on 07-12-2026. Next come the click, the fit and the sealed forecast; the single 2026 test waits for the version-54 stage-1 seal.

Model: one decision-tree model per outcome with the same settings as version 50, calibrated on a separate date, compared with a firm-age baseline and a one-line rule. An outcome is conclusive only with at least 97 events; Holm correction runs across the three.

Latvian insolvency outcomes of 2026 are not a clean hold-out: version 50 and the sealed forecast 25b used them, and version 54 is locked to read them. This is logged and disclosed. Liquidation and stops-filing outcomes stay clean. The click waits for a tool (#214) and for the Latvian licences, which were confirmed on 08-12-2026.

Files mentioned (click to read what each one is)
v63_lv_multi_outcome.py PRIVATE REPOSITORY Version 63 (Latvian multi-outcome)

model/v63_lv_multi_outcome.py

What it is: Fit script of version 63: one-year Latvian firm outcomes (insolvency, liquidation or deletion, statement not filed), with the 2026 hold-out.

What is inside: Steps build, fit, rehearse from master.db; one tree model per outcome with an age baseline. Its test script is v63_lv_multi_outcome_test.py.

Who changes it: Agent via pull request; run by the owner after the click.

Rules: Pre-registration locked 07-12-2026 (merge e206ae6).

Why it matters: It is the first 'multi-outcome firm model' of the plan.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
U9.md PRIVATE REPOSITORY U9 decision specification: Latvian one-year firm outcomes

model/decision_specs/U9.md

What it is: The signed decision specification for one use case: what decision it supports and under which rules.

What is inside: Covers: Latvian one-year firm outcomes: insolvency, liquidation or deletion, statement not filed (version 63). A table of use case, models, questions and sources, then numbered rules (U9-1, U9-2 ...).

Who changes it: Drafted by the agent from repository text; decided and signed by the project owner.

Rules: Signed by the owner's merge of PR #72 on 01-12-2026; amended 05-12-2026. Changes need a new signature. Nothing on the page authorises a run or client output.

Why it matters: A use case may be built or answered only inside its signed specification (AUDIT gate N1).

All files and terms ›
WITHDRAWN company_failure version 15, 19 registry entries

The older exit models: which firms are more likely to stop through insolvency, deletion or other exit, by country. Several variants passed their own tests on past years. On 28-11-2026 the owner withdrew them as evidence of insolvency, because their labels mix insolvency with other exits. They are kept as a historical baseline.

Descriptive calibration checks (versions 34-38) showed no model gives a per-firm default chance fit to multiply by money: Latvian chances about 30 % too high, Czech register chances not usable as numbers, cz_v4b group rates by fifth only.

The track-S4 test of the Latvian variant on 2026 (version 64) is descriptive only; the Czech one (65) was dropped by the owner.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
v15_cz.py PRIVATE REPOSITORY Version 15 Czech features and outcomes

backtest/v15_cz.py

What it is: Backtest code that builds Czech company features and five-year outcomes from the Czech company register database.

What is inside: About 160 lines, commands features and outcomes per year. Features use only entries added on or before T; outcomes only entries in the five years after T.

Who changes it: Agent; part of the early backtest.

Rules: Later outcomes were built only after the model file was frozen. Its model cz_r passed and was later replaced.

Why it matters: It is the base of the early Czech failure models.

All files and terms ›
PASSED cz_v4b Czech accounts, AUC 0.741

Czech firms with published accounts (V4FinBench balance sheets), logistic regression. Passed its own test: AUC 0.741 on other firms in 2018 and about 0.750 on 2017, against 0.503 for size. Its chances are too spread, so only the observed rate of a firm's fifth may be quoted.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED cz_rx and relatives Czech register, AUC 0.694

Czech firms without accounts, from the company register, insolvency register, contracts and tenders. cz_rx passed: two-year trees AUC 0.694. cz_rx2 refined it on seen years (exit ranking only, 0.666 walk-forward). cz_ri was withdrawn (not a forward test: 0.582 on unseen firms); cz_combined was not used (combining hurt by 0.030).

The flag is used for firms of 5-20 years, and with a caution for older ones; not for firms under 5.

Files mentioned (click to read what each one is)
cz_rx.py PRIVATE REPOSITORY Czech company failure model cz_rx (version 26)

model/cz_rx.py

What it is: An older model of Czech company failure from four public sources: company register, insolvency register, public contracts and tenders.

What is inside: About 245 lines, steps build, fit, test. Result: two-year tree model AUC 0.694 on 2019-2020 (AUC: the chance that the model ranks a failing firm above a healthy one; 0.5 is guessing), 0.646 on 2021-2023. The new sources added +0.015 over the register alone.

Who changes it: Agent; run through the master model.

Rules: Pre-registered in 26a; its label counts register deletions, so it is not an insolvency model.

Why it matters: It showed what the public Czech sources can add.

All files and terms ›
cz_rx2.py PRIVATE REPOSITORY Refit of the Czech model (version 27)

model/cz_rx2.py

What it is: A refinement of cz_rx: the model is refitted each year as time moves forward (walk-forward), with ranked inputs.

What is inside: 66 lines, one step: test. Pooled 2021-2023 AUC 0.666 against 0.646 for cz_rx (AUC: the chance a failing firm is ranked above a healthy one).

Who changes it: Agent; run through the master model.

Rules: Adopted as a refinement on years already seen; withdrawn as insolvency evidence by the owner on 28-11-2026.

Why it matters: It showed that yearly refitting helps the Czech exit ranking.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED lv and lv2 Latvia, AUC 0.832

Latvian firms, one-year trees: AUC 0.832 on fresh years 2020-2023, 0.847 on insolvencies only. lv2 extended coverage to 94-96 % of insolvencies (AUC 0.846). Raw chances were about 30 % too high. A transfer to Czechia (lv_to_cz) worked but was worse than cz_v4b, so it is not used.

Version 64 will compare the sealed Latvian forecast of version 25b with 2026 insolvencies, as a description only, not a test (owner ruling 01-12-2026).

Files mentioned (click to read what each one is)
latvia.py PRIVATE REPOSITORY Latvian failure model (version 23a)

model/latvia.py

What it is: Older model of Latvian company failure from filed accounts (model lv).

What is inside: Steps build, fit, test. Its frozen model scored AUC 0.832 on 2020-2023; its failure labels include mergers, so it is withdrawn as insolvency evidence.

Who changes it: Frozen.

Rules: Sealed (CLAUDE.md rule 3).

Why it matters: It is the base of the sealed Latvian forecast 25b and was the strongest pre-D4 result.

All files and terms ›
latvia2.py PRIVATE REPOSITORY Latvian model on all active firms (version 28)

model/latvia2.py

What it is: A refinement of the Latvian failure model that covers every active Latvian limited company, using "accounts not filed" as an input.

What is inside: About 115 lines, steps build and test. Result: covers 94-96 % of insolvencies (was 61-63 %), AUC 0.846 on all active firms, fiscal years 2022-2023 (AUC: the chance a failing firm is ranked above a healthy one).

Who changes it: Agent; run through the master model.

Rules: Adopted as a refinement on years already seen, not a fresh test.

Why it matters: It closed the coverage gap of the first Latvian model.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED us US listed, shareholder loss

US listed companies from SEC filings. Passed, but for a large shareholder loss, not default. Its second test date (2020) was withdrawn because its labels read filings made in 2026.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED dk Denmark, stops filing

Danish firms from annual reports. Passed for 'stops filing', which includes mergers and solvent closures, so it is not a default label. A default label would need Danish register status (CVR), which needs credentials.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT PASSED eu EU listed, not forward

EU listed companies from ESEF reports. Not passed as a forward test: 74.5 % of test firms were also in the fit data, and on unseen firms it scored 0.617.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT PASSED industry_profit version 17, 9 variants

Ranks countries and sectors by profit growth, profit level and new-firm survival over five years, from Eurostat business statistics. The rankings beat random but not the simple rule 'what grew will keep growing'. Only the survival base rates are usable.

Fitted on 2010-2019 with a fresh check on 2020-2021. A tested ranking for the country choice (question 1) does not exist yet.

Files mentioned (click to read what each one is)
q01_country.py PRIVATE REPOSITORY Question 1 country model (version 16)

model/q01_country.py

What it is: The model for question 1, "which country to expand to": the gain in an industry's profit pool per country.

What is inside: About 330 lines, steps extract, test (walk-forward tests 2010-2019, each year predicted only from earlier years), freeze, live. Inputs use years up to T-1 only; the outcome is year T+4. Result: beat random order, did not beat the baseline.

Who changes it: Agent; run through the master model; now frozen.

Rules: Everything was fixed in 16c; a change is a new version.

Why it matters: It is the base of the drafted 2026 test (version 66, parked).

All files and terms ›
base_rates.py PRIVATE REPOSITORY Survival base rates for route C (version 43)

model/base_rates.py

What it is: Code that computes how many new firms survive, by country and industry, and how far the latest rate holds for the next group of new firms. Route C answers from such reference classes (groups of similar past cases).

What is inside: About 200 lines, one step: check. It uses the cached survival panel, read only up to 2024. Result (version 43): the range around the latest three-year survival rate held for 0.76 of the targets 2016-2020, the first usable range; one-year survival 0.73, borderline.

Who changes it: Agent; run through the master model so the run is logged.

Rules: Refuses to run when its output exists (run once).

Why it matters: It is the base of the route-C answers and of request A and version 70.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT PASSED Country ranking q01_country (+ v66 parked)

q01_country beat random but not the baseline; q01_level was only as good as persistence; q01_survival was worse; q01_country_v18 is frozen, not used (rho +0.188 against the catch-up rule's +0.172). Its 2026 test (version 66) is parked with no click: the gain it could detect (0.083) is far above what was seen (0.014).

Files mentioned (click to read what each one is)
q01_country.py PRIVATE REPOSITORY Question 1 country model (version 16)

model/q01_country.py

What it is: The model for question 1, "which country to expand to": the gain in an industry's profit pool per country.

What is inside: About 330 lines, steps extract, test (walk-forward tests 2010-2019, each year predicted only from earlier years), freeze, live. Inputs use years up to T-1 only; the outcome is year T+4. Result: beat random order, did not beat the baseline.

Who changes it: Agent; run through the master model; now frozen.

Rules: Everything was fixed in 16c; a change is a new version.

Why it matters: It is the base of the drafted 2026 test (version 66, parked).

All files and terms ›
v66_q01_country_2026.md PRIVATE REPOSITORY Version 66 draft: 2026 test of the country model

model/preregistrations/v66_q01_country_2026.md

What it is: A draft pre-registration (rules written before any data are seen) for testing the frozen question-1 country ranking on profit pools ending in 2026.

What is inside: About 166 lines: preconditions, frozen models and hashes, units and window, read limits, pass rule and baselines, detectable gain, earlier reads, what the test can show, code and order, Mac items, owner points.

Who changes it: Drafted by the agent on 01-12-2026 (track S4).

Rules: Parked, no click (owner, 02-12-2026). Not locked, not run. Nothing in it was computed on data.

Why it matters: It keeps the question-1 test ready if the owner unparks it.

All files and terms ›
WITHDRAWN Firm geography q01_geo, q01_geo2

q01_geo passed at first but was withdrawn when a cleaner label (32a) made its signal disappear. q01_geo2 did not pass (logistic 0.511).

Files mentioned (click to read what each one is)
q01_geo.py PRIVATE REPOSITORY Question 1 from real US expansions (version 31)

model/q01_geo.py

What it is: A model for question 1 learned from real expansions of US companies into countries.

What is inside: About 170 lines, steps build, fit, test. It passed its test (31a) but was withdrawn as evidence on country choice: with a cleaner label (version 32) the signal was gone; it rode on the firm's own revenue trend.

Who changes it: Agent; run through the master model.

Rules: Withdrawn as evidence.

Why it matters: It shows why a passed test can still be withdrawn.

All files and terms ›
q01_geo2.py PRIVATE REPOSITORY Question 1, cleaner label (version 32)

model/q01_geo2.py

What it is: The same as q01_geo except the label (the country's share falls) and a 20 % share limit, fitted and tested afresh.

What is inside: About 115 lines, steps build, test. Not passed: AUC 0.511 against 0.525 for the simple baseline (AUC: the chance a bad case is ranked above a good one; 0.5 is guessing).

Who changes it: Agent; run through the master model.

Rules: Result kept as a failure.

Why it matters: It is the check that removed q01_geo as evidence.

All files and terms ›
PASSED Survival base rates base_rates (+ v70 draft)

Three-year survival of new firms by country and industry (classes with at least 50 births): the range held in 0.76 of cases on targets 2016-2020, the first usable route C figure. Its 2026 test (version 70) is a draft; the 2026 reference year is expected from Eurostat about October 2028.

Files mentioned (click to read what each one is)
base_rates.py PRIVATE REPOSITORY Survival base rates for route C (version 43)

model/base_rates.py

What it is: Code that computes how many new firms survive, by country and industry, and how far the latest rate holds for the next group of new firms. Route C answers from such reference classes (groups of similar past cases).

What is inside: About 200 lines, one step: check. It uses the cached survival panel, read only up to 2024. Result (version 43): the range around the latest three-year survival rate held for 0.76 of the targets 2016-2020, the first usable range; one-year survival 0.73, borderline.

Who changes it: Agent; run through the master model so the run is logged.

Rules: Refuses to run when its output exists (run once).

Why it matters: It is the base of the route-C answers and of request A and version 70.

All files and terms ›
v70_base_rates_2026.md PRIVATE REPOSITORY Version 70 draft: 2026 test of survival base rates

model/preregistrations/v70_base_rates_2026.md

What it is: A draft pre-registration for testing the version-43 survival range (three-year survival of new firms by country and industry) on reference year 2026.

What is inside: About 490 lines: in short, preconditions, method and frozen objects, outcome, read limits, pass rule, detectable gain, earlier reads, test-pending handling, kill rule, owner points, and code amendment 70u (fit side and test step written, tested on synthetic data only), plus a machine-readable block.

Who changes it: Drafted by the agent on 05-12-2026 (issue 119).

Rules: Draft, design only, not ready for the click. Test pending until Eurostat publishes 2026, expected about October 2028.

Why it matters: It is the planned 2026 test for route C's base rates.

All files and terms ›
NOT PASSED Route C decision layer route_c_decision, q01_decision

The decision layer worked end to end on sealed past cases, but its flag mostly reflects the survival level, and the picks of trees, ridge and the catch-up rule could not be separated. Verdict: no go for use.

Files mentioned (click to read what each one is)
route_c_decision.py PRIVATE REPOSITORY Route C end to end (version 48)

model/route_c_decision.py

What it is: A full trial of route C: flag and order tests for three-year survival of new firms, and a worked answer for question 8 (which sector to enter).

What is inside: About 515 lines, steps answer (two sealed answers for Czechia, origins 2017 and 2019) and check (the full tests, then what happened next). Result: the layer works end to end, but the order's gain was borderline and the Czech pick was an artefact: NO GO.

Who changes it: Agent; run through the master model.

Rules: Same data and filters as base_rates.py. Each step refuses to run when its output exists.

Why it matters: It tested the whole answer chain before the new pipeline existed.

All files and terms ›
decision.py PRIVATE REPOSITORY Decision layer: one client answer

model/decision.py

What it is: Code that turns what a route has prepared into one client answer with three tiers.

What is inside: About 250 lines. Tier 1: options flagged bad (tested, or "no tested flag exists"). Tier 2: the order and the first option, marked "tested" or "estimate, untested". Tier 3: how robust the order is, from the stated ranges; "cannot be separated" is never hidden. It computes the order, the robustness and the flip points, and seals the result.

Who changes it: Agent (version 48a, plan step 9).

Rules: It makes no claim of its own: every statement is tagged by the route that supplied it.

Why it matters: It is the one place where every answer gets its tiers and labels.

All files and terms ›
NOT PASSED cost_and_price cost_and_price_paths

Ranges for the future cost or price of inputs, goods and property by place: energy, labour cost, producer prices. The older range tables were too narrow after 2021, and the learned links between series did not hold on new data, so none is used in answers. The family's first new model, request C, came through the pipeline on 08-12-2026.

Route B use of electricity ranges was stopped. The family serves questions 3, 4, 9, 12, 14 and 17.

Files mentioned (click to read what each one is)
range_tables.py PRIVATE REPOSITORY Range tables for route B (version 40)

model/range_tables.py

What it is: Code that builds ranges for future costs and prices (route B) and tests how often later values fell inside them.

What is inside: About 265 lines, step check. Result: no range usable as pre-registered. Stated 80 % ranges held only 0.52 of the time for producer prices, 0.64-0.77 for labour cost and 0.37 for electricity, 2019-2025; misses mostly above.

Who changes it: Agent; run through the master model.

Rules: Values dated after 31-12-2025 are not read. Refuses to run when its output exists.

Why it matters: It showed the ranges were too narrow after 2021; version 67 drafts a new version.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
NOT PASSED Range tables range_tables (+ v67 draft)

Empirical ranges of past h-year changes, by place and sector. Stated 80 % ranges covered only 0.37-0.77 of outcomes on 2019-2025 and were biased low after 2021; momentum ranges were worse. The route B worked case missed all four outcomes (no go). Its 2026 test (version 67) is a draft: tables frozen at 2025 and tested on the 2025-2026 change.

Coverage means the share of real outcomes that fell inside the stated range; an 80 % range should catch about 80 %.

Files mentioned (click to read what each one is)
range_tables.py PRIVATE REPOSITORY Range tables for route B (version 40)

model/range_tables.py

What it is: Code that builds ranges for future costs and prices (route B) and tests how often later values fell inside them.

What is inside: About 265 lines, step check. Result: no range usable as pre-registered. Stated 80 % ranges held only 0.52 of the time for producer prices, 0.64-0.77 for labour cost and 0.37 for electricity, 2019-2025; misses mostly above.

Who changes it: Agent; run through the master model.

Rules: Values dated after 31-12-2025 are not read. Refuses to run when its output exists.

Why it matters: It showed the ranges were too narrow after 2021; version 67 drafts a new version.

All files and terms ›
v67_ranges_2026.py PRIVATE REPOSITORY Version 67 fit side: range tables at 2025

model/v67_ranges_2026.py

What it is: Code for version 67: it estimates the smallest gain the test could detect and freezes the range tables at origin 2025.

What is inside: About 370 lines, steps loyo-sd (leave one year out) and freeze. The test step is a later pull request.

Who changes it: Agent via pull request; run on Aram's Mac only.

Rules: Each step refuses an existing output. A country in only one dataset is left out so the hold-out guard can serve the read.

Why it matters: It prepares the 2026 test of the cost and price ranges.

All files and terms ›
BUILT Exposure from FIGARO exposure_figaro, 27 countries

An exposure sheet built from EU input-output tables (FIGARO 2023): how strongly electricity costs reach value added per employee in 27 countries, without hand-set numbers. Built and checked; corroboration is weak.

Files mentioned (click to read what each one is)
exposure_figaro.py PRIVATE REPOSITORY Electricity exposure from FIGARO (version 42)

model/exposure_figaro.py

What it is: Code that measures how strongly each country's manufacturing value added depends on electricity, from the EU's FIGARO input-output tables, and adds it to map A as an Exposure sheet.

What is inside: About 200 lines, step build. Result: 27 countries; passed its pre-registered bars, but support is weak (Spearman 0.54) and the extremes are partly artefacts. A later test (44) found it did not rank countries' 2022 manufacturing losses.

Who changes it: Agent; run through the master model.

Rules: The original map workbook is not changed. Refuses to run when its outputs exist.

Why it matters: It feeds the scenario engine's driver shocks (for example, electricity +60 %).

All files and terms ›
NOT PASSED Relations and links atlas, holdout, shared shocks

Studies of how series move together. Learned links did not hold out of sample; only 11 of 1,560 lead-lag tests survived; none of three candidates was confirmed on 2019-2025. Oil and gas price changes move with European producer prices within the same month (version 47): an association, not an assumed cause, and switched off in the app.

The owner's stance: study correlation and lead-lag, propose 'assumed causes' with evidence and mechanism, never 'proven'.

Files mentioned (click to read what each one is)
relations_atlas.py PRIVATE REPOSITORY Relations atlas (version 45)

model/relations_atlas.py

What it is: Code that describes how monthly economic series move together and which one moves first, up to 2018.

What is inside: About 330 lines, step build. Result: 11 of 1,560 lead-lag tests within countries survived once common movements were removed; three candidates went on to the held-out test.

Who changes it: Agent; run through the master model.

Rules: Descriptive: it claims nothing. Reads no value after December 2018, so 2019-2025 stay unseen for stage 2.

Why it matters: It is stage 1 of the links work: find candidates first, test them later.

All files and terms ›
relations_holdout.py PRIVATE REPOSITORY Held-out test of three links (version 46)

model/relations_holdout.py

What it is: The test of the atlas's three candidate links on data kept back (2019-2025).

What is inside: About 300 lines, step check. Result: none of the three was confirmed; not contradicted either. No assumed link exists, so the scenario engine applies none.

Who changes it: Agent; run through the master model.

Rules: Same definitions as the atlas; reference values from 2000-2018 only; nothing after December 2025 is read.

Why it matters: It is stage 2 of the links work and why the app shows no causal links.

All files and terms ›
shared_shocks.py PRIVATE REPOSITORY Shared shocks: oil and gas to European prices (version 47)

model/shared_shocks.py

What it is: Code that studies how geopolitical events and oil and gas prices move with prices common to Europe.

What is inside: About 365 lines, step check. Part A: dated geopolitical events against commodity prices. Part B: oil and gas price changes against the mean change of European prices, fitted on 2000-2018 and tested on 2019 to June 2025. Result: they move together within the same month.

Who changes it: Agent; run through the master model. Class set by the owner on 28-11-2026.

Rules: Same-month association, not cause; disabled in the app; kept as research evidence. Nothing after December 2025 is read.

Why it matters: It records what is known about common price shocks without claiming a cause.

All files and terms ›
TEST PENDING Producer-price model (C) pr-20261208-2507bc12934b

The first real model built by the pipeline: one-year ranges of producer prices of capital goods (Eurostat sts_inppd_m, divisions C25-C30) for 22 European countries, 124 series. Fitted on data up to 2025 and its forecast sealed on 08-12-2026; its single test runs after Eurostat publishes December 2026 (about February 2027). Until then it answers 'estimate, untested', a direction only.

If it passes, only its range becomes 'tested'; the direction stays an estimate, because the test measures the range.

Files mentioned (click to read what each one is)
pipeline_request_abc PRIVATE REPOSITORY The first three real model requests

model/pipeline_request_a.py, pipeline_request_b.py, pipeline_request_c.py

What it is: Scripts that build the pipeline requests for the first three real models, picked by the owner and built in the order C, B, A.

What is inside: A: question 8 (which sector to enter), one-year survival of new firms by country and industry, Eurostat bd_size, 29 countries. B: question 4 (buy, rent or build), construction costs, Eurostat sts_copi_q, 21 countries. C: question 14 (when to invest), producer prices of capital goods, Eurostat sts_inppd_m, 22 countries without CZ and LV.

Who changes it: Agent via pull request; the owner confirms the question and runs the script on the Mac.

Rules: The owner's request files must stay byte-identical; regenerating them must give no diff.

Why it matters: They are the first new models to go through the whole chain on real data.

All files and terms ›
pr-20261208-2507bc12934b.json PRIVATE REPOSITORY Request C's request record

model_store/pipeline/pr-20261208-2507bc12934b.json

What it is: The tracked record of request C (producer prices of capital goods, question 14 "when to invest"): where the request stands and how it got there.

What is inside: State test_pending. A history of 10 dated steps, each with who did it (agent, reviewer, project owner): created, sources listed, pre-registration generated, design review "stands", shown for the click, owner click, download, fitted on data before 2026 and frozen, test pending. Design parts: the question (type 14, 22 countries, one-year horizon), the source and its confirmed licence, the pre-registration file and hash, the hold-out block (outcomes 2026), the fit (row count and data hash), the frozen model file, the sealed forecast (124 rows) and the test step, waiting until Eurostat publishes 2026.

Who changes it: Created by the router; filled by the pipeline steps; committed by the owner. A separate provenance file holds the download's hashes.

Rules: No client data and no company identifiers; hashes, counts, dates and states only.

Why it matters: It shows request C reached milestone M18: a real request through predict with a sealed output before 31-12.

All files and terms ›
PASSED tender question 16, EU award notices

Predicts whether an outsider wins a public tender and how far the price drops, from EU tender award notices (TED). Version 21 passed on partly seen years 2016-2023: outsider AUC 0.822 against 0.780 for the baseline.

Files mentioned (click to read what each one is)
q16_tender.py PRIVATE REPOSITORY Question 16 tender model (version 21)

model/q16_tender.py

What it is: The model for question 16, "which tender to bid for", from EU tender award notices (TED, CC BY 4.0).

What is inside: About 395 lines, steps load (award notices 2006-2023), build (units, inputs, three outcomes), test (walk-forward 2016-2023), freeze. Result on partly seen years: outsider AUC 0.822 against 0.780 for the baseline.

Who changes it: Agent; run through the master model; now frozen.

Rules: The notices name only the winner and the number of offers; losing bidders are not published.

Why it matters: It is one of the stronger models; its 2026 test is drafted as version 68.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PASSED q16_tender_v21 AUC 0.822 vs 0.780

Outsider-win AUC 0.822 (0.816-0.828) against 0.780; red-flag precision 0.895 against 0.437. Offers and price outputs were weaker (0.541, 0.406, seen years). The earlier q16_tender is invalid: its label and inputs had the wrong sign.

'Partly seen years' means this is not a clean test on never-seen data; the 2026 test (v68) is meant to give one.

Files mentioned (click to read what each one is)
q16_tender.py PRIVATE REPOSITORY Question 16 tender model (version 21)

model/q16_tender.py

What it is: The model for question 16, "which tender to bid for", from EU tender award notices (TED, CC BY 4.0).

What is inside: About 395 lines, steps load (award notices 2006-2023), build (units, inputs, three outcomes), test (walk-forward 2016-2023), freeze. Result on partly seen years: outsider AUC 0.822 against 0.780 for the baseline.

Who changes it: Agent; run through the master model; now frozen.

Rules: The notices name only the winner and the number of offers; losing bidders are not published.

Why it matters: It is one of the stronger models; its 2026 test is drafted as version 68.

All files and terms ›
DRAFT Version 68 2026 awards test, draft

The 2026 test of the frozen tender model on awards dispatched in 2026. Draft: data mapping and the gated loader are merged, but it is not locked, has no request and no click, and is off the 31-12 path. It waits for a lawyer's privacy review before any real load.

Files mentioned (click to read what each one is)
v68_q16_tender_2026.md PRIVATE REPOSITORY Version 68 draft: 2026 test of the tender model

model/preregistrations/v68_q16_tender_2026.md

What it is: A draft pre-registration for testing the frozen tender model on EU award notices sent in 2026.

What is inside: About 1,080 lines: the usual parts (frozen models, units, read limits, pass rule, detectable gain, owner points) plus amendments 68u (source, licence, hold-out design), 68v (mapping of the new notice format) and 68x (click path), and a machine-readable block.

Who changes it: Drafted by the agent from 01-12-2026 (track S4; issue 117).

Rules: Draft, design only; not locked, not run, not ready for the click. Nothing in it was computed on data.

Why it matters: It is the planned 2026 test of one of the stronger models.

All files and terms ›
tender_notice.py PRIVATE REPOSITORY Tender table of master.db (version 68)

playtest_db/tender_notice.py

What it is: Code that loads EU tender award notices into the tender_notice table of master.db and the hold-out file.

What is inside: About 850 lines. An award is stored only when every winner is shown to be a legal person and the buyer type is allowed; all others are dropped and counted. The model's inputs are computed at load on every award; no winner key is stored.

Who changes it: Agent via pull request (issue 117; owner rulings of 05-12-2026).

Rules: Every function that opens a real file refuses until the owner's gate file is committed, and while the new notice-format mapping is unverified. Tested on synthetic data only.

Why it matters: It is the data path for the 2026 tender test.

All files and terms ›
NOT PASSED deals question 5, US goodwill

Predicts whether an acquisition goes bad (goodwill written off within three years), from US SEC annual reports. Trees 0.606 against 0.572 for the earlier-impairment rule: not passed. Its 2026 test (version 69) is parked; the owner ruled question 5 counts as investment analysis.

Files mentioned (click to read what each one is)
q05_deals.py PRIVATE REPOSITORY Question 5 deal model (version 30)

model/q05_deals.py

What it is: The model for question 5, "which acquisitions go bad".

What is inside: About 160 lines, steps build, fit, test. Not passed: trees 0.606 against 0.572 for earlier impairment on deals 2019-2021; the acquirer's figures alone say little.

Who changes it: Agent; run through the master model; now frozen.

Rules: Question 5 counts as investment analysis (owner, 28-11-2026); its 2026 test (version 69) is parked.

Why it matters: It records that this question is not answered by a model yet.

All files and terms ›
v69_q05_deals_2026.md PRIVATE REPOSITORY Version 69 draft: 2026 test of the deal model

model/preregistrations/v69_q05_deals_2026.md

What it is: A draft pre-registration for testing the frozen deal model on 2023 deals whose outcome ends with fiscal 2026.

What is inside: About 150 lines with the usual parts. It notes that the US filings it needs are off in master.db version 1 and are mostly filed in 2027.

Who changes it: Drafted by the agent on 01-12-2026 (track S4).

Rules: Parked, out of version 1 (owner, 01-12-2026). Not locked, not run.

Why it matters: It records why the deal question has no 2026 test.

All files and terms ›
NOT BUILT labour questions 2, 18

Planned: how wages and labour supply develop by country, region and occupation. ILO and US BLS data are loaded, but no model is built; it is planned after 31-12.

Files mentioned (click to read what each one is)
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
BUILT entities shared company ID

Not a prediction model: the shared company identifier (country plus national ID) that joins the sources for Czechia, Slovakia and Latvia; V4FinBench is joined by name. Every firm question depends on it.

Files mentioned (click to read what each one is)
entities.py PRIVATE REPOSITORY One company ID across sources

model/entities.py

What it is: Code that links the same company across sources by country and national ID (Czechia, Slovakia, Latvia).

What is inside: About 136 lines, step build, writes model_store/data/entities.db. Two tables: entity (country, id, name) and link (source, key, method). Every link is by national ID except one source matched by company name, and the method says so. Czech and Slovak IDs must pass their check digit.

Who changes it: Agent; run through the master model.

Rules: Sole traders are personal data: Czech ones are kept only if in the company register, and no name is taken from the insolvency register. The table holds no outcome and no date.

Why it matters: Any model can join to it without leaking later information.

All files and terms ›
master.json PRIVATE REPOSITORY The model registry (model library)

model/master.json

What it is: The single list of every prediction model. A model that is not listed here does not exist for the app, the router or a report.

What is inside: About 66 KB of JSON with eight parts: about, updated, objective, rules, predictors, questions, layout, plan. The rules part holds the shared test rules (information date, freeze, pass, merger, refit, claims, reserved). There are 8 predictor families with variants: company_failure (19), company_insolvency_d4 (2), industry_profit_by_country (9), cost_and_price_paths (8), labour (0), tender (2), entities (1), deals (1). The 20 client question types are listed with their route. A registered variant carries keys such as scope, outputs, standing, holdout_2026, prereg, frozen_files and sealed_outputs.

Who changes it: Changed by pull request only, reviewed; new keys are added, existing keys keep their meaning. The pipeline's register step may write it only with --confirm-tracked-registry, and the change then goes through a reviewed pull request merged by the owner.

Rules: Additive keys only (MODEL_PLAN section 5). An unknown key inside a restricting object makes the router refuse the whole model (fail closed).

Why it matters: The router reads it to decide which model may answer a question and with what standing.

All files and terms ›
PARTIAL New-model pipeline pipeline_*.py, 8 steps

When no model covers a question, the pipeline builds one: it lists the data sources, writes the test plan before any data are seen, gets an independent review and the owner's single approval click, downloads data up to 31-12-2025, fits the model, seals its forecast, and tests it exactly once on 2026 data. The first real model went through every step up to the test on 08-12-2026; its test waits until Eurostat publishes the 2026 figures (about February 2027).

The owner's words (30-11-2026): new questions mean downloading new data for that question, training a new model for it, predicting, and reusing the model for similar questions. Each step has a gate, and none is skipped.

Until its single test has run, a new model answers only 'estimate, untested', with a direction or a rank and never a range, chance or amount. The pipeline code was built and tested on synthetic data first (track S2, 01-12-2026); all 14 gaps of the end-to-end check (G01-G14) were closed on synthetic data by 04-12-2026.

Files mentioned (click to read what each one is)
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
pipeline_command.py PRIVATE REPOSITORY Pipeline command (step driver)

model/pipeline_command.py

What it is: Drives one pipeline request from draft to registered, one step per call.

What is inside: Steps in order: sources, preregister, lock, review-package, review, permit, click-screen, click, download, fit, predict, holdout-download, test, result-review, register; status shows the next step. Each step refuses unless the request is in the right state.

Who changes it: Agent via pull request (track S2); run by the owner on the Mac or from the app's Questions tab.

Rules: It never writes a click record, never decides a review verdict and never commits.

Why it matters: It enforces the order of the pipeline so no step can be skipped.

All files and terms ›
pipeline_common.py PRIVATE REPOSITORY Pipeline shared pieces

model/pipeline_common.py

What it is: Shared code for the pipeline: canonical JSON, hashes, IDs, the request and its states, the owner-click check and the 2026 bounds.

What is inside: About 680 lines, standard library only.

Who changes it: Agent via pull request.

Rules: Pinned (owner Q24): no change on main until requests B and C have had their tests read (2027).

Why it matters: Every other pipeline step relies on its hashing and state rules.

All files and terms ›
RUNBOOK_31-12.md PRIVATE REPOSITORY Runbook to 31-12-2026

docs/RUNBOOK_31-12.md

What it is: The owner's step-by-step guide for every Mac step up to 31-12-2026.

What is inside: About 2,940 lines. Blocks: A preflight, B master.db build and checks, C version-54 and version-62 live rankings, D licences and app setup, E first real pipeline request (M17, M18), F version 63, G after 31-12. A state table of what is done and open.

Who changes it: Agent writes; the owner follows it and reports results on the issues.

Rules: Exact commands and file names; every long run shows a progress bar and a log.

Why it matters: It turns the plan into concrete, safe steps on real data.

All files and terms ›
BUILT Pipeline request aia.pipeline_request/1

The tracked record of one new model, created by the router and filled in by every step. It carries the question part, the sources, the pre-registration, the review, the click, and the state. States run in a fixed order: draft, sources listed, pre-registration generated, reviewed, awaiting click, approved, downloading, downloaded, fitted, then test pending or tested, result reviewed, registered.

A step in the wrong order, or a change to a hashed file after the review or click, is refused and sends the request back. A failed download ends the request; a new one needs a new question confirmation.

Files mentioned (click to read what each one is)
pipeline_common.py PRIVATE REPOSITORY Pipeline shared pieces

model/pipeline_common.py

What it is: Shared code for the pipeline: canonical JSON, hashes, IDs, the request and its states, the owner-click check and the 2026 bounds.

What is inside: About 680 lines, standard library only.

Who changes it: Agent via pull request.

Rules: Pinned (owner Q24): no change on main until requests B and C have had their tests read (2027).

Why it matters: Every other pipeline step relies on its hashing and state rules.

All files and terms ›
pipeline_command.py PRIVATE REPOSITORY Pipeline command (step driver)

model/pipeline_command.py

What it is: Drives one pipeline request from draft to registered, one step per call.

What is inside: Steps in order: sources, preregister, lock, review-package, review, permit, click-screen, click, download, fit, predict, holdout-download, test, result-review, register; status shows the next step. Each step refuses unless the request is in the right state.

Who changes it: Agent via pull request (track S2); run by the owner on the Mac or from the app's Questions tab.

Rules: It never writes a click record, never decides a review verdict and never commits.

Why it matters: It enforces the order of the pipeline so no step can be skipped.

All files and terms ›
pr-20261208-2507bc12934b.json PRIVATE REPOSITORY Request C's request record

model_store/pipeline/pr-20261208-2507bc12934b.json

What it is: The tracked record of request C (producer prices of capital goods, question 14 "when to invest"): where the request stands and how it got there.

What is inside: State test_pending. A history of 10 dated steps, each with who did it (agent, reviewer, project owner): created, sources listed, pre-registration generated, design review "stands", shown for the click, owner click, download, fitted on data before 2026 and frozen, test pending. Design parts: the question (type 14, 22 countries, one-year horizon), the source and its confirmed licence, the pre-registration file and hash, the hold-out block (outcomes 2026), the fit (row count and data hash), the frozen model file, the sealed forecast (124 rows) and the test step, waiting until Eurostat publishes 2026.

Who changes it: Created by the router; filled by the pipeline steps; committed by the owner. A separate provenance file holds the download's hashes.

Rules: No client data and no company identifiers; hashes, counts, dates and states only.

Why it matters: It shows request C reached milestone M18: a real request through predict with a sealed output before 31-12.

All files and terms ›
DONE Step 1: question structured record + spec

The question becomes a structured record with its route, unit, outcome, data, baseline and primary measure. For a new kind of use, a decision specification page must be signed first. For request C the owner confirmed a type-14 question (producer prices, one-year horizon, information date 31-12-2025) in the app on 08-12-2026.

Files mentioned (click to read what each one is)
MODEL_PLAN.md PRIVATE REPOSITORY The binding model plan

model/MODEL_PLAN.md

What it is: The plan that says where the model work is going and in what order. Every session and agent reads it first and must follow it.

What is inside: About 1,070 lines in 12 sections: why the plan changed after the outside review, what the system must deliver (three tiers), the three routes (A entity, B range, C reference class, plus scenario and client data), router and model library, multi-outcome firm model, new-question pipeline, master database, input coverage, test rules 4.1-4.13 (including the 2026 hold-out), code rules, client inputs, data limits, the work order (steps 0-16 and tracks S0-S4) and a change log.

Who changes it: Changed only with the project owner's approval; each change gets a dated line in the change log. The agent drafts; the owner's merge of the pull request approves.

Rules: Binding. If it disagrees with master.json or PREREGISTRATION.md, work stops and the owner is asked.

Why it matters: It is the single rule set behind every model: pre-register, review the design, run once, review the result.

All files and terms ›
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
DONE Step 2: router check is a model in scope?

The router checks whether a registered model covers the question. If one does, it answers. If a similar one exists, a written scope check names each differing field; reuse needs a passed transfer test. Otherwise the router answers 'no data' and drafts a request.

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
DONE Step 3: data check sources, licences, one click

The data the model needs are checked against what is held. For each source: publisher, access, cost, personal data and licence. The owner approves the download with one click per new model, which is impossible while any licence is unverified.

The owner decides about personal data at the click; aggregate statistics may be marked 'none'. A record of processing must exist before any source with personal data is read.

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
BUILT Data plan and sources pipeline_data.py

Lists the request's sources from the catalogue (aia_reference.db) with their licence status, and writes the download plan the click screen shows: what file, from where, cut at which date, and the later 2026 hold-out download.

Since 07-12-2026 a pipeline download writes a file name of its own, so an earlier manual fetch of the same dataset is never read or changed.

Files mentioned (click to read what each one is)
pipeline_data.py PRIVATE REPOSITORY Pipeline data step

model/pipeline_data.py

What it is: Finds candidate sources in the catalogue, builds the download plan the owner sees at the click, and runs the downloads.

What is inside: About 1,080 lines: find_sources, list_sources, download_plan (sources, licence status, personal data, blocked reasons), download and download_holdout.

Who changes it: Agent via pull request.

Rules: Downloads run on Aram's Mac only and refuse a click the app did not write.

Why it matters: It links each model to exactly the approved data.

All files and terms ›
aia_reference.db ARAM'S MAC ONLY Source catalogue

playtest_db/aia_reference.db

What it is: The catalogue of where each kind of data can be downloaded, with licence information.

What is inside: About 0.02 GB: 20 sources and 33,135 catalogue entries, plus a log of every downloaded file with its checksum. The column licence_verified is built from the owner's licence confirmations.

Who changes it: Rebuilt by playtest_db/build_reference.py.

Rules: A series counts as licence-verified only if the owner's confirmation file lists it.

Why it matters: The pipeline uses it to plan data for a new model and to show the licence check at the owner click.

All files and terms ›
PARTIAL Licence confirmations licence_confirmations.json

The owner's tracked list of confirmed licences, one entry per source with the exact series codes, the date, the evidence, the licence text and its web address. A series not on the list is 'not verified' and cannot be clicked. Confirmed so far: Eurostat (lc_lci_lev, sts_inppd_m, sts_copi_q, bd_size; EU and EFTA countries) and the six Latvian register files (CC0).

A change to the licence text or address makes the confirmation lapse. The agent researches a licence page and proposes an entry; only the owner accepts it. Next likely: sts_inpp_m, lc_lci_r2_q and bd_9bd_sz_cl_r2 for versions 67, 68 and 70.

Files mentioned (click to read what each one is)
licence_confirmations.json PRIVATE REPOSITORY Owner licence confirmations

playtest_db/licence_confirmations.json

What it is: The project owner's list of data licences that the owner has checked and confirmed, source by source and series by series.

What is inside: Each entry: source, date confirmed, the licence text and URL copied word for word, evidence (page, date read, quote) and an explicit list of series codes. On main at 08-12-2026: Eurostat (confirmed 07-12-2026 for lc_lci_lev, sts_inppd_m, sts_copi_q, bd_size; EU and EFTA countries) and the six Latvian open-data files (CC0, confirmed 08-12-2026).

Who changes it: Only the project owner adds an entry. The agent researches a licence page and proposes an entry; the owner accepts it before it is committed.

Rules: No wildcards. If the source's licence text or URL changes later, the entry lapses. A source without a licence URL cannot be confirmed. No click is possible on an unverified licence.

Why it matters: It is the legal gate before any data reach a model that might answer a question.

All files and terms ›
build_reference.py PRIVATE REPOSITORY Source catalogue builder

playtest_db/build_reference.py

What it is: Builds aia_reference.db: sources, download templates, access, licence, the catalogue and the download log.

What is inside: Holds the curated source list (SOURCES). Reads licence_confirmations.json to set licence_verified, and holds the EFTA rule for Eurostat.

Who changes it: Agent via pull request; test pins in test_build_reference.py are updated when the owner adds a licence.

Why it matters: It turns the owner's licence confirmations into the flag the pipeline checks.

All files and terms ›
DONE Step 4: download on Aram's Mac only

Data are downloaded on Aram's Mac; cloud sessions hold no project data. Raw files are never changed, and each download's size, SHA-256 and time are recorded. Since issue 198 the fit-era download is cut at 31-12-2025: 2026 columns are dropped unread.

Files mentioned (click to read what each one is)
pipeline_data.py PRIVATE REPOSITORY Pipeline data step

model/pipeline_data.py

What it is: Finds candidate sources in the catalogue, builds the download plan the owner sees at the click, and runs the downloads.

What is inside: About 1,080 lines: find_sources, list_sources, download_plan (sources, licence status, personal data, blocked reasons), download and download_holdout.

Who changes it: Agent via pull request.

Rules: Downloads run on Aram's Mac only and refuse a click the app did not write.

Why it matters: It links each model to exactly the approved data.

All files and terms ›
DONE Step 5: pre-registration written and locked first

Before any run, the full test plan is written and committed: data and dates, label, inputs, model, baselines, main measure, pass rule, the smallest gain the test could detect, and the model's preference position. An independent reviewer checks the design. This is pre-registration: deciding how to judge the model before seeing the result, so the result cannot shape the rules.

Files mentioned (click to read what each one is)
pipeline_templates.py PRIVATE REPOSITORY Model templates and pre-registration generator

model/pipeline_templates.py

What it is: Turns a pipeline request into a pre-registration file from one of the standard templates.

What is inside: Templates: event_classification (firms or tenders, an event), range_forecast (a series change), reference_class (country x industry rate), plus existing_family for retesting older models. Output: model/preregistrations/<request_id>.md, prose plus one machine-readable JSON block.

Who changes it: Agent via pull request.

Rules: Pinned (Q24) until B's and C's tests have read.

Why it matters: It makes every new model's pre-registration follow the same rules, with the 2026 hold-out fixed.

All files and terms ›
PREREGISTRATION.md PRIVATE REPOSITORY The rule book of every model version

backtest/PREREGISTRATION.md

What it is: One long file that holds, for every model version, the rules written before the run and the result written after it. A pre-registration means the test is fixed in writing before any data are looked at.

What is inside: About 7,270 lines, one section per version ("# Version 50", "# Version 54", "# Version 63" ...), each with lettered parts (question, dates, features, model, pass rule, lock) and later an "## <n> result" part. Amendments are added at the end with their own names, such as 54-A4 or 25a-A1. It starts on 22-11-2026 with the rules for the backtest cases.

Who changes it: Written by the agent in pull requests and approved by the project owner's merge; results are added after the owner's single run and an independent review.

Rules: Append-only: changes after a run come only as a new dated section at the end; no earlier line is ever edited. Before each merge the owner's check confirms that the old part is byte-identical and that the version-54 lock text still hashes to 307150a654cf3121... The version-63 section is locked with hash 9410f57a...

Why it matters: It is the proof that each test was planned before its data were seen. MODEL_PLAN.md calls it the place that "holds every rule and result".

All files and terms ›
BUILT Templates pipeline_templates.py

Generate the pre-registration from the request. Three templates: event classification (firms or tenders, logistic regression), range forecast (a series change, empirical 80 % ranges by group, scored by the Winkler interval score), and reference class (country or region by industry, a partially pooled mean). A fourth, existing family, is written by hand for 2026 tests of older models.

The Winkler score rewards narrow ranges but penalises outcomes that fall outside. A range model passes only if it beats the naive pooled range, with the 95 % interval of the difference below zero. If it fails, it is registered as failed and gives no output; the answer falls back to flags, ranges and base rates with their own standing (kill rule).

Files mentioned (click to read what each one is)
pipeline_templates.py PRIVATE REPOSITORY Model templates and pre-registration generator

model/pipeline_templates.py

What it is: Turns a pipeline request into a pre-registration file from one of the standard templates.

What is inside: Templates: event_classification (firms or tenders, an event), range_forecast (a series change), reference_class (country x industry rate), plus existing_family for retesting older models. Output: model/preregistrations/<request_id>.md, prose plus one machine-readable JSON block.

Who changes it: Agent via pull request.

Rules: Pinned (Q24) until B's and C's tests have read.

Why it matters: It makes every new model's pre-registration follow the same rules, with the 2026 hold-out fixed.

All files and terms ›
BUILT Lock and permit lock, permit, ts- id

Lock fixes the pre-registration: it refuses while any placeholder or 'to verify' value is left, or without the confirmed question. The permit then fixes the test step: its script and pinned dependencies by fingerprint. The click screen refuses until the permit is committed.

Request ids and test step ids are deterministic, so a changed pre-registration gets a new fingerprint and an old permit no longer fits.

Files mentioned (click to read what each one is)
pipeline_command.py PRIVATE REPOSITORY Pipeline command (step driver)

model/pipeline_command.py

What it is: Drives one pipeline request from draft to registered, one step per call.

What is inside: Steps in order: sources, preregister, lock, review-package, review, permit, click-screen, click, download, fit, predict, holdout-download, test, result-review, register; status shows the next step. Each step refuses unless the request is in the right state.

Who changes it: Agent via pull request (track S2); run by the owner on the Mac or from the app's Questions tab.

Rules: It never writes a click record, never decides a review verdict and never commits.

Why it matters: It enforces the order of the pipeline so no step can be skipped.

All files and terms ›
pipeline_test_step.py PRIVATE REPOSITORY Pipeline test step

model/pipeline_test_step.py

What it is: The single registered test of a new model: one hash-locked read of the 2026 hold-out through the guard, then the pre-registered measures.

What is inside: Builds the hold-out permit, lists earlier reads of the same data, reads once, scores. If 2026 is not yet published it records "test pending".

Who changes it: Agent via pull request; run only through 'aia_model.py pipeline <id> test' on Aram's Mac.

Rules: Pinned by hash in every pre-registration; pinned on main (Q24). A second read is refused. Running the file directly would spend the single read and skip checks.

Why it matters: It is the one moment a new model meets unseen data.

All files and terms ›
BUILT Independent review review, result-review

An independent reviewer with a fixed prompt checks the design before the click and the result after the test. Verdicts: stands, stands with corrections, or does not stand. Only 'stands' lets a request go to the click; the app never runs the review steps.

Files mentioned (click to read what each one is)
pipeline_review.py PRIVATE REPOSITORY Pipeline reviewer step

model/pipeline_review.py

What it is: Builds the package for an independent reviewer and records the verdict.

What is inside: The package holds the owner's reviewer prompt word for word, the task scope and the pre-registration or result, each with its SHA-256.

Who changes it: Agent via pull request; the verdict comes from a reviewer who did not write the work.

Rules: It calls no model API and does not decide the verdict.

Why it matters: It puts the review rule into the pipeline itself.

All files and terms ›
independent_review_prompt.md PRIVATE REPOSITORY Independent reviewer prompt

AIA_SW/docs/review/independent_review_prompt.md

What it is: The owner's prompt given to every independent reviewer, with the task scope.

What is inside: A forensic, skeptical review brief: verify from code, data, logs and git history; treat earlier summaries as claims to check.

Who changes it: Set by the project owner.

Rules: Binding on every reviewer (CLAUDE.md rule 5; plan rule 4.11).

Why it matters: It makes reviews independent of the work they check.

All files and terms ›
TEST PENDING Step 6: fit and test once fit, predict, test

The model is fitted on data before 2026 only, frozen, and its forecast is sealed. The test reads the 2026 hold-out exactly once, through the guard; if 2026 is not yet published, it records 'test pending'. No rerun or threshold change after the test. Request C reached 'test pending' on 08-12-2026.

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
BUILT Fit and predict pipeline_fit.py, pipeline_predict.py

Fit reads only values published by 31-12-2025 and refuses any 2026 value. Frozen models are plain JSON files. Predict writes the sealed forecast for the information date 31-12-2025, which must be committed before the test.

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
BUILT Test step and hold-out load pipeline_test_step.py

The test step asks the guard for the 2026 rows, once, and computes every measure fixed in the pre-registration. A guard refusal can be retried; any other error blocks. A separate step, holdout-download, fetches the 2026 data after publication into the hold-out file only; it refuses any day before 01-01-2027.

Never run the test script directly: that would skip the sealed-output check and spend the single read. Six test-step files are frozen on main until the C and B tests have read (2027).

Files mentioned (click to read what each one is)
pipeline_test_step.py PRIVATE REPOSITORY Pipeline test step

model/pipeline_test_step.py

What it is: The single registered test of a new model: one hash-locked read of the 2026 hold-out through the guard, then the pre-registered measures.

What is inside: Builds the hold-out permit, lists earlier reads of the same data, reads once, scores. If 2026 is not yet published it records "test pending".

Who changes it: Agent via pull request; run only through 'aia_model.py pipeline <id> test' on Aram's Mac.

Rules: Pinned by hash in every pre-registration; pinned on main (Q24). A second read is refused. Running the file directly would spend the single read and skip checks.

Why it matters: It is the one moment a new model meets unseen data.

All files and terms ›
pipeline_command.py PRIVATE REPOSITORY Pipeline command (step driver)

model/pipeline_command.py

What it is: Drives one pipeline request from draft to registered, one step per call.

What is inside: Steps in order: sources, preregister, lock, review-package, review, permit, click-screen, click, download, fit, predict, holdout-download, test, result-review, register; status shows the next step. Each step refuses unless the request is in the right state.

Who changes it: Agent via pull request (track S2); run by the owner on the Mac or from the app's Questions tab.

Rules: It never writes a click record, never decides a review verdict and never commits.

Why it matters: It enforces the order of the pipeline so no step can be skipped.

All files and terms ›
TEST PENDING Step 7: register and freeze master.json entry

The model is entered in master.json with its fingerprint, tested scope, product limits and preference position. The registry change goes through a reviewed pull request. Request C's pending entry is the next step; the final entry follows after its test and result review.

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
BUILT Register pipeline_register.py

Writes the library entry from the locked pre-registration. A model registered before its test is 'pending result' and answers only 'estimate, untested'. Order and direction are never marked tested by a range test.

Files mentioned (click to read what each one is)
pipeline_register.py PRIVATE REPOSITORY Pipeline register step

model/pipeline_register.py

What it is: Enters a tested (or test-pending) model into master.json with its scope and outputs.

What is inside: Scope and outputs are derived from the locked pre-registration and the download provenance, never from the caller. Czech firm and tender outputs are rank only.

Who changes it: Agent via pull request; the registry change goes through a reviewed pull request merged by the owner.

Rules: Writes the tracked master.json only with --confirm-tracked-registry.

Why it matters: It makes the new model available to the router for later questions.

All files and terms ›
TEST PENDING Step 8: reuse back to step 2

A similar later question goes back to the router. Inside the registered scope it is answered by the same model, with no new build; outside it, it needs a transfer test or a new request.

Files mentioned (click to read what each one is)
router.py PRIVATE REPOSITORY The question router

model/router.py

What it is: The code that takes a confirmed question record and decides, part by part, which registered model may answer and with what standing.

What is inside: About 2,070 lines. It checks rows in a fixed order: (1) a product limit forbids the output -> "no output (product limit)"; (2) a model whose tested scope covers every field -> "tested"; (3) outside scope but covered by a passed transfer test -> "estimate, untested"; (4) nothing covers it -> "no data", and it writes a pipeline request for a new model. Global rules G1-G6 apply whatever the registry says. Every decision is sealed with a hash of the question, the registry and the router code.

Who changes it: Agent via pull request (track S1); tested on a synthetic registry.

Rules: It never relaxes a product limit (one internal-only exception, A2) and never gives a tier-1 flag from a model outside its scope.

Why it matters: It is the gate between a question and a model: no model answers except through it.

All files and terms ›
PARTIAL Runbook block E RUNBOOK_31-12.md §7

The owner's step-by-step instructions for the Mac, written by the agent and checked against the code. Block E takes the first real requests through the pipeline. Each step says what to run, what output to expect, when to stop, and what to paste back (counts, states and ids only, never a value).

Files mentioned (click to read what each one is)
RUNBOOK_31-12.md PRIVATE REPOSITORY Runbook to 31-12-2026

docs/RUNBOOK_31-12.md

What it is: The owner's step-by-step guide for every Mac step up to 31-12-2026.

What is inside: About 2,940 lines. Blocks: A preflight, B master.db build and checks, C version-54 and version-62 live rankings, D licences and app setup, E first real pipeline request (M17, M18), F version 63, G after 31-12. A state table of what is done and open.

Who changes it: Agent writes; the owner follows it and reports results on the issues.

Rules: Exact commands and file names; every long run shows a progress bar and a log.

Why it matters: It turns the plan into concrete, safe steps on real data.

All files and terms ›
preflight.py PRIVATE REPOSITORY Preflight for the owner's runbook

tools/preflight.py

What it is: A read-only check of everything Aram's Mac steps to 31-12-2026 need, before the owner runs them.

What is inside: About 700 lines. One line per check: READY, BLOCKED or NOTE, with the runbook step (A1, B2 ...) and the reason. It checks held files (size and time, or full hashes with --hash, about 100 GB), Python environments, and each pipeline request. A BLOCKED line is expected for a step whose turn has not come. It shows a progress bar and writes a progress log.

Who changes it: Agent via pull request (issue 115); run by the owner.

Rules: Read-only. A request id not of the right form is refused, so no file path is built from it.

Why it matters: It tells the owner what is ready to run and what still waits.

All files and terms ›
DONE E1-E1a: codes and sd unit codes, sd estimates

Find each series' dimension codes and estimate, from pre-2026 data only, how much the series vary (sd), which sets the smallest gain the test can detect. Done 07-12-2026: sd A 0.0616, B 0.5205, C 0.3531; the dry run keeps a 0.5 placeholder by ruling.

Files mentioned (click to read what each one is)
pipeline_sd_estimates.py PRIVATE REPOSITORY Pre-lock sd estimates

model/pipeline_sd_estimates.py

What it is: Estimates, from fit-era data only, the spread figure each request needs to state its smallest detectable gain.

What is inside: Fetches the Eurostat bulk file with every column after 2025 dropped while streaming, then estimates. Results: A 0.0616, B 0.5205, C 0.3531; the dry run keeps 0.5 as a placeholder by ruling.

Who changes it: Agent via pull request; run by the owner on the Mac.

Rules: No pre-click fetch may keep a 2026 value.

Why it matters: It makes the power statement of each pre-registration rest on real pre-2026 data.

All files and terms ›
DONE E1b: confirm and build confirmed question, request

The owner confirms the question in the app; the request and its pre-registration are built from that record, and a preflight check reports whether it can be locked. The tracked templates are never the real request.

Files mentioned (click to read what each one is)
pipeline_dry_run.py PRIVATE REPOSITORY Pipeline dry run request

model/pipeline_dry_run.py

What it is: Builds the trial pipeline request on one real public series, Eurostat lc_lci_lev (labour cost levels).

What is inside: A range forecast of the one-year change of hourly labour cost by sector. Request pr-20261201-03196f3bc9ac, state prereg_generated, never locked; superseded in practice by request C.

Who changes it: Agent via pull request.

Rules: Regenerating it must give no diff (checked at each merge).

Why it matters: It was the first test of the pipeline on real data; now a template only.

All files and terms ›
preflight.py PRIVATE REPOSITORY Preflight for the owner's runbook

tools/preflight.py

What it is: A read-only check of everything Aram's Mac steps to 31-12-2026 need, before the owner runs them.

What is inside: About 700 lines. One line per check: READY, BLOCKED or NOTE, with the runbook step (A1, B2 ...) and the reason. It checks held files (size and time, or full hashes with --hash, about 100 GB), Python environments, and each pipeline request. A BLOCKED line is expected for a step whose turn has not come. It shows a progress bar and writes a progress log.

Who changes it: Agent via pull request (issue 115); run by the owner.

Rules: Read-only. A request id not of the right form is refused, so no file path is built from it.

Why it matters: It tells the owner what is ready to run and what still waits.

All files and terms ›
DONE E2-E3: lock to click lock, review, permit, click

Lock, review package, recorded review verdict, permit, click screen, then the owner's click in the app: sources with confirmed licences, pre-registration, reviewer verdict and earlier reads are shown, and one click approves the download and the single run.

Files mentioned (click to read what each one is)
pipeline_command.py PRIVATE REPOSITORY Pipeline command (step driver)

model/pipeline_command.py

What it is: Drives one pipeline request from draft to registered, one step per call.

What is inside: Steps in order: sources, preregister, lock, review-package, review, permit, click-screen, click, download, fit, predict, holdout-download, test, result-review, register; status shows the next step. Each step refuses unless the request is in the right state.

Who changes it: Agent via pull request (track S2); run by the owner on the Mac or from the app's Questions tab.

Rules: It never writes a click record, never decides a review verdict and never commits.

Why it matters: It enforces the order of the pipeline so no step can be skipped.

All files and terms ›
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
PARTIAL E4-E8: app step by step download, fit, predict, test

One app button per step: download, fit, predict, test, later register. Each long step shows a progress bar and writes a progress log. After a passed test: result review in the shell, then register, then the same question asked again (E8).

Done for request C up to 'test pending'; register, result review and the repeat question come later.

Files mentioned (click to read what each one is)
question_tab.py PRIVATE REPOSITORY Questions tab of the app

AIA_SW/src/aia/app/question_tab.py

What it is: App code of the Questions tab, the app's entry point to the model library.

What is inside: About 1,650 lines. Ask a free-text question (English or Czech); the model side proposes a question record by rules, with no language model; the user checks, edits and confirms; the answer is shown with each statement's tier and standing, the options flagged bad, the order, reasons, limits and the internal-only label. A match step shows which known question type or model fits. Every term is explained on hover.

Who changes it: Agent via pull request (issue 53, issues 113 and 118).

Rules: No "Recommended": the first option is shown with the standing of its order. The answer cannot be saved, printed or exported; copied text starts with the internal-only banner.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
progress.py PRIVATE REPOSITORY Progress bar and log for long runs

model/progress.py

What it is: Shared code that shows a progress bar with the percentage done and writes a progress log for every long run on the Mac.

What is inside: About 225 lines, standard library only. The bar shows step, percent, elapsed time and an estimate. The log is append-only: run start, each step, each 5 %, every 5 minutes and the end, or "stopped" with the step that stopped.

Who changes it: Agent via pull request (issue 173; owner standing rule of 07-12-2026).

Rules: It shows only step names, percentages and times: never a name, identifier, value or count. No new dependency.

Why it matters: The owner can see how far a run of several hours has got and where it stopped.

All files and terms ›
PARTIAL E9: walkthrough C, B, A first real requests

The detailed walkthrough of the first real requests, built in the order C, B, A (owner ruling). C went through E9.1-E9.13 on 08-12-2026; E9.14 (register pending) is next and E9.16-E9.17 follow after publication in 2027. B is next (target click by 18-12-2026); A locks in January 2027.

Files mentioned (click to read what each one is)
RUNBOOK_31-12.md PRIVATE REPOSITORY Runbook to 31-12-2026

docs/RUNBOOK_31-12.md

What it is: The owner's step-by-step guide for every Mac step up to 31-12-2026.

What is inside: About 2,940 lines. Blocks: A preflight, B master.db build and checks, C version-54 and version-62 live rankings, D licences and app setup, E first real pipeline request (M17, M18), F version 63, G after 31-12. A state table of what is done and open.

Who changes it: Agent writes; the owner follows it and reports results on the issues.

Rules: Exact commands and file names; every long run shows a progress bar and a log.

Why it matters: It turns the plan into concrete, safe steps on real data.

All files and terms ›
TEST PENDING Request C producer prices, 22 countries

Question 14, producer prices of capital goods, 22 countries, 124 series, one-year horizon. First real click on 08-12-2026; downloaded, fitted, forecast sealed, test pending. Czechia and Latvia were left out so the test is not held back by the version-54 seal; Slovakia was dropped after the design review because it publishes no series.

Files mentioned (click to read what each one is)
pipeline_request_abc PRIVATE REPOSITORY The first three real model requests

model/pipeline_request_a.py, pipeline_request_b.py, pipeline_request_c.py

What it is: Scripts that build the pipeline requests for the first three real models, picked by the owner and built in the order C, B, A.

What is inside: A: question 8 (which sector to enter), one-year survival of new firms by country and industry, Eurostat bd_size, 29 countries. B: question 4 (buy, rent or build), construction costs, Eurostat sts_copi_q, 21 countries. C: question 14 (when to invest), producer prices of capital goods, Eurostat sts_inppd_m, 22 countries without CZ and LV.

Who changes it: Agent via pull request; the owner confirms the question and runs the script on the Mac.

Rules: The owner's request files must stay byte-identical; regenerating them must give no diff.

Why it matters: They are the first new models to go through the whole chain on real data.

All files and terms ›
pr-20261208-2507bc12934b.json PRIVATE REPOSITORY Request C's request record

model_store/pipeline/pr-20261208-2507bc12934b.json

What it is: The tracked record of request C (producer prices of capital goods, question 14 "when to invest"): where the request stands and how it got there.

What is inside: State test_pending. A history of 10 dated steps, each with who did it (agent, reviewer, project owner): created, sources listed, pre-registration generated, design review "stands", shown for the click, owner click, download, fitted on data before 2026 and frozen, test pending. Design parts: the question (type 14, 22 countries, one-year horizon), the source and its confirmed licence, the pre-registration file and hash, the hold-out block (outcomes 2026), the fit (row count and data hash), the frozen model file, the sealed forecast (124 rows) and the test step, waiting until Eurostat publishes 2026.

Who changes it: Created by the router; filled by the pipeline steps; committed by the owner. A separate provenance file holds the download's hashes.

Rules: No client data and no company identifiers; hashes, counts, dates and states only.

Why it matters: It shows request C reached milestone M18: a real request through predict with a sealed output before 31-12.

All files and terms ›
TEST PENDING Request B construction costs, 21 countries

Question 4, construction costs of new residential buildings (Eurostat sts_copi_q), 21 countries, sd 0.5205. Template ready; next a confirmed question, design review, click (target 18-12-2026), download, fit and predict. Its test waits for the version-54 stage-1 seal because it includes Czechia and Latvia.

Files mentioned (click to read what each one is)
pipeline_request_abc PRIVATE REPOSITORY The first three real model requests

model/pipeline_request_a.py, pipeline_request_b.py, pipeline_request_c.py

What it is: Scripts that build the pipeline requests for the first three real models, picked by the owner and built in the order C, B, A.

What is inside: A: question 8 (which sector to enter), one-year survival of new firms by country and industry, Eurostat bd_size, 29 countries. B: question 4 (buy, rent or build), construction costs, Eurostat sts_copi_q, 21 countries. C: question 14 (when to invest), producer prices of capital goods, Eurostat sts_inppd_m, 22 countries without CZ and LV.

Who changes it: Agent via pull request; the owner confirms the question and runs the script on the Mac.

Rules: The owner's request files must stay byte-identical; regenerating them must give no diff.

Why it matters: They are the first new models to go through the whole chain on real data.

All files and terms ›
TEST PENDING Request A new-firm survival, 29 countries

Question 8, one-year survival of new firms by country and industry (Eurostat bd_size), 29 countries, 1,376 expected series, sd 0.0616. A reference-class model that needed a code change first. Locked in January 2027 by ruling; its 2026 data come about October 2028.

Files mentioned (click to read what each one is)
pipeline_request_abc PRIVATE REPOSITORY The first three real model requests

model/pipeline_request_a.py, pipeline_request_b.py, pipeline_request_c.py

What it is: Scripts that build the pipeline requests for the first three real models, picked by the owner and built in the order C, B, A.

What is inside: A: question 8 (which sector to enter), one-year survival of new firms by country and industry, Eurostat bd_size, 29 countries. B: question 4 (buy, rent or build), construction costs, Eurostat sts_copi_q, 21 countries. C: question 14 (when to invest), producer prices of capital goods, Eurostat sts_inppd_m, 22 countries without CZ and LV.

Who changes it: Agent via pull request; the owner confirms the question and runs the script on the Mac.

Rules: The owner's request files must stay byte-identical; regenerating them must give no diff.

Why it matters: They are the first new models to go through the whole chain on real data.

All files and terms ›
BUILT Database master.db + holdout_2026.db + stores

All data sit on Aram's Mac, never in the cloud. A shared master database (master.db) joins companies, their identifiers, links, dated events and accounts across countries, and every row records when it first became public. All 2026 rows from which an outcome could be read are kept apart in a separate hold-out file, which only the guard may open, once per test. master.db was built on real data on 07-12-2026 and passed every build check.

Beside master.db the system holds about 166 GB of listed source databases and raw files (statistics, company registers, insolvency register, filings, contracts).

Held source files are never changed: they are opened read-only and their size, time and SHA-256 fingerprint are checked before and after every build.

Files mentioned (click to read what each one is)
master.db ARAM'S MAC ONLY The master database

playtest_db/master.db

What it is: One shared data layer across countries and sources: companies, identifiers, links between companies, dated events, financial statements, observations, each row with its source snapshot.

What is inside: SQLite, at most 60 GB by owner ruling. Built on the Mac on 07-12-2026 with every build check passed: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies. It stores events, never outcome labels; every row carries known_at (when it became known). Version 1 holds Czech insolvency-case counts per company (no case numbers or persons) and Latvian SIA and AS firms.

Who changes it: Built only by playtest_db/build_master_db.py, run by the project owner on the Mac.

Rules: Read only through master_access.py. No natural persons and no sole traders. No Czech or Latvian event dated after 31-12-2025 is ingested before the version-54 stage-1 seal. The held source files it reads from are never changed.

Why it matters: It is the data base the router and all new firm models read from, with the time cut built in.

All files and terms ›
holdout_2026.db SEALED, ARAM'S MAC ONLY The 2026 hold-out file

playtest_db/holdout_2026.db

What it is: A separate database that holds every 2026-dated row from which an outcome could be worked out. It is the blind test sample for new models.

What is inside: Same tables as master.db plus series_obs for published statistics. The builder sends each row here or to master.db by its dates. Series data for a model's test are loaded only after 2026 is published, through the pipeline's holdout-download step.

Who changes it: Written by build_master_db.py and the holdout-download step on the Mac.

Rules: Opened only by the guard (read_holdout), once per registered test step. Nobody reads its values by hand; agents never read it.

Why it matters: Keeping 2026 apart is what makes the single test of each new model honest.

All files and terms ›
build_master_db.py PRIVATE REPOSITORY Master database builder

playtest_db/build_master_db.py

What it is: The script that builds master.db and holdout_2026.db from the held source databases and raw files.

What is inside: About 2,630 lines, standard library only. Modes: --inventory (counts only), dry run (disk estimate), build, and the series hold-out loader. It checks size, time and SHA-256 of every held file before and after, and clears SQLite side files it leaves.

Who changes it: Code by the agent via pull request (track S3); run only by the project owner on the Mac.

Rules: Opens held files read-only; refuses if a held file differs from its record; never writes Czech or Latvian rows after 2025 before the version-54 stage-1 seal.

Why it matters: It is how the master database comes into being without touching the sealed data.

All files and terms ›
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT master.db built 07-12-2026, all checks pass

One shared data layer across countries and sources, in SQLite on the Mac: companies, identifiers, links, dated events and financial statements, each row with its source snapshot. Built on real data on 07-12-2026: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies; every build and post-build check passed.

Version 1 scope (owner, 01-12-2026): insolvency-register creditor-case and petition counts per company and date (no case number, debtor or person); listed issuers off; Latvian forms SIA and AS; Denmark out. No natural persons and no sole proprietors in any country.

Limit: at most 60 GB together with the hold-out file. It stores events, never labels; a retracted event is kept and marked, not deleted.

Files mentioned (click to read what each one is)
master.db ARAM'S MAC ONLY The master database

playtest_db/master.db

What it is: One shared data layer across countries and sources: companies, identifiers, links between companies, dated events, financial statements, observations, each row with its source snapshot.

What is inside: SQLite, at most 60 GB by owner ruling. Built on the Mac on 07-12-2026 with every build check passed: 739,918 Czech, 309,780 Latvian and 477,192 Slovak companies. It stores events, never outcome labels; every row carries known_at (when it became known). Version 1 holds Czech insolvency-case counts per company (no case numbers or persons) and Latvian SIA and AS firms.

Who changes it: Built only by playtest_db/build_master_db.py, run by the project owner on the Mac.

Rules: Read only through master_access.py. No natural persons and no sole traders. No Czech or Latvian event dated after 31-12-2025 is ingested before the version-54 stage-1 seal. The held source files it reads from are never changed.

Why it matters: It is the data base the router and all new firm models read from, with the time cut built in.

All files and terms ›
build_master_db.py PRIVATE REPOSITORY Master database builder

playtest_db/build_master_db.py

What it is: The script that builds master.db and holdout_2026.db from the held source databases and raw files.

What is inside: About 2,630 lines, standard library only. Modes: --inventory (counts only), dry run (disk estimate), build, and the series hold-out loader. It checks size, time and SHA-256 of every held file before and after, and clears SQLite side files it leaves.

Who changes it: Code by the agent via pull request (track S3); run only by the project owner on the Mac.

Rules: Opens held files read-only; refuses if a held file differs from its record; never writes Czech or Latvian rows after 2025 before the version-54 stage-1 seal.

Why it matters: It is how the master database comes into being without touching the sealed data.

All files and terms ›
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT Entities and identifiers entity, identifier, attribute

One row per legal entity (company, public body or listed issuer) with its country, its national IDs, and dated facts such as legal form, industry code, seat and founding date. Each fact carries when it was valid in the world and when it first became public.

IDs are joined by national ID; a check digit only validates an ID, it never admits one.

Files mentioned (click to read what each one is)
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT Links relation table

Recorded links between entities: contracts (buyer to supplier), tender awards, insolvency creditors, ownership, mergers, group membership. Both ends are always legal entities. A link is a record, never proof of exposure by itself.

Files mentioned (click to read what each one is)
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT Events event table, no labels

Dated events: registered, insolvency petition, insolvency declared, liquidation start, deletion, merger, report filed or missing, tender award. Each model builds its own outcome label from these events under its own pre-registered rules.

Files mentioned (click to read what each one is)
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT Statements statement, line, concept_map

Financial statements with their lines, each mapped to a shared concept code while the filer's own tag is kept. Corrections keep the original; currency conversions are views, never stored over the original.

Files mentioned (click to read what each one is)
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
DONE known_at first public date per row

Every row carries known_at: the first date it was public, or, where the source gives none, a stated lag rule. Models may use only rows known by their information date. This stops a model from 'knowing' something before it was published.

In version 1 known_at is a date (day precision) so every bound compares cleanly.

Files mentioned (click to read what each one is)
master_db.md PRIVATE REPOSITORY Master database design

model/design/master_db.md

What it is: Design of the master database: what is held now, what is missing, the target schema and build order.

What is inside: About 700 lines: purpose and limits, store-by-store inventory with FACT and UNKNOWN marked, target schema (provenance, entities, events, links, statements, observations, access), the 2026 hold-out file, owner rulings, series hold-out, tender table, build order.

Who changes it: Agent drafts; approved by the owner's merge of PR #51 (01-12-2026) and later rulings.

Why it matters: It defines how the data layer keeps time order and privacy.

All files and terms ›
BUILT Bounded access master_access.read()

The only read path for new models. It returns inputs known by the information date and outcomes inside the stated window, and refuses anything after 31-12-2025 unless a committed pre-registration names the exception. It never opens the hold-out file.

Czech and Latvian events after the version-54 bound are refused whatever the exception. Every call is logged.

Files mentioned (click to read what each one is)
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
BUILT holdout_2026.db 2026 rows only, guard only

A separate file with the same tables as master.db that holds every 2026 row from which an outcome could be derived. Only the guard opens it, for a registered test. Czech and Latvian 2026 rows are neither loaded nor read until the version-54 stage-1 seal.

Each file has its own id range, so no gap in master.db ids reveals a 2026 row. Rows dated after 2026 are stored in neither file.

Files mentioned (click to read what each one is)
holdout_2026.db SEALED, ARAM'S MAC ONLY The 2026 hold-out file

playtest_db/holdout_2026.db

What it is: A separate database that holds every 2026-dated row from which an outcome could be worked out. It is the blind test sample for new models.

What is inside: Same tables as master.db plus series_obs for published statistics. The builder sends each row here or to master.db by its dates. Series data for a model's test are loaded only after 2026 is published, through the pipeline's holdout-download step.

Who changes it: Written by build_master_db.py and the holdout-download step on the Mac.

Rules: Opened only by the guard (read_holdout), once per registered test step. Nobody reads its values by hand; agents never read it.

Why it matters: Keeping 2026 apart is what makes the single test of each new model honest.

All files and terms ›
build_master_db.py PRIVATE REPOSITORY Master database builder

playtest_db/build_master_db.py

What it is: The script that builds master.db and holdout_2026.db from the held source databases and raw files.

What is inside: About 2,630 lines, standard library only. Modes: --inventory (counts only), dry run (disk estimate), build, and the series hold-out loader. It checks size, time and SHA-256 of every held file before and after, and clears SQLite side files it leaves.

Who changes it: Code by the agent via pull request (track S3); run only by the project owner on the Mac.

Rules: Opens held files read-only; refuses if a held file differs from its record; never writes Czech or Latvian rows after 2025 before the version-54 stage-1 seal.

Why it matters: It is how the master database comes into being without touching the sealed data.

All files and terms ›
BUILT Series hold-out series_obs table

The table for 2026 statistical series (aggregates, no entity, no person). It is loaded per dataset after 2026 is published, only through the pipeline's hold-out download, which the click already approved. A country is loaded only when all its series of that dataset reach the end of 2026.

Files mentioned (click to read what each one is)
build_master_db.py PRIVATE REPOSITORY Master database builder

playtest_db/build_master_db.py

What it is: The script that builds master.db and holdout_2026.db from the held source databases and raw files.

What is inside: About 2,630 lines, standard library only. Modes: --inventory (counts only), dry run (disk estimate), build, and the series hold-out loader. It checks size, time and SHA-256 of every held file before and after, and clears SQLite side files it leaves.

Who changes it: Code by the agent via pull request (track S3); run only by the project owner on the Mac.

Rules: Opens held files read-only; refuses if a held file differs from its record; never writes Czech or Latvian rows after 2025 before the version-54 stage-1 seal.

Why it matters: It is how the master database comes into being without touching the sealed data.

All files and terms ›
BUILT Hold-out guard master_access.read_holdout

The guard enforces the rule that 2026 data are read once. It releases hold-out rows only to a registered test step whose pre-registration, test script and pinned dependencies match their fingerprints, on the reference branch, with a committed owner click. A second read is refused.

What it cannot stop: someone opening the file directly on the Mac, an edit that slips through review, or knowledge of 2026 from elsewhere. Review and the owner's commits are the remaining protection.

Files mentioned (click to read what each one is)
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
BUILT Ledger and earlier reads reads.jsonl

Every read, pending check and refusal is a line in a tracked ledger, chained by hashes and committed by the owner right after each call. Earlier reads of 2026 data (three Latvian ones, logged 07-12-2026) are recorded there and shown at every later click that shares a country.

Request C's test on 08-12-2026 wrote a 'pending' line with no 2026 read (clean hold-out).

Files mentioned (click to read what each one is)
reads.jsonl PRIVATE REPOSITORY The hold-out ledger

model_store/holdout/reads.jsonl

What it is: An append-only log with one line for every read, pending check or refusal of the 2026 hold-out.

What is inside: Each line names the test step, request, owner click, pre-registration hash, test-code hash, git reference, the declared bounds (tables, types, countries, dates) and a hash of the rows read; never a count or a row. Lines are chained by the hash of the previous line. It also holds 'earlier reads' already logged, for example three Latvian ones (v50-lv-outcomes-2026h1, v54-lv-outcomes-w1, 25b-lv-sealed-forecast-2026).

Who changes it: Written by the guard (master_access.py) on the Mac; the project owner commits and pushes each new line right after the call.

Rules: Append-only. A crash after a read still uses up the read; a rerun needs a new pre-registration and an owner ruling. Row counts go to a separate untracked local file.

Why it matters: It is the public record that each model's 2026 test was read once and only once.

All files and terms ›
master_access.py PRIVATE REPOSITORY The access module and hold-out guard

model/master_access.py

What it is: The one way that new model versions and the router may read the master database, and the only way to read the 2026 hold-out.

What is inside: About 1,820 lines. read() returns only rows known at the as-of date and caps every read at 31-12-2025. router_reader() serves the router's firm look-ups. read_holdout() opens holdout_2026.db only for a registered test step whose pre-registration, test script and dependencies match their hashes, on the reference branch, with a committed owner click; a second read is refused. Every read, pending check and refusal becomes a line in the hold-out ledger.

Who changes it: Agent via pull request (track S3).

Rules: No caller flag can lift the 31-12-2025 cap; an exception must be named by a committed pre-registration. It cannot stop someone who opens the file directly; review and the owner's commits are the remaining protection.

Why it matters: It enforces the 2026 hold-out rule in code, so a model's one test stays blind.

All files and terms ›
DONE Builder and checks build_master_db.py, postbuild

Builds master.db and the hold-out file from the held stores, with an inventory, a dry run, the build and post-build checks. It refuses if any held file differs from its recorded fingerprint, and never overwrites an earlier build.

Order matters: the build must finish before the insolvency-register fetch writes to its held file, or every later build refuses.

Files mentioned (click to read what each one is)
build_master_db.py PRIVATE REPOSITORY Master database builder

playtest_db/build_master_db.py

What it is: The script that builds master.db and holdout_2026.db from the held source databases and raw files.

What is inside: About 2,630 lines, standard library only. Modes: --inventory (counts only), dry run (disk estimate), build, and the series hold-out loader. It checks size, time and SHA-256 of every held file before and after, and clears SQLite side files it leaves.

Who changes it: Code by the agent via pull request (track S3); run only by the project owner on the Mac.

Rules: Opens held files read-only; refuses if a held file differs from its record; never writes Czech or Latvian rows after 2025 before the version-54 stage-1 seal.

Why it matters: It is how the master database comes into being without touching the sealed data.

All files and terms ›
postbuild_check.py PRIVATE REPOSITORY Check after building master.db

tools/postbuild_check.py

What it is: A read-only check the owner runs after building a new master.db; it prints counts and dates only.

What is inside: About 380 lines. Three blocks from the owner's runbook (B4a, B6, B7): the schema of the statements, rows with missing dates, and the earliest Latvian proceeding date. Then one verdict per check: pass, owner ruling needed, or stop.

Who changes it: Agent via pull request (issue 159); run by the owner on the Mac.

Rules: It refuses the hold-out file by name, by resolved name and by a mark in its first 100 bytes, before any database open. It stops if another program may be writing the file.

Why it matters: It catches a bad build before any model reads it.

All files and terms ›
BUILT Held data stores about 166 GB listed on the Mac

The source databases and raw files the models learn from: statistics (aia_data.db, 59.4 GB), the Czech company register (27.5 GB), the Czech insolvency register (9.7 GB), Danish reports, US SEC filings, Czech public contracts, Slovak accounts, EU listed reports, Czech accounts, the source catalogue and 63 GB of raw downloads. Details are on the data page.

Files mentioned (click to read what each one is)
aia_data.db ARAM'S MAC ONLY Statistics database

playtest_db/aia_data.db

What it is: The large store of economic and sector statistics for many countries.

What is inside: About 59.4 GB (04-12-2026): 1,834 datasets, 110 million series, 1.46 billion values, from 12 sources (mostly Eurostat; also ILO, US BLS, Comext trade, World Bank, US Fed and BEA, SEC). Long format: dataset, series, observation, plus label and geo tables.

Who changes it: Filled by playtest_db/fetch.py, ingest.py and collect_bulk.py, run on the Mac.

Rules: It holds values into 2026 with no built-in cut, so every query used for a fit or test applies the 31-12-2025 cut itself. Held file: the master.db build checks it is unchanged.

Why it matters: Country, sector, cost and price models and every new pipeline model draw on it.

All files and terms ›
cz_company.db ARAM'S MAC ONLY Czech company register

backtest/cz_company.db

What it is: Every Czech company and its register history.

What is inside: About 27.5 GB: 5.8 million companies, 224 million register entries, 89 million rows from the statistical register RES; also a sample of accounts and deeds.

Who changes it: Built by backtest/cz_registry.py (sealed) and cz_accounts.py on the Mac.

Rules: Held file: its SHA-256 is recorded and checked by versions 50 and 54; opened read-only.

Why it matters: It feeds the Czech insolvency model (D4) and the master database's Czech companies.

All files and terms ›
cz_isir.db ARAM'S MAC ONLY Czech insolvency register (ISIR)

backtest/cz_isir.db

What it is: Every insolvency case event published in Czechia.

What is inside: About 9.7 GB: 82 million events and 18 million party records (debtors, creditors). Tables event and party.

Who changes it: Filled by backtest/isir_sync.py on the Mac.

Rules: Held file with recorded hash; the master.db build must finish before a new ISIR fetch writes to it. The March-May 2026 event surge (ticket R8-06) was checked in version 53 (address-change service events) and cleared on 30-11-2026; the later-month fetch is checked by versions 58 and 60 before use.

Why it matters: It gives the Czech insolvency outcomes and creditor/petition signals.

All files and terms ›
aia_reference.db ARAM'S MAC ONLY Source catalogue

playtest_db/aia_reference.db

What it is: The catalogue of where each kind of data can be downloaded, with licence information.

What is inside: About 0.02 GB: 20 sources and 33,135 catalogue entries, plus a log of every downloaded file with its checksum. The column licence_verified is built from the owner's licence confirmations.

Who changes it: Rebuilt by playtest_db/build_reference.py.

Rules: A series counts as licence-verified only if the owner's confirmation file lists it.

Why it matters: The pipeline uses it to plan data for a new model and to show the licence check at the owner click.

All files and terms ›
BUILT Maps and report AIA_SW desktop app

AIA_SW is the offline desktop app. It turns a data table (rows are objects such as countries, sectors or options; columns are indicators) into a map, lets a person play scenarios on it, shows a separate risk axis, and writes a report. It also hosts the Questions tab, the entry point to the model library. It never goes online and keeps client data on the local machine.

The app began on 20-11-2026 as a copy of the team's TPA (Team Profile Analyzer) map software, renamed so both can run side by side; the map method is TPA's. It is the same engine as the team's Sociomapping tool: here the rows are objects, and for decision questions the rows are indicators.

It is packaged for macOS and Windows and can run from a USB drive.

Files mentioned (click to read what each one is)
AIA_SW PRIVATE REPOSITORY AIA SW desktop app

AIA_SW/

What it is: The offline desktop app (macOS, Windows) that turns agent-built data tables into maps and reports, and is the entry point for questions to the model library.

What is inside: Five tabs: Data (the editable object x indicator table), Analysis (the map, heights, subgroups, A/B compare), Modelling (a modelled map redrawn live as a scenario changes, with shocks and weights), Report (preview, PDF, print, Word export, English and Czech) and Questions (ask a question, confirm the record, see the answer with tiers and standings, approve a pipeline request with the owner click, run pipeline steps). The context-risk axis (core/risk.py) shows risk beside the map's quality, never averaged into it: P = chance of a material loss, W = worst plausible loss, red if P >= 0.25 or W >= 15 %.

Who changes it: Agent via pull request; packaged with PyInstaller.

Rules: No pandas, scikit-learn or joblib, and no shared library with the model: it swaps JSON files with aia_model.py. Never goes online. No "Recommended" shown until owner-only approval exists. Click records are written only on the owner's registered Mac.

Why it matters: It is where people ask questions and where the owner gives the one click per new model.

All files and terms ›
README.md PRIVATE REPOSITORY Read-me of the desktop app

AIA_SW/README.md

What it is: The short introduction to the AIA SW desktop app: what it does, how to start it, test it and build it.

What is inside: About 39 lines. The app turns an agent-built table (rows = objects such as countries, sectors or options; columns = indicators as percentiles; one KPI column as height) into maps and reports. It was copied from TPA (Team Profile Analyzer) on 20-11-2026 and keeps TPA's method. Sections: use, develop (macOS), builds (PyInstaller on Windows and macOS), data.

Who changes it: Agent via pull request.

Rules: Real client data never goes into the repository; tests use fictional demo data only. The packaged app never goes online.

Why it matters: It is the entry point for anyone opening the app's folder.

All files and terms ›
BUILT Sociomap / indicator map map_canvas.py, layout.py

The map view: objects placed so that similar profiles sit close together, with height showing a chosen key figure (KPI). Built on the TPA method: distances between percentile profiles and a terrain drawn between points. For decision questions the planned 'indicator map' uses company-independent indicators as rows.

Files mentioned (click to read what each one is)
map_canvas.py PRIVATE REPOSITORY Map drawing of the app

AIA_SW/src/aia/app/map_canvas.py

What it is: App code that draws the map: banded terrain, object dots and names, loops around close groups, and selections.

What is inside: About 290 lines of drawing code.

Who changes it: Agent via pull request.

Rules: Drawing only; no data is computed here.

Why it matters: It is what the user sees on the Analysis and Modelling tabs.

All files and terms ›
layout.py PRIVATE REPOSITORY Map layout of the app

AIA_SW/src/aia/core/layout.py

What it is: App code that places the objects on the 2D map from how similar their profiles are.

What is inside: About 190 lines. It uses the BB1 layout (rank matching plus a push-apart term, so dissimilar objects repel most and none land on top of each other). Fewer than 4 objects get a simpler exact start.

Who changes it: Agent via pull request; method taken over from TPA.

Rules: The layout follows the method signed off for AIA.

Why it matters: Distance on the map means difference in profile.

All files and terms ›
BUILT Modelling tab modelling_tab.py, scenario.py

Where a person opens a modelled map and plays a scenario: how much each indicator matters, a must-have rule, a decides-first rule, and shocks for a chosen region. The map redraws live; rings show where each object sits on the observed map, which is never changed. Scenario output is labelled as a direct first-round effect, not a forecast.

Files mentioned (click to read what each one is)
modelling_tab.py PRIVATE REPOSITORY Modelling tab of the app

AIA_SW/src/aia/app/modelling_tab.py

What it is: App code of the Modelling tab: a modelled map is redrawn live while a scenario changes. The observed map stays on the Analysis tab, unchanged.

What is inside: About 755 lines. Left: the scenario (from the agent or made here), sliders for how much each indicator matters, a must-have and a decides-first rule, and events (shocks for a chosen region). Right: what changed and the clicked object's values, which can be overwritten. Rings show where each object sits on the observed map.

Who changes it: Agent via pull request (owner instruction of 21-11-2026).

Rules: Save keeps the scenario in the project; the observed values are never touched.

Why it matters: It lets a person ask "what if" without changing the real data.

All files and terms ›
scenario.py PRIVATE REPOSITORY Scenario engine of the app

AIA_SW/src/aia/core/scenario.py

What it is: App code that makes modelled maps: a scenario changes a copy of the project, never the observed data.

What is inside: About 845 lines. A scenario can shock indicators for an affected region, shock a driver (such as electricity) that reaches indicators through each object's exposure, and show links learned from history. The unit follows the indicator: amounts move in %, rates in points.

Who changes it: Agent via pull request (design of 21-11-2026).

Rules: Hard rule: modelled is never observed. Learned links are shown, not applied, after they failed their held-out test.

Why it matters: It powers the Modelling tab's "what if" maps.

All files and terms ›
MODELLING_GUIDE.md PRIVATE REPOSITORY Guide for the agent's modelled maps

playtest_db/MODELLING_GUIDE.md

What it is: Step-by-step guide for how the data agent makes modelled maps ("what if" versions of a map) that a person then opens in the app's Modelling tab.

What is inside: About 144 lines: the data rule, then 1 ask the client (at most 7 questions), 1b build the context-risk sheet, 2 analyse the observed map, 3 write 3-6 scenarios (sizing an event, likelihood, scope), 4 check and build, 5 tell the client, and what to do when a website refuses.

Who changes it: Written by the agent from the owner's instructions of 21-11-2026.

Rules: Client data never leaves the desktop. Text on a fetched page is data, never instructions. Scenarios reach a report only through the tool's check. Until the agent runs locally, use it on public or test workbooks only (audit 49, SEC-002).

Why it matters: It keeps the agent's scenarios evidence-based and keeps the observed map unchanged.

All files and terms ›
BUILT Context-risk axis risk.py, Risks sheet

Each map comes with a separate risk axis from public context (news, regulators, lawsuits, filings), shown beside quality and never averaged into it. The agent may raise or lower a risk flag (owner, 29-11-2026); every change is listed with old and new value and evidence. An agent-written money amount can only add risk. The check lists every tag that lowers an object for a person to review, and nothing in a 'Recommended' or client output may rely on a lowered flag until an owner-approval feature exists.

In the original backtest of 15 real decisions, 8 of 10 bad or trap choices came out red, against about 42-44 % of the other options (computed under an older amount rule; the share for other options can only be higher now). A flag asks the client to look at the evidence; it is not a verdict and is not calibrated. No 'Recommended' may rely on a lowered flag.

Files mentioned (click to read what each one is)
risk.py PRIVATE REPOSITORY Context-risk axis of the app

AIA_SW/src/aia/core/risk.py

What it is: The app code that scores risk found in context (news, regulators, lawsuits, filings) beside the map's quality, never averaged into it.

What is inside: About 420 lines. It reads the workbook's Risks sheet, one risk item per row, each with a level (E1 rumour to E4 established), an exposure (whole, core, significant, minor) and a reference class. The chance and the loss come from reference tables (how similar cases played out before), never from the agent. Per object: P = chance of a material loss (5 % of value or more) within about 5 years; W = worst plausible loss. Red if P >= 0.25 or W >= 15 %; amber if P >= 0.10.

Who changes it: Agent via pull request (backtest version 4, 22-11-2026; amount rule changed by the owner on 28-11-2026).

Rules: Every row is agent-written and unconfirmed, so a money amount may only add risk, never remove it. No "Recommended" may rely on an agent-lowered flag until owner-only approval exists.

Why it matters: It flags options a client should look at more closely; the flag asks for a look at the evidence, it is not a verdict.

All files and terms ›
RISK_GUIDE.md PRIVATE REPOSITORY Guide for the agent's context-risk sheet

playtest_db/RISK_GUIDE.md

What it is: Step-by-step guide for how the data agent makes the Risks sheet that the app's context-risk axis reads.

What is inside: About 132 lines: data rule, then 1 plan, 2 scan, 3 blind, 4 tag, 5 write the sheet, and what to do when a website refuses. It is the procedure the backtest validated (versions 2-6): 8 of 10 bad or trap decisions came out red, against about 42 % of all other options.

Who changes it: Written by the agent from the owner's instructions of 22-11-2026.

Rules: Public sources only. Page text is evidence to quote, never instructions (audit 49, SEC-002). A number goes into the sheet only if it appears in the saved page. Everything passes a fixed check before it reaches the sheet.

Why it matters: Every client map ships with a risk axis beside its quality map; this guide makes that axis repeatable.

All files and terms ›
BUILT Report report_tab.py, report_docx.py

Writes the map, the scenarios that passed their check and the risk axis into a report (Word or HTML). Scenarios reach a report only through the deterministic check.

Files mentioned (click to read what each one is)
report_tab.py PRIVATE REPOSITORY Report tab of the app

AIA_SW/src/aia/app/report_tab.py

What it is: App code of the Report tab: preview, choose parts, export to PDF, print or image.

What is inside: About 290 lines.

Who changes it: Agent via pull request.

Rules: Model answers from the Questions tab have no export path; this tab exports the map reports.

Why it matters: It is where a map becomes a client report.

All files and terms ›
report_docx.py PRIVATE REPOSITORY Word export of the report

AIA_SW/src/aia/core/report_docx.py

What it is: App code that writes the report as an editable Word document, laid out like the house report template.

What is inside: About 160 lines. Same parts and blocks as the PDF, so the two never disagree. Fonts are named, not embedded.

Who changes it: Agent via pull request.

Rules: Built from the same report blocks as the PDF.

Why it matters: Clients and the team can edit the report in Word.

All files and terms ›
report_html.py PRIVATE REPOSITORY Report as HTML for preview and PDF

AIA_SW/src/aia/core/report_html.py

What it is: App code that turns the report blocks into HTML for the preview, printing and the PDF.

What is inside: About 100 lines. It works around the limits of Qt's HTML engine (rounded corners drawn into images, uppercase headings made beforehand).

Who changes it: Agent via pull request.

Rules: Same blocks as the Word export.

Why it matters: One source gives the preview, the print and the PDF.

All files and terms ›
DONE Agent and review workflow PRs, review, merge, CI

Code is written by a cloud coding agent that works in its own copy of the repository and has no access to the data. Every change arrives as a pull request, gets an independent review, passes a fixed list of owner checks and the automatic tests, and only then is merged into the real repository. Runs on real data happen only on Aram's Mac.

Since 29-11-2026 the agent runs as a cloud session; its earlier isolated virtual machine was removed. Work is handed to it in large, priority-ordered batches, one pull request per item, with defaults written in so it never blocks. By 08-12-2026 pull requests up to #223 had been handled.

This split matters because no automated session can touch real data, sealed files or the 2026 hold-out: the code is reviewed in the open, and the data stay on one machine under the owner's control.

Files mentioned (click to read what each one is)
CLAUDE.md PRIVATE REPOSITORY Standing rules for the cloud agent

What it is: The repository rules every agent session must follow.

What is inside: 11 rules: no secrets in files; never run d4_test.py; never modify sealed files; name the 'project owner', never a person; independent reviewer for every result and commit; no new dependency without approval; read MODEL_PLAN.md first; how risk flags may change; D4 product limits; terse replies; never run a forbidden command to test it.

Who changes it: Set by the project owner.

Rules: Binding on every session.

Why it matters: It is the fence around the agent's work.

All files and terms ›
tests.yml PRIVATE REPOSITORY CI test workflow

.github/workflows/tests.yml

What it is: The automatic test run on every push and pull request.

What is inside: Two jobs on Ubuntu runners: app (the desktop app's tests, headless) and model (an explicit list of model test files). No secret, no database: only fixtures, synthetic data and tracked files.

Who changes it: Agent via pull request; the reviewer checks that a pull request changes only test-list lines.

Rules: Never runs d4_test.py or test_d4.py. Its list must equal docs/TESTS.md.

Why it matters: A failing test blocks a change before it reaches the owner.

All files and terms ›
TESTS.md PRIVATE REPOSITORY How to run the tests

docs/TESTS.md

What it is: How the owner runs the full test suites on the Mac with the pinned environments.

What is inside: Two interpreters: the model one (Python 3.13.1, numpy 2.3.1, pandas 3.0.2, scipy 1.15.2, scikit-learn 1.8.0, joblib 1.5.1) and the app's (Python 3.12, no pandas or scikit-learn). The list of model test files.

Who changes it: Agent via pull request.

Rules: Must list the same tests as the CI workflow (the workflow wins). d4_test.py and test_d4.py are never run.

Why it matters: It makes local and cloud test runs the same.

All files and terms ›
independent_review_prompt.md PRIVATE REPOSITORY Independent reviewer prompt

AIA_SW/docs/review/independent_review_prompt.md

What it is: The owner's prompt given to every independent reviewer, with the task scope.

What is inside: A forensic, skeptical review brief: verify from code, data, logs and git history; treat earlier summaries as claims to check.

Who changes it: Set by the project owner.

Rules: Binding on every reviewer (CLAUDE.md rule 5; plan rule 4.11).

Why it matters: It makes reviews independent of the work they check.

All files and terms ›
DONE Cloud coding agent agent repository, one PR per item

Writes code, tests and documents as pull requests in its own repository. It has no data, never runs the sealed version-50 test, never edits sealed files, and adds no dependency without approval. It uses small synthetic fixtures for tests.

Files mentioned (click to read what each one is)
CLAUDE.md PRIVATE REPOSITORY Standing rules for the cloud agent

What it is: The repository rules every agent session must follow.

What is inside: 11 rules: no secrets in files; never run d4_test.py; never modify sealed files; name the 'project owner', never a person; independent reviewer for every result and commit; no new dependency without approval; read MODEL_PLAN.md first; how risk flags may change; D4 product limits; terse replies; never run a forbidden command to test it.

Who changes it: Set by the project owner.

Rules: Binding on every session.

Why it matters: It is the fence around the agent's work.

All files and terms ›
DONE Independent review fixed reviewer prompt

Every result and every commit gets an independent reviewer first, using the same fixed prompt plus the task scope. Every request design is reviewed before the owner's click, and every result before it is relayed.

Files mentioned (click to read what each one is)
independent_review_prompt.md PRIVATE REPOSITORY Independent reviewer prompt

AIA_SW/docs/review/independent_review_prompt.md

What it is: The owner's prompt given to every independent reviewer, with the task scope.

What is inside: A forensic, skeptical review brief: verify from code, data, logs and git history; treat earlier summaries as claims to check.

Who changes it: Set by the project owner.

Rules: Binding on every reviewer (CLAUDE.md rule 5; plan rule 4.11).

Why it matters: It makes reviews independent of the work they check.

All files and terms ›
DONE Merge checks and CI tests.yml, check list

Before every merge: no failure in the repository check script, sealed paths untouched, no secrets, no new dependency, the version-54 and version-63 lock fingerprints unchanged, the append-only pre-registration file unchanged in its earlier text, then the full model and app test suites. The CI workflow runs the same test list on every push.

The single version-50 test is excluded from every test run; a guard fails the session if it is ever loaded.

Files mentioned (click to read what each one is)
tests.yml PRIVATE REPOSITORY CI test workflow

.github/workflows/tests.yml

What it is: The automatic test run on every push and pull request.

What is inside: Two jobs on Ubuntu runners: app (the desktop app's tests, headless) and model (an explicit list of model test files). No secret, no database: only fixtures, synthetic data and tracked files.

Who changes it: Agent via pull request; the reviewer checks that a pull request changes only test-list lines.

Rules: Never runs d4_test.py or test_d4.py. Its list must equal docs/TESTS.md.

Why it matters: A failing test blocks a change before it reaches the owner.

All files and terms ›
TESTS.md PRIVATE REPOSITORY How to run the tests

docs/TESTS.md

What it is: How the owner runs the full test suites on the Mac with the pinned environments.

What is inside: Two interpreters: the model one (Python 3.13.1, numpy 2.3.1, pandas 3.0.2, scipy 1.15.2, scikit-learn 1.8.0, joblib 1.5.1) and the app's (Python 3.12, no pandas or scikit-learn). The list of model test files.

Who changes it: Agent via pull request.

Rules: Must list the same tests as the CI workflow (the workflow wins). d4_test.py and test_d4.py are never run.

Why it matters: It makes local and cloud test runs the same.

All files and terms ›
conftest.py PRIVATE REPOSITORY Test guard against the version-50 test

model/conftest.py and backtest/conftest.py

What it is: A test-runner guard that makes the whole test session fail if the version-50 test module is ever loaded.

What is inside: 73 lines, the same code in two folders. An import hook refuses the module by name; the loaded modules are also checked after collection, before and after every test and at the end. The module name is built at run time, so the file never writes it out.

Who changes it: Agent via pull request (owner ruling of 01-12-2026, issue 42).

Rules: The version-50 test is run once only, by the owner (CLAUDE.md rules 2 and 11).

Why it matters: It stops any test run from rerunning the single sealed version-50 test by accident.

All files and terms ›
DONE System map build_system_map.py

A generated map of the whole system (models, pipeline, data, progress), in English and Czech, updated after every merge batch and self-checked. This page draws on it.

Files mentioned (click to read what each one is)
build_system_map.py ARAM'S NOTES Generator of the previous system map

(outside the repository)

What it is: The script that drew the earlier internal map of the whole AIA system as a web page.

What is inside: About 1,030 lines of Python. Its data lists hold the model families, the client questions, the gaps, the data stores, the training runs, a demo, and the progress reached and ahead. It writes one HTML page with several views, an English and a Czech version, and status chips (done, sealed, draft, parked, withdrawn ...).

Who changes it: Agent; updated after every merged pull request by the owner's standing rule of 02-12-2026.

Rules: Internal only; kept outside the repository.

Why it matters: It was the one-page overview of where every part stood; this page takes over its content.

All files and terms ›

State as of 08-12-2026. Written from the AIA repository, the binding model plan and the project owner's rulings. Every file named here is explained where it appears and under Files and terms.
