<!-- Text of the MVP Map page, version 1798666181-f0ef, exported 31 Dec 2026. Drawn, not edited. -->

# Overview > Overview  (#overview)

WHAT WE ARE BUILDING, AND HOW
From the client's goal to a report that shows its proof

A client wants more profit and faces a decision. AIA researches the client's market and pain points, computes every option, shows the solutions on a map, and writes a report in which every number links to its source.

1
THE GOAL: WHAT THE CLIENT GETS
The goal, written down
Usually more profit. One decision and its rule.
The client's context
Own data · market, competitors, pain points · every input a range.
Every option computed
Across 20,000 possible futures.
The answer you can see
The client's goals and priorities give the verdict. Solutions sit on the 2D map.
A report that shows its proof
Recommendation, pilot plan, a source beside every number.
2
THE FUNCTIONS: NINE STEPS OF ONE STUDY. CLICK A STEP.
1
Zadání
Turn the client's problem into one clear decision.
2
Data
Use the client's files, safely and only as agreed.
3
Rešerše
Research the client's market and collect public facts, each with its proof.
4
Předpoklady
Every input becomes a range with a person behind it.
5
Model
Compute every option across thousands of possible futures.
6
Výsledky
Apply the rule and look at the decision from every side.
7
Sociomap
Draw the table behind the question as one map: what belongs together, and what serves the question best.
8
Osnova reportu
Plan every point of the report, each with its proof.
9
Report
Write the report around the proven points; approve and send.
3
THE INFRASTRUCTURE: WHAT THE STEPS RUN ON
Client files and data contracts
Kept once, read by page and row. Only agreed columns are used.
Deep Research
On every study: market, competitors, pain points. A person checks it. Feeds the inputs, the models, the map, the master database and the report.
Cost model and the client's goals
20,000 futures, the same every time.
Map engine
Each map passes a planted-answer test.
Outline and report builder
Only sourced points. One approved version to download.
Models: question → router → registered model → answer with its confidence
No model or low confidence: research again, and a new model on your click, tested once on 2026 data. It learns from the master database.
on Aram's computer, not in the repo yet Q-MASTERSW
AIVyzkumnik, the AI lead · the workbench · one study in nine steps
It proposes, a person decides. Paid work is quoted and held first.
Evidence rules: a grade and a source on every number
A method the methodologist has not approved is printed as an estimate, with a label.
Protection and proof
Client material reaches AI only over approved routes. The whole journey is proven on known answers and planted mistakes.
How research and the models answer a question
same question
no model: research
+ client context, current facts, sources
low confidence: research again (✓ a person approves)
no model
passes: registered
fails: no output
Study question
from Zadání: the decision
and the missing inputs
Deep Research
every study: market, competitors,
pain points, solutions, profit
✓ A person approves
the run and its cost, then
checks every quote
Checked findings
the client context and
public values, with sources
Study content
Osnova and Report,
every point with its source
✓ Question layer
makes the question a record;
a person confirms its date
Router
finds a registered model
that covers the question
Registered models
each tested once on data
it had never seen
Answer + confidence
tested, or an untested estimate
(rank or direction only)
Into the study
Model and Výsledky,
the 2D map (Sociomap)
New-model request
drafted when no model fits
(D-NOMODEL)
✓ Your click
approves sources, licences,
personal data, one run
Fit, then one test
learns from data to 2025,
tested once on 2026
Master database
public data (207 GB) and
checked research findings
research
✓
a person approves
built on Aram's computer, not in the repo yet
Q-MASTERSW
Q-DATALIC
Q-MAPMODELS
One mark is one card the study stops without:
built
in a plan file
planned, waits on an open point
in the scope record only
part has no plan
no plan yet
78
cards in the MVP
46
of them the study stops without
7 built
35 in a plan file
2 planned, waits on an open point
2 no plan yet
291–446
build days to the end of the MVP, in waves 1 to 5
72
decisions made
56
questions open
12
statements say when it is done
What the client gets
A recommendation with a pilot plan, the tables and maps behind it, and a report that says only what was proven.
Why it can be trusted
The rule for choosing is written before any result. Every number carries a grade and a link to its source. A method the methodologist has not approved is printed as an estimate, with a label.
What the MVP is
One study from the first conversation to the approved report: Deep Research on the client's context, one cost model, maps from several inputs, a report in Czech.

Version of 14 Dec 2026. Plan status is read from the plan files of 10 Nov, the scope record of 9 Nov and the research plan drafted on 6 Dec.

What is in the MVP, and what is not

One study, the ChemVitro site decision, was carried from the brief to the approved report on 30 Nov. In the MVP is what that study stops without, plus what you had already put in. Open a row for its cards, and mark a card Keep, Later or Cut. The marks show whether a plan builds each needed card.

built
in a plan file
planned, waits on an open point
in the scope record only
part has no plan
no plan yet
In the MVP: 78 cards
the study stops without 46 of them
32 are optional
after the MVP: 64
needed cards with an open point: 16
Step 1 · Zadání
Brief
2 needed · 4 optional · 4 after
The study stops without it
2
The decision, its options and the client's goals and priorities, locked first
The researcher records, each with its source, what is being decided, who decides and by when, the options with the constraints each must meet, that the decision needs a calculation, and how the client will choose: a few goals, each with a scale, the few real limits, each with a reason, and priorities. The client sets the priorities by comparing the goals two at a time in real amounts, and AIA works out the weights. A named person at the client confirms the reading and the researcher locks it; AIA shows no model result before the lock, records what had already been seen, and accepts a later change only as a declared amendment with a reason, an approver and a rerun.
ChemVitro's eight options and the purchase baseline become the model's variants, and the recommendation comes from the client's goals and priorities, confirmed and locked before any result (Nigel, 28 Dec; it replaces the rule with fixed cut-offs).
Open point: The goals and pairwise priorities have a rough estimate (7 to 11 days, 30 Dec), but no plan file yet. Also open: how a tie is treated (Q-TIE) and how an option with a missing value is scored.
Plan: decision-brief DB0 DB3 DB3b† · research-findings-stage FND1 · cost-model-study CP3 CR7 · wave 1, 2, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Readiness checks, then the hand-off to later steps
The researcher sees five checks, run by code and not by AIVyzkumnik, and can press 'Předat do Dat' (hand over to Data) only when all pass; each later step then shows its part of the brief as a proposal, with the client files it should take. A later edit to the brief is offered to those steps the same way and never overwrites what they hold, and an automated browser test walks the whole step on a fictional brief.
The Model step takes ChemVitro's options and constraints from here, Výsledky and the report take the goals and priorities, and the report's appendix lists which client files each step took.
Open point: The scope document parks the automated browser test of this step, which the owner marked in.
Plan: decision-brief DB4 DB5 DB6 · wave 2
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
4
Describe the decision once and attach the client's files
The researcher writes in one box what the client is choosing between, or starts from a ready-made text, and adds the client's files right there, each showing what AIA could read from it. AIVyzkumnik then lists materials that would still help, and a 'Nemáme' (we don't have it) answer is kept as an open item that later becomes an input with a wide range.
The owner marked all four in, but ChemVitro's researcher can equally describe the decision to AIVyzkumnik in the study's conversation and add the client's files on the Data step, so the study does not stop without this screen.
Plan: decision-brief DB1 · wave 3
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik drafts the brief, asks and advises
The researcher asks AIVyzkumnik to break the description into the brief's eight parts, each citing where it came from, and ticks, edits or drops each one; nothing is applied until accepted. AIVyzkumnik also lists the open questions with the most decisive first, writes each answer into the field it belongs to, and flags wording too vague to measure or a scope that does not fit the budget and deadline.
Writing the brief with AIVyzkumnik is this step's main promise and the owner marked all five in, yet ChemVitro's eight options, four constraints and rule can be typed by hand, so the study would still get through.
Plan: decision-brief DB2 DB4 · wave 2
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Objectives, readers, certainty level and the model outline
The researcher lists the study's objectives and what each serves, records who will read the result, in what form and under what plan, budget and deadline, and picks how certain the answer must be. With a model on, AIVyzkumnik proposes the model's outline (what is computed and against what, the time horizon, what is inside and outside, which file supplies which number, the key assumptions and who stands behind each) and the study shows an 'Obchodní model' badge.
The owner marked all five in and the scope document keeps four, but its own list of what the ChemVitro brief needs names none of them: the model's quantity, horizon and assumptions can first be set on the Předpoklady and Model steps.
Plan: decision-brief DB3 DB4 DB0 DB5 · wave 2
Parts with no plan item: 1 (it has 5 parts).
your earlier choice
part has no plan
more
Keep
Change
Cut
Later
Discuss
+ Note
Analysis frameworks: catalogue, picker, research subjects and outline chapters
The researcher switches analysis frameworks on and off (for example a strengths-and-weaknesses table, Porter's five forces, governance or architecture reviews), starting from a set AIVyzkumnik proposes, and sees what the selection needs and could cost. AIA turns the selection into desk-research subjects, report-outline chapters with slots to fill and scoring forms for named experts, and accepts a point only if it links to a source or is labelled as a named person's judgement.
The owner marked all ten in, but the ChemVitro site decision names its own components (a cash-flow model judged by the client's goals) and no step of that study reads a framework.
Plan: analysis-frameworks AF0 AF1 AF2 AF3 AF6 AF5 AF8 AF9 · wave 4
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
4
Study types and a ranking rule for competitor comparisons
From the researcher's first sentence AIVyzkumnik proposes a study type, a cost decision or a competitor analysis, which the researcher confirms; AIA stores for each type its steps, default frameworks and settings. For a competitor comparison the researcher writes the rule as a ranking with stated criteria, which AIA freezes before any result is seen.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
your earlier choice
more
Keep
Change
Cut
Later
Discuss
+ Note
Each file's data class and where it may go
Beside each file, link or client source in the brief the researcher sees how restricted it is, with a sentence written by the server saying where it may be sent, for example only to a model in the European Union. Files attached to a brief count as raw client material unless a person marks them public, and an unknown class reads as unknown, never as the least restricted one.
more
Keep
Change
Cut
Later
Discuss
+ Note
Competitor study set-up: steps by type, level, perspective
The researcher sees only the steps the study type uses (a competitor analysis shows no Model step), chooses whether whole chains or single outlets are compared, and records whose point of view the comparison takes. AIA builds the step list from the study type and uses the level and the point of view to decide which factors to propose and which data to ask for.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
more
Keep
Change
Cut
Later
Discuss
+ Note
Portfolio frameworks switched on in the picker
The researcher could choose portfolio analyses such as the Ansoff growth matrix, the growth-share matrix, the nine-box grid and the value chain. Until then AIA shows them greyed out in the picker as coming after the first release.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 2 · Data
Client data
5 needed · 2 optional · 3 after
The study stops without it
5
Client files kept once, read and previewed
The researcher adds each client file once, sees what AIA read and where each piece sits (page, paragraph or table row), and previews every table column with likely personal columns masked. The brief can name a table, which stays unusable until its contract is accepted.
It is already built and everything else on this step stands on it: ChemVitro's purchase history, offers and cost estimates could not be cited by page or row without it.
Plan: client-knowledge-lifecycle K2a✓ K2c✓ · client-data-in-analysis 8a✓
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
A data contract per table, accepted on Data
For each client table the researcher confirms what one row is, the period, currency and units, what each used column means and who at the client allowed the use, reads a quality report counting blanks, duplicates and out-of-range values, and accepts the contract. AIA records the acceptance, reads the whole table again from the original, builds an analysis copy holding only the named, non-personal columns, and refuses any calculation on a table without an accepted contract.
Client data may be used only under an accepted contract, so without this no ChemVitro table could feed the model's inputs at all.
Plan: client-data-in-analysis 2 2a 3 3a 3b 10 · wave 1
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Every data problem decided; conversions and cost scope declared
The researcher sees every problem found in the client's files in one table (a duplicated plant, a one-off spot purchase, kilograms where tonnes were meant) and records for each whether it was used, corrected, left out or taken as an assumption. AIA applies only declared conversions of units, currencies and price years, each traced to its source cell, and lists what each cost estimate leaves out so that each missing item becomes an input with a range, added exactly once.
ChemVitro's files hold 42 such problems and the report must show which of them change the result; the investment limit has no defensible basis unless the cost estimates are compared on the same scope.
Open point: The cost-scope check is needed for the investment limit, yet the scope document gives it no build slot or estimate. (Q-COSTSCOPE)
Plan: client-data-in-analysis 13† · cost-model-study CR1b† · wave 2
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Numbers from client documents, checked on their page
AIVyzkumnik proposes a number from a client's document, such as an offer or a cost estimate, together with its page, and the researcher accepts or rejects each one. Code checks that the number appears word for word on that page and refuses it by name if it does not.
Several ChemVitro inputs come from offers and cost estimates rather than tables, and each must reach the report with its file and page, checked.
Plan: client-data-in-analysis 11 · wave 2
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Client numbers admitted and labelled 'z dat klienta'
The researcher sees each client number marked 'z dat klienta' (from the client's data), shown beside modelled results and never blended with them into one figure. AIA gives client data an origin of its own, admits each number through the same gate as every other number under a versioned rule the methodology owner keeps in Metodika, and lets AIVyzkumnik see only admitted numbers, never rows.
Every number in the ChemVitro report must carry a grade and a source, and only admitted numbers may appear in results or the report.
Open point: The study cannot do without this, yet the scope document's week-by-week plan gives the admission work, the new origin and the methodology owner's rule no build slot, and AIA refuses every client number until the methodology owner writes the rule's first version. (Q-CLIENTNUM)
Plan: client-data-in-analysis 0 1 5 7 · cost-model-study CP9 · wave 3, 5
Waits on the methodologist's rule that admits client numbers.
open point
planned, waits on an open point
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
2
Automatic checks across files, periods and outliers
AIA itself compares the figures two files give for the same quantity, checks that every period appears once and every amount is in the model's currency, flags values far from the rest for a recorded keep-or-exclude decision, and tests monthly figures for a yearly pattern.
The 9 November scope lists these checks for this study; the study still gets through when the researcher finds the problems from the quality report and records them by hand.
Plan: cost-model-study CR1 · wave 3
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
One stored, named table behind each map
For each map the researcher sees the exact table it was drawn from: every row with its unit, source, date, direction, weight and group, with a missing value left missing. AIA stores the table under a name with a fingerprint, so a map can always be traced to its data.
The owner marked it in; the ChemVitro maps can still be drawn without it, because the unit and source of each input and the direction of each variable are recorded by other features.
No plan item names it yet.
your earlier choice
no plan yet
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
3
Strict data-protection gates wherever real client data sits
Nothing for the researcher to do: every model request that carries client numbers gets a data class and a record of where the numbers came from, and any site holding a real client's data refuses a request over a route not approved for that class.
more
Keep
Change
Cut
Later
Discuss
+ Note
Source plan, tailored Data step and field collection
AIVyzkumnik proposes where each factor's data should come from and the researcher approves the plan and its cost limits; the Data step then asks only for the sources this study needs. For data no file holds, the researcher defines a collection protocol and a person enters each value against it, for example a price basket or a service checklist at named outlets. AIA can also mark which companies' accounts can be compared.
more
Keep
Change
Cut
Later
Discuss
+ Note
Client data in research runs, tables and estimates
The brief picks each client table together with its contract version and client data becomes a step of a survey research run. AIA computes summary tables of the client's figures, gaps between modelled and client-measured values and estimates from the client's rows, and the written analysis can cite admitted client numbers.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 3 · Rešerše
Desk research
5 needed · 6 optional · 4 after
The study stops without it
5
Approved settings and client rule before paid research
An administrator approves every research setting (prices, budgets, limits, lists of sites) and marks each client open or classified; Settings shows what research can reach and why. AIA refuses a paid run until every setting it needs is approved, and pins the approved values and the client's mark on each run.
ChemVitro's paid searches may not leave before approved settings and a budget hold exist; that is a non-negotiable, and it is already built.
Plan: deep-research-web-search 40✓ 41✓ 42✓ 44✓ 1✓ 53✓ 52✓
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
Run web research and read quoted findings
The researcher sees a run's cost ceiling, starts it and reads its findings: each a word-for-word quote with its source, beside the conflicts and gaps the run met. AIA searches the live web through a paid search service, saves every page it reads as a fixed copy, keeps only quotes found in those copies, holds each paid search against the study budget and seals the result.
Each of ChemVitro's sixteen public inputs needs a quote in a saved page; without this step no public number could link to its source, and it is already built.
Plan: deep-research-web-search 2✓ 7✓ 12✓ 13✓ 19✓ 21✓ 22✓ 28✓ 43a✓ 43c✓ 45✓ 47✓ 48✓ 55✓ 1✓ 3✓ 4✓ 5✓ 51✓
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
Deep Research on every study, started on the decision's own questions
On every study a person starts a research run from the Rešerše step, on the client's market, competitors, pain points and levers on profit, and checks what it finds. On a business study, every model input that is missing, provisional or too wide becomes an open question. The researcher starts a research run from the Rešerše step on the questions they pick, not on a survey design. A value typed from an accepted quote is refused unless its number is in the quote; it enters the inputs table as provisional, with its source, and closes the question.
Once the nine business steps replace the survey stages, today's start panel is out of reach, so without this the ChemVitro study has no way to start its research.
Open point: Plan input-questions-research builds this. It is a draft of 6 Dec, changed on 7 Dec so that research runs on every study.
Plan: input-questions-research IQR0‡ IQR1‡ IQR2‡ IQR3‡ IQR4‡ IQR5‡ IQR6‡ · wave 2, 3, 4
Its plan is in draft PR #1173, estimated on 7 Dec at 14 to 22 days; two items wait on the question layer coming into the repo.
open point
planned, waits on an open point
more
Keep
Change
Cut
Later
Discuss
+ Note
Type public and legal values with source and state
From an accepted quote the researcher records a public or legal value with its unit, period, place in the source and as-of date; it stays prozatímní until the researcher checks it at the original and records the date and their name. AIA ties each value to its quote and saved page, refuses one without unit, period or place, labels the source Úřední, Oborový or Ostatní, and shows the state wherever the value is used.
This is what Rešerše hands to Předpoklady: ChemVitro's sixteen public inputs, each with a source and a state the report names on its first page.
Open point: The owner marked only the typing itself; the provisional state and the credibility label are unmarked, but the scope document builds both and the report's first page needs the state.
Plan: deep-research-v2 DRV1 DRV3 DRV5 · wave 3
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Research that names the client's market, or explains a result
A run's searches could name the client's market and competitors, also for clients marked classified, and a run could explain a model result or a map with outside sources.
Needed since 7 Dec (Q-CLIENTNAME a): research on every study is not safe for a confidential client without the rule that keeps its name out of queries.
Open point: The research plan, a draft, pulls the rule on naming a confidential client into the MVP. Whether it moves is your call (Q-CLIENTNAME).
Plan: deep-research-web-search 57 57a · input-questions-research IQR0‡ · wave 2
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
6
Legal ground rules for automatic data routes
AIA keeps a register of each public source's licence, cost, request limit and retention term and enforces it before every call, including a website's opt-out from text and data mining. Register fields that name a person stay hidden until a processing record and a recorded balancing test release them, and are erased on time.
The owner marked these in, but they guard the automatic data routes and person-naming register fields, and the ChemVitro study uses neither; they belong wherever the automatic routes go.
Plan: public-data-routes PDR0 · deep-research-v2 DRV0 · register-personal-data RPD0 RPD1 RPD2 RPD4
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Already built: research agents, official lookups, survey research
Inside a run, research agents choose their own next searches and can reach the Czech Statistical Office, Eurostat, the company register, the open-data catalogue, scholarly papers with a retraction check, and archived copies of dead pages. Around it, a survey study gets design proposals and Interpretation Research, a checked source can be added to the client's knowledge, and the server can start a run from AIVyzkumnik's request.
All of it is built and the owner marked five of the eleven in, but ChemVitro gets its quotes from the planned searches and has no survey to propose changes to or to interpret.
Plan: deep-research-web-search 9✓ 10✓ 11✓ 49✓ 29✓ 30✓ 15✓ 46✓ 54✓ 16 14✓ · research-lead-workbench 7b✓ · lead-orchestration LO5a
Parts with no plan item: 1 (it has 11 parts).
your earlier choice
part has no plan
more
Keep
Change
Cut
Later
Discuss
+ Note
Reach and read more inside a run
Findings could quote PDF and spreadsheet tables at their page or cell, searches could be limited to one website or file type, and a run could use a web-archive index, ask what was published as of a past date, or look for earlier cases as candidates a person confirms. A smaller AI model would read pages first to lower the cost.
The owner marked these in; ChemVitro's public figures can be found and typed without them, although official figures often sit in PDF tables.
Plan: deep-research-web-search 18✓ 23✓ 58 6 20 · deep-research-v2 DRV7 DRV9
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Collect complete lists of records from websites
A run could crawl chosen websites and collect records such as products, prices or branches into a sealed dataset in which every cell points to its saved page; the researcher downloads it as a spreadsheet or proposes it to the client's knowledge. Code fills the cells first, an AI model only where the value stands word for word on the page, and an accuracy test on known catalogues comes before use.
The owner marked these in, but a site decision needs sixteen sourced values, not a list of records; this serves market and competitor studies.
Plan: deep-research-web-search 39 33 34 35 36 17✓ 37 38
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Rates, statistics and law fetched and extracted automatically
Instead of typing, the researcher would accept values that code extracts from accepted quotes and fetches from the Czech National Bank, Eurostat, the European Central Bank and the official Czech and European Union law collections, and would get an alert when a value changes at its source. Nothing reaches the model without that acceptance.
The owner marked these in and they would save typing ChemVitro's exchange rates and legal rates, but the study gets through on values typed by hand and marked provisional.
Plan: deep-research-v2 DRV1 DRV2 DRV3 DRV8 · public-data-routes PDR1 PDR2 · legal-context LGL1 · wave 3
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Measure accuracy and prove research live
Before clients rely on it, AIA runs research on fifty known Czech facts and twenty research questions, measures how often the right value and publisher are found and whether any wrong number is accepted, then makes one live run per depth setting within the owner's budget and records its real cost and the routes it used. The owner reads the results and sets the default depth.
The owner marked these in; the ChemVitro study runs without them, but then the first real study is the first live test and nobody has measured how often a wrong number gets through.
Plan: deep-research-web-search 25 26 50✓ 27 51a
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
4
Company, tender and land registers fetched automatically
The researcher would get firm counts by industry, commercial-register entries, companies' filed financial statements, pharmacy and population figures, ownership links, public tenders, a value-added tax number check and land parcels straight from the official registers, each value identical to the register's answer. The measured cost of reviewing filed statements would then inform the owner's decision on buying commercial company data.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
your earlier choice
more
Keep
Change
Cut
Later
Discuss
+ Note
Start and follow research from AIVyzkumnik's conversation
The researcher would ask AIVyzkumnik for a quick web lookup with citations, approve a priced research card, type start and stop commands, put research steps into AIVyzkumnik's plan, and follow a run on a full screen that names each website fetched and each refusal. Paid runs would then start only from AIVyzkumnik's priced card.
more
Keep
Change
Cut
Later
Discuss
+ Note
Check citations, contradictions and legal quotes
For each run the researcher would see how many citations truly support their statement and which cited links no longer open, and would settle contradictions between sources before an input is accepted. Legal points would be checked word for word against the provision in force and marked stale when the law changes, and the engine would prefer official publishers by rule.
more
Keep
Change
Cut
Later
Discuss
+ Note
Later reach rules, clean-up and source table
The researcher would see on the study what its research may do and a table of the study's public sources with their terms, with a spreadsheet export. Behind it, two settings the owner decided to remove are removed, notices owed to people named in registers are recorded, their names are kept from AI models, and free Wikipedia search stays an operator's fallback.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 4 · Předpoklady
Assumptions
4 needed · 4 optional · 2 after
The study stops without it
4
One inputs table with sources and guarantors
The researcher enters every number the model will use into one table, with its unit, where it came from and the person who stands behind it; values fixed by a contract, by tax law or by the client (such as the one discount rate) take no range and cite their document. AIA refuses an input with no source or a mismatched unit, and generates the report's input counts from this table.
Without this table the ChemVitro model has nothing to run on, and no result or report line could say where its inputs came from.
Open point: The plan lets a team member stand behind an input while the owner's walkthrough says a person at the client; which applies, and who stands behind an input computed from client data, is still undecided. (Q-GUAR)
Plan: cost-model-study CP1 CP1b† CR0† CR2 CM7 · decision-brief DB3b† · legal-context LGL3 · wave 1, 2, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Inputs computed from the client's files
The researcher binds an input to a column of a client file, or binds several inputs to one client table of past cases so that each simulated future takes one whole row. AIA computes the value from the contract's analysis copy, pins the contract version, and holds the model back when the contract changes until a person picks again.
ChemVitro's build-cost overrun and delay come from the client's table of 36 comparable plants, and client data may be used only under an accepted contract.
Plan: cost-model-study CP4 CR3b† · wave 2
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Ranges and spreads, with gaps never filled in
The researcher gives each uncertain input a low, a likely and a high value, and where evidence is missing keeps a wide range and says why it is that wide. AIA refuses values that are out of order, assigns each input the spread its random draws will follow, and never fills in a midpoint or a default.
ChemVitro's model runs over many possible futures, which needs a range and a spread on every uncertain input, and nothing unknown may be shown as a tidy number.
Plan: cost-model-study CR0† CR1 CR2 CR3 · decision-brief DB1 · wave 1, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Declared links between inputs, drawn together
The researcher declares each pair of inputs that move together, with a strength and a reason, including a shock shared by several sites, and confirms that all other pairs are independent. AIA checks that the table can exist, offers the nearest valid one if not, and keeps the declared pairs moving together in every simulated future.
Comparing eight sites fairly needs shared shocks to hit them together, the results step checks the verdict under other link settings, and the map's stability test is declared over three such settings.
Plan: cost-model-study CR3 · wave 3
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
4
Stricter range rules: ends, disagreement, justification
The researcher says whether each end of a range is a hard limit or a nine-in-ten estimate, and can record the ranges of people who disagree instead of averaging them. AIA fits each end as stated, draws from each person's range in turn, and blocks every result that rests on a range nobody has justified.
The owner's agreed defaults for the analysis ask for all three, and they keep ChemVitro's chance of a large loss from looking safer than the evidence, yet the study reaches its report without them.
Plan: cost-model-study CR0† CP1b† CR3 · wave 1, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik proposes links and better-grounded ranges
The researcher reviews AIVyzkumnik's suggestions one at a time: pairs of inputs that move together, and a range based on newly arrived client data in place of a person's guess, each with its source and reason. Nothing changes until the researcher accepts it.
The 9 November scope keeps both kinds of proposal; the study still gets through with the researcher declaring pairs and updating ranges by hand.
Plan: cost-model-study CR3 CP9 · wave 3, 5
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Known-answer tests for the sampling methods
Nothing for the researcher to do: automated tests check, against cases with known answers, that nine-in-ten estimates, rows drawn together from a client table, shared shocks and stress cases behave as declared.
The owner decided the methods are proven on cases with known answers before the ChemVitro files are run; the study would still run without these tests, but nobody could vouch for its numbers.
No plan item names it yet.
in the 9 Nov scope
no plan yet
more
Keep
Change
Cut
Later
Discuss
+ Note
Done-or-waiting sign and tracked open questions
Předpoklady shows itself done only when every input is accepted and names the input holding it back, and the researcher can record a missing fact that could change the decision as an open request to the client, which AIA tracks until it is answered.
The 9 November scope keeps a part of each: approval when the model is submitted, and one alternative case for ChemVitro's one open public fact.
Plan: cost-model-study CP4 CP6 CP9 · wave 2, 3, 5
Parts with no plan item: 1 (it has 2 parts).
in the 9 Nov scope
part has no plan
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
2
Forecasts, legal time limits, cause records, gap-filling rules
The researcher could take a volume input from a forecast tested on the client's past months, turn a legal notice period into a timing limit, record the assumed cause behind a benefit that depends on how people behave, and fill missing values through a rule the methodologist approved. An automated journey test on a fictional study would cover the legal steps. A proposed point that claims a cause is refused.
more
Keep
Change
Cut
Later
Discuss
+ Note
Version history, comparison, export and run settings preview
The researcher could browse earlier versions of the inputs table, compare the current inputs with those the last run used, download the table as a spreadsheet, and see the run's method settings before it starts.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 5 · Model
Model
5 needed · 2 optional · 4 after
The study stops without it
5
The site model, kept in the study and frozen
The researcher builds one model of building a plant at each of several sites against carrying on buying, all on a shared timeline, and submits it to freeze a version that never changes. AIA accepts only inputs with a unit, a currency and a source and lines of approved kinds, and works out itemised cash flows, net present value and discounted payback before and after tax.
ChemVitro's eight sites cannot be compared with buying without a place to keep the model, a frozen version every result points to, and the site calculation itself.
Plan: cost-model-study CP1 CP2 CP3 CP7 CM7 CM8† · wave 1, 2, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
See the model and its inputs on screen
On the Model step the researcher sees the sites' shared timeline and the cost items with their formulas, and on Data and Předpoklady sees the client files with their contract state and every input in one editable table. AIA draws these screens from the model type's own description and shows a missing value as 'neznámé', never as zero.
Submitting the model is the researcher's approval, so they must be able to see the inputs and the model first, and the scope's browser check walks through this step.
Open point: The scope document marks both screens as partial: it needs the inputs table and the Model step in its browser check, but names no work that builds the table, the timeline drawing or the items list, so today nobody is set to build them. (Q-MODELSCREEN)
Plan: cost-model-study CP7 CP7b† CM8† · wave 2
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Run thousands of futures, the same every time
The researcher starts a run on the frozen version, at no cost, and gets each site's chance of beating buying, the range of the difference and, for every goal and limit, whether enough futures were drawn to settle the order of the sites. AIA freezes the client files the run reads, starts from one recorded random number, stores the results and proves by test that a rerun gives exactly the same numbers.
The client's goals are measured in chances and medians, so without the simulated futures and their settled-or-open state ChemVitro has no verdict to read, and identical reruns are a non-negotiable.
Plan: cost-model-study CP2 CP5 CP6 CP10 CR3 CM8† · wave 2, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Estimates stay internal until their method is approved
Every estimate reads as an internal estimate until the methodologist signs its method into a register, and the methods' settings sit in one versioned Metodika module recorded on each run. AIA runs checks with known answers on the input distributions, the linked inputs, the simulated chances and the value of information, and lets a labelled estimate from an unapproved method into a preliminary client draft only, with the warning recorded.
An approved ChemVitro recommendation needs every method registered, the methodologist can sign only from checks with known answers, and an unreviewed estimate must never reach the client unmarked.
Plan: cost-model-study CP10 CM6 CR9 CR10 CR10b† · report-delivery RD0✓ RD13 · wave 1, 3, 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Aram's models answer the questions they were tested for
On the Model step the researcher sees, for each question of the study, whether a registered model exists, whether it passed its test and what it may say: a full answer, only a ranking, or nothing. A question with no tested model goes to the study's own model or to research, and a new model can be requested; it is built only on Nigel's click.
Nigel placed the models in the Model step on 28 Dec. Their core was already in the MVP (9 Dec) but had no card here. The work and its days are on the page Into AIA: AS5, AS7, AS8 and AS9.
No plan item names it yet.
no plan yet
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
2
Break-even, tornado sensitivity, return rate and incentives
The researcher sees the price or volume at which two options cost the same, which single input moves the result most, the internal rate of return (or a plain statement that there are several or none), and each investment incentive treated as a tax relief or as a grant. AIA calculates all of these exactly from the same frozen model, on a cash-flow schedule that works for any investment.
The scope keeps them so the ChemVitro report matches the exemplar's finance page and its 'what would change the conclusion' page, and the tornado and break-even views on Výsledky draw on them, but the client's goals use none of them.
Plan: cost-model-study CM2 · quantitative-families FIN1 FIN2 FIN3 · legal-context LGL3 · wave 3
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
A second model type: top-down market size
In Zadání the researcher picks the kind of model from a list of more than one, and can build a chain from a population through shares to the total, reachable and winnable market. AIA keeps the list of model types as data and multiplies the chain step by step, printing the weakest source label beside the result.
It sits above the line only because the owner marked both features in; ChemVitro is a site decision that uses one model type and no market size.
Plan: cost-model-study CP2 · quantitative-families MKT2 MKT4 MKT5 · wave 2
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
4
One signed validation report and further reference checks
The methodologist reads one generated report of every method's checks, settings and known limits, and signs each method from it, item by item. AIA also adds checks with known answers for global sensitivity and for forecast error, which matter once those two methods are switched on.
more
Keep
Change
Cut
Later
Discuss
+ Note
Cost scenarios, pricing, accounting and operations models
The researcher could start from other model types: cost scenarios with up to twelve scenarios (the warehouse comparison), pricing break-even and price elasticity, financial statements, ratios and budget against actual, and order sizes, optimisation and demand forecasting, each with its own screens and report sections. AIA would also offer ready-made templates for other decisions and uncertainty analysis on any model type.
more
Keep
Change
Cut
Later
Discuss
+ Note
Rest of market size and the survey link
The researcher could size a market from the bottom up from a survey share, send a Deep Research run to find public market figures, see the market funnel on screen and in the report, and show an approved survey's map and key numbers beside a model. AIA would take a model input from an approved survey result with its grade kept, and never mix survey numbers into model results.
more
Keep
Change
Cut
Later
Discuss
+ Note
Preview, run history, export and the replaced stopping rule
While building, the researcher would see a base-case bar per option before any full run, and from the Model step could open earlier runs, compare two and export the model as a file. The simple stopping rule, five streams of draws agreeing within one percentage point, also sits here.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 6 · Výsledky
Results
3 needed · 4 optional · 3 after
The study stops without it
3
Headline results as a middle value with its range
The researcher reads each option's result as the middle of the simulated futures with the range that holds 90 % of them, and the chance that one option beats another. AIA takes these from the stored model run and shows the single base-case figure only under the label 'v základu'.
Without it the ChemVitro researcher cannot read what the model run says about the eight sites, and a single base-case number would hide how uncertain each result is.
Plan: cost-model-study CP8 CR3 CR8 · wave 3, 5
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
The client's goals and priorities give the verdict, at three rates
The researcher sees which option best meets the goals locked in Zadání, or that the result is undecided. Every option shows its result on each goal, a score from 0 to 100 (the average of its results weighted by the client's priorities) and whether it crosses a real limit, at the study's discount rate and at two others. An option over a limit is marked and cannot be recommended, whatever its score. AIA shows whether the simulation settles the order; where it does not, it says so instead of naming a winner.
This is what the step exists for in the ChemVitro study: the recommendation must come from the client's own goals and priorities, tested at 8, 6 and 10 %. Changed by Nigel on 28 Dec from a rule with fixed cut-offs, by which no site passed because the best three missed one cut-off by 4 to 5 points.
Plan: cost-model-study CR2 CR3 CR7 CR7b† CM8† · decision-brief DB3b† · wave 1, 2, 3
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
What further information is worth, by the client's goals
The researcher sees each possible enquiry (for example a letter to an authority) with its cost, its duration and its effect on the decision deadline, and what learning the answer would be worth: first judged by whether it would change the option the goals and priorities pick, then per single input in money. AIA re-applies the goals and priorities on each possible answer using fresh simulated futures and never presents either figure as a budget.
Nigel put the research loop in the MVP on 6 Dec: after each model run the open questions are re-ranked by what the answer would be worth, so this is needed. Until its method is signed, the tornado chart does the ranking.
Plan: cost-model-study CR6 CR6b† · wave 4
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
4
Cost breakdown, payback, operating cost and timetable views
The researcher opens the detail behind the totals: yearly cost split by cost line, cumulative cost with the payback year, operating cost per tonne by category with the logistics cost lines (Provoz), and start dates against the client's deadline (Harmonogram). AIA only displays what the model run already stored and leaves an unknown value as a gap, never as zero.
These views explain the ChemVitro totals and the timing risk, but the verdict table already shows each condition's pass or fail, so the study does not wait for them.
Open point: The finance table the scope record lists (net present value before and after tax at three rates, the internal rate of return and the payback) is not planned anywhere (Q-FINTAB).
Plan: cost-model-study CM2 CM4 CP8 CM9† CM8† CM10† · wave 2, 3, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
The points at which the verdict would flip
The researcher sees the value of a declared judgement at which the verdict changes (for ChemVitro the chance that a site must pay compensation, stated as 20 %), and an exact table of each option's lowest and highest possible total that shows whether one option wins in every combination. AIA recomputes the verdict around the flip point and checks every corner of the inputs' low and high values, refusing the exact check by name where the model does not allow it.
The owner's scope names the decision boundary as part of the finished ChemVitro report and the owner marked the exact range check in (the one result here that does not wait for the simulation method's approval), yet the study reaches its verdict and report without either.
Plan: cost-model-study CR7b† CR2 CR8 CR7 · wave 3, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Stress tests, sensitivity chart and break-even points
The researcher sees the verdict recomputed with one declared change at a time (delays, hiring, contract terms, other settings for inputs that move together) and with several related inputs pushed the bad way together, a tornado chart ordering the inputs by how much each swings the result, and the points where two options cost the same. AIA reruns the model for each row, names the change it made and never shows an unknown input as zero.
They make the ChemVitro verdict safer to trust and let the researcher check the decisive prices, but the rule's verdict and the report can be produced without them.
Plan: cost-model-study CR7b† CM2 CM4 CP8 · wave 3, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Logistics analyses computed from the client's data
The researcher opens a Logistika view with cost to serve, make-or-buy for an outside logistics provider, network and warehouse location, service level, transport cost by zone and warehouse size. AIA computes each one by code from the client's data under its accepted contract and from public inputs.
It is above the line only because the owner marked it in; the ChemVitro site decision reads logistics as cost lines inside its one model and uses none of these analyses.
Plan: analysis-frameworks AF7
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
3
Competitor study: ranking, profiles, price gaps and ratios
In a competitor study the researcher sees the pharmacy chains ranked against the criteria fixed in Zadání, a profile and position for each chain, price and service gaps read from a price basket, and financial ratios from filed statements. AIVyzkumnik proposes each written point and the researcher accepts or rejects it; code would compute the ratios.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
more
Keep
Change
Cut
Later
Discuss
+ Note
Each input's share of the spread, and winning conditions
The researcher would see how much of the spread in the result each input causes when all inputs move at once, and two or three plain conditions under which an option wins. AIA would work both out from the simulated futures and label them as estimates that hold inside this model only.
more
Keep
Change
Cut
Later
Discuss
+ Note
Views and follow-up studies for other kinds of work
The researcher would get views switched on by the analysis frameworks chosen in Zadání, projected financial health ratios for each option, and an offer to check a valuable input with a new survey study. AIA only proposes the survey study; nothing starts or is charged until a person starts it.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 7 · Sociomap
Sociomap of systems
5 needed · 2 optional · 8 after
The study stops without it
5
Maps declared first, approved, never the recommendation
Before any result the analyst declares where a map's rows come from, which fixes its preparation and its test, and AIA marks every map internal until the methodologist approves its method and checks its name and licence. Beside each map AIA shows every option's score on the client's goals and any limit it crosses and a fixed list of what a map never claims, and the report takes its recommendation from the goals and priorities alone. Until approved, a map reads “metoda čeká na schválení metodikem” (SM18).
These are non-negotiable for ChemVitro: the client's goals and priorities recommend and the maps only support it, nothing unapproved is shown as sound, and no test is chosen after the results are seen.
Open point: The scope requires the declaration of where the rows come from, but no planned piece of work carries it yet.
Plan: sociomapa-systemu SYS0 SYS12 SYS26† · wave 1
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Planted-answer tests each map must pass
AIA generates made-up test tables whose true structure is known, including cases built to mislead a map, and runs today's map statistics on them as the yardstick; the methodologist reads whether each kind of map finds what was planted and nothing else. The methodologist's answers to ten statistical questions are recorded first, so the tests and the statistics are built to them.
By the owner's decision a map is released only once it passes its planted-answer test, so without this the ChemVitro futures map could not be shown to the client.
Open point: The owner marked the methodologist's ten answers as coming first, but the scope gives them no date and schedules the statistics without waiting, so a late answer could force rework of unknown size. Aram's first five were answered on 24 Nov (SM12), and each map's minimum rows come from this test (SM13).
Plan: sociomapa-systemu SYS0 SYS1 SYS1b · wave 1, 2
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Futures map, its stability test and shared-failure table
The researcher sees the eight sites placed so that sites doing well in the same simulated futures sit together, with height the mean saving, a relative and an absolute reading side by side, and a figure for how well the flat map fits. AIA recomputes the map under three correlation settings declared in advance, prints whether the picture held even when it did not, and adds a table of how often two sites fail in the same future. The futures are checked against the real past of the same figure, with a warning when much narrower or wider (SM11).
No recommendation depends on a map, but this is the one map the ChemVitro example report prints, with its failed stability result said openly, so it is the thinnest form of this step.
Plan: sociomapa-systemu SYS7 SYS8 SYS9 SYS9b† · wave 1, 3, 4
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Maps on the Sociomap step and in the report
The researcher opens the Sociomap step between Výsledky and the report outline and reads the study's two maps there: the futures map, and a map by the client's goals, where height is the score and close together means similar results on every goal. The report prints the same stored maps as figures. AIA draws every view from the stored map without recomputing it and labels it an internal estimate until its method is approved; no respondent map stands beside them.
The map by goals was added on 28 Dec with Nigel's choice of goals and priorities; no plan builds it yet and it has no estimate. Without this card the ChemVitro maps would be computed and stored but never read by the researcher or printed in the report.
Plan: cost-model-study CS5 · research-findings-stage FND1 FND10 · wave 1, 4
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Every map tested with one weight doubled or halved
The researcher could set a weight for every row of any map, see what moves when one weight doubles or halves, and cross futures with weight settings on one map for a named scenario. Weights could also be set by the client comparing criteria two at a time.
Moved in on 7 Dec (Q-WMAP b): only the doubling and halving test. Crossing futures with weights stays after the MVP. Pairwise weights moved into Zadání on 28 Dec, for the client's goals.
Plan: sociomapa-systemu SYS25† · wave 4
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
2
Expert map with a scoring form for named experts
Named experts score the options on each criterion on a form that shows each scale's ends and better direction, and AIA maps how the experts see the options, with one uncertainty radius from redrawing whole experts. The card also carries the groundwork every observed-data map shares: each variable's preparation and the relation measure declared before any result, and credibility checked by redrawing rows. At least 12 experts (SM13).
Above the line by the owner's decision and the owner's mark on the scoring form; the ChemVitro site decision reaches its report without an expert map.
Open point: Vlivy accepts 5 raters (SM17), this map needs 12 experts (SM13); whether the difference is intended is open (Q-RATERS).
Plan: sociomapa-systemu SYS10 SYS2 SYS3 SYS7 · situation-reports EX1 · wave 2, 3, 4
Waits on Q-RATERS: 5 raters for Vlivy, 12 experts for the expert map.
your earlier choice
open point
planned, waits on an open point
more
Keep
Change
Cut
Later
Discuss
+ Note
Unit map and month map with their tests
The researcher sees a firm's branches, products or customers mapped by their indicators, and its monthly figures mapped by how they move together. AIA draws a relation only where it survives redrawing the units or beats unrelated series with the same rhythm, with a minimum effective sample and a correction for testing many pairs at once; height is how much a tested model's forecast gets worse without the indicator (SM10), and months need at least 36 (SM12).
Above the line only by the owner's decision to release them with the rest; ChemVitro has no branch or monthly data to map, so they would be proved on made-up test data alone.
Plan: sociomapa-systemu SYS11 SYS4 SYS5 SYS6 · wave 3, 4
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
8
Costs sorted into perspectives; weights approved before scores
Every cost line sits under exactly one of seven business perspectives, each scale has declared ends and a declared better direction, and the researcher composes named weight sets from what the client's people approved. AIA records who approved each and when before any score is shown, refuses a cost counted twice, and keeps a perspective with no cost line visible at weight zero.
After the MVP since 16 Dec: its plan builds it in wave 7, and the MVP is waves 1 to 5. Earlier: Above the line by the owner's decision that every map except the respondent maps is in; the ChemVitro study weighs only the client's three goals, in Zadání (28 Dec), so it reaches its report without the seven perspectives.
your earlier choice
more
Keep
Change
Cut
Later
Discuss
+ Note
Weight-settings map with shares and score bounds
Around each approved weight set AIA tries hundreds of nearby weight settings, maps how the sites' scores respond, and reports the share of settings in which each site ranks first alone, ties or cannot be told apart. An unknown cost stays a range that gives a lowest and a highest score, never a zero or a midpoint, and a leader is named only when it wins even in the worst case.
Left the MVP on 7 Dec (Q-WMAP b): a weight test on every map replaces it.
in the 9 Nov scope
more
Keep
Change
Cut
Later
Discuss
+ Note
Indicator profile map
The researcher maps the options by their scored indicators from one weighted table, each indicator also scaled against the real world where a comparison exists. Its engine is already built.
After the MVP since 16 Dec: its plan builds it in wave 7, and the MVP is waves 1 to 5. Earlier: Most tables in AIA's past client work were indicator profiles, but the ChemVitro site decision is carried by the futures map, so the study does not stop without it.
Open point: Whether it enters the MVP is your call (Q-PROFILE); your Keep of 11 Nov was on the earlier wording of that question.
open point
more
Keep
Change
Cut
Later
Discuss
+ Note
Financial-profile map; AIVyzkumnik proposes each map's set-up
For the competitor analysis the researcher would see companies placed by the shape of their financial ratios, each indicator also scaled against the real world, and a second scorer's agreement checked for each criterion. AIVyzkumnik would propose the map's type and set-up from the prepared table for a person to accept, each map would start from a written question, and a new kind of map would be added as a stored configuration instead of new code.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
more
Keep
Change
Cut
Later
Discuss
+ Note
Map groups checked, then offered to the report outline
AIA would name groups of options on a map only when they are clearly apart and hold when the data are redrawn, test a map's structure against shuffled tables, and offer the groups and hedging pairs to the report outline as points linked to the map's method. The report would also print a fingerprint of the exact table each map was drawn from.
more
Keep
Change
Cut
Later
Discuss
+ Note
The original published method's own route and views
The methodologist could choose the published method's own similarity rule, its layout with a significance figure, a smooth height surface from one chosen result, its two views and its table of nine statistics per object, and run the expert map as a model of its own. AIA would check each against the published method's worked examples.
more
Keep
Change
Cut
Later
Discuss
+ Note
Competitor and influence maps, arrows and map comparisons
The researcher could map competitors by how far one covers another and factors by how strongly they affect each other, with one-sided relations drawn as arrows and an uncertainty circle around each point. Maps from different tables, from different years or under a changed scenario could be lined up and compared. Their method was decided on 24 Nov (SM14–SM17).
more
Keep
Change
Cut
Later
Discuss
+ Note
Appendix maps, zoomed maps and outside research beside maps
The report could carry an appendix with one map for each height variable and zoomed cut-outs of dense regions. Beside a map the researcher could see findings from outside research as notes, start such research from a point on the map, and see each claim's support across five kinds of evidence; the card also holds a tidy-up of the design canvas that changes nothing in the product.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 8 · Osnova reportu
Report outline
5 needed · 1 optional · 4 after
The study stops without it
5
The outline as chapters and short points
The researcher sees the report laid out as chapters and sections taken from a ready-made outline for this kind of study, each holding short points (one claim or one number, marked as a finding, a data point, a method point, a conclusion or a recommendation), and adds points to it. AIA keeps the outline in the study's saved draft, refuses a save made from an out-of-date version, and holds the library of chapter types the ready-made outlines are built from.
Without it the ChemVitro study has nowhere to assemble and check its argument before the report is written, and every other card in this step has nothing to attach to; the owner marked the outline in.
Open point: The scope document names the library of chapter types behind the ready-made outline but gives it no build slot or estimate, and the recorded decision it waits on is not named. (Q-CHAPLIB)
Plan: research-findings-stage FND0 FND15† · situation-reports RC1 · wave 1, 4
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Every point shows what stands behind it
The researcher clicks any number or claim and sees what stands behind it: the quote in the saved web page, the client's file and column, the model run and its method, or the points a conclusion was reasoned from; their own judgement is a separate kind of point, printed as 'úsudek' with their name. AIA builds every link by code from stored records, never from text a model wrote, keeps the chain behind each conclusion and calculation, and marks a point whose link does not resolve as unverified.
This is the rule that every number links to its source: the ChemVitro report must show a grade and a source beside each number, and a saving calculated from someone's judgement must not look as solid as one calculated from data.
Plan: research-findings-stage FND0 FND2 · cost-model-study CP8 CP8b† · analysis-frameworks AF0 · wave 1, 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Research findings and model results become candidate points
The researcher sees every accepted desk-research finding and every typed public value offered as a candidate point and keeps it, sets it aside or marks it for a check; they also add a chosen model result, such as a site's score on the client's goals, as a point. AIA creates each point already linked to its stored record, logs every choice in the approval ledger without touching the sealed research record, and names any point whose source was later set aside.
ChemVitro's argument is made of desk-research figures and, above all, the model's results, so both must reach the outline as linked points rather than be typed in again; the owner marked the research half in.
Open point: The scope document says the outline must hold the model's results, yet no planned work brings them in, and what is handed over and what happens when a result goes out of date are still undecided. (Q-RESOUT)
Plan: research-findings-stage FND3 FND16† · wave 4
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Linked tables and the model's three chart types
The researcher builds a table by choosing accepted points for its cells, for example each site's cost and saving, and a model study gets three chart types: stacked cost bars in money terms, a chart ranking which inputs move the result most, and lines with their key points marked. AIA carries the unit, the period and the source link with every cell, refuses a number written by a model or typed without a source, and draws the charts in the Word report.
The ChemVitro report is carried by its nine tables, including the client's goals tested at three discount rates, and the Výsledky step's sensitivity ranking, break-even and cost comparison views are drawn with these same chart types.
Plan: research-findings-stage FND4 · cost-model-study CP8 · wave 4, 5
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Close stops; an unsourced point holds the hand-off
The researcher groups points into named stops, such as 'Decision and numbers', and closes each one when it is ready; only a person can close a stop, and it shows who closed it and when. AIA passes only closed stops to Zpráva, holds the hand-off while any point is unverified and names each one, and marks the report draft out of date when a stop is reopened.
This is the hand-off to the Report step and the person's approval of the argument: without it the ChemVitro report would take whatever the outline held at that moment, unsourced points included.
Plan: research-findings-stage FND8 · wave 5
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
1
Graphs built from outline tables, every mark linked
The researcher turns any table in the outline into a bar, line, stacked or scatter graph and clicks a bar or dot to reach the point behind it. AIA draws the graph in the house chart colours, identically on screen and in the Word report.
The scope document plans it, but the charts the ChemVitro report must show already come from the model's chart types and the same numbers sit in the tables, so the study reaches an approved report without it.
Plan: research-findings-stage FND5 · wave 4
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
4
AIVyzkumnik proposes points, moves and visuals
AIVyzkumnik suggests a new point, a change to the outline's structure, a move, or a table or chart, one card at a time, and AIA drafts interpretation points from the results and the maps, each showing the numbers it rests on; the researcher accepts or dismisses each. Nothing changes until a person accepts, a drafted visual may only refer to stored numbers, and a draft that claims what a map can never show, such as a cause, is refused.
more
Keep
Change
Cut
Later
Discuss
+ Note
More chart kinds, richer tables and process diagrams
The researcher can choose further charts (waterfall, forecast bands, timeline, heat map, maps of Czech regions), lay out financial statements and matrices as tables, and add a process diagram whose steps link to their sources, each placed in the report with a caption, its sources and a written description. Behind this AIA stores every visual as a checked description, draws it on the server the same way every time, and checks its colours for contrast and for colour-blind readers.
more
Keep
Change
Cut
Later
Discuss
+ Note
Client review of a stop; missing-source filter
The researcher shares a closed stop with the client's decision-makers as a read-only page where they comment and record their agreement, and can switch the outline to show only the points still missing a source, with a count. AIA records the client's comments and agreement in the approval ledger.
more
Keep
Change
Cut
Later
Discuss
+ Note
Chapters, diagrams and framework pictures for other studies
For other kinds of study the researcher could let AIVyzkumnik draft the chapter plan, reuse a chapter from the same client's earlier studies, add ready-made chapters (customer segments, competitor profiles, a phased strategy, risks, performance indicators, the contract parties and approved terms), and draw formal process diagrams, flowcharts, decision trees and framework pictures such as the strengths-and-weaknesses grid or Porter's five forces, with on-screen editors. AIA would fill each chapter only from stored numbers and check each diagram against its drawing tool's rules before showing it.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

Step 9 · Report
The written report
4 needed · 3 optional · 4 after
The study stops without it
4
Czech draft written from the closed outline
The researcher opens Report and reads a Czech draft built around the points they closed in Osnova: the recommendation, the reason, how certain it is and the table of options against the client's goals come first, then the model's result blocks and a table of every input. AIVyzkumnik proposes the wording and AIA prints it through the report engine that already exists, with desk-research findings labelled as external context.
Without it the ChemVitro study has a closed outline and no report: the verdict at three discount rates, the value of information and the model's results would be pasted into a document by hand and lose their source links.
Plan: research-findings-stage FND9 FND13† · report-delivery RD5a✓ RD11 · cost-model-study CP8 CR9 · wave 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
A grade and a source beside every number
The reader sees beside each number how it was produced (calculated, estimated, from the client's data, a named person's judgement, public source or legal provision), a numbered source at the end of the chapter, a sources block at the end of the report and, on the first page, which public and legal values are still provisional. AIA works the grade out from four recorded facts about the number and keeps each number in a locked field tagged with its source, so a change made by hand is always shown.
Every number linking to its source is a rule the ChemVitro report cannot break, and the study's public figures are typed in as provisional, so the report must say which ones nobody has yet checked at the source.
Plan: cost-model-study CP8 CP8b† CP10 CR8 · research-findings-stage FND13† · artifact-report RPT8a · wave 3, 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Check, approve and download one exact version
Before approving, the researcher sees any statement the closed outline does not hold and any comparison made in words without a number, and the tables come from the same computation as the text. A person then approves the exact version on screen, AIA records who approved it and when, and the same version downloads as a Word file and a PDF, marked KONCEPT (draft) until it is approved.
This is where the ChemVitro study ends: a named person approves one exact Czech report and it leaves AIA, with nothing in it that was never checked in the outline.
Open point: The plans do not say whether a statement the outline does not hold blocks approval or only warns, and no planned work builds the automatic check of what the wording means, although the scope document tests for it. (Q-BLOCK)
Plan: research-findings-stage FND9 · report-delivery RD1✓ RD3 RD7✓ RD15† · wave 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Edit the report inside AIA
The researcher opens the draft in a word processor inside AIA, changes the wording directly and sees which numbers were changed by hand ('Upraveno ručně'); every save becomes the next version. The editor is built but switched off, so most of this card is the work of switching it on safely.
Needed since 28 Dec (Nigel): the writing happens inside the study. Without it the wording AIVyzkumnik proposed can only be taken as it is, and any correction happens in a downloaded file outside AIA, where the approved version and the edited one drift apart.
Plan: artifact-report RPT8 RPT8b RPT8c✓ RPT8d RPT8f✓ RPT8e · report-editor-hosting 1✓ 2✓ 3✓ 3b✓ 4 · wave 5
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
3
Method appendix, signed method texts, literature, quality annex
The reader finds an appendix listing each method with its version, fixed settings and approval state, method descriptions in wording the methodologist signed, a literature review chapter with the list of cited works, and an annex documenting the quality checks. AIA builds them from the method register, the accepted desk-research findings and the run's stored results.
The scope document's final check asks for all eighteen parts of the exemplar report and for the quality annex, but the ChemVitro recommendation, its numbers and their sources are complete without these chapters.
Open point: The final check asks for the quality annex, yet this card is optional and no plan describes the annex's contents (Q-QAANNEX).
Plan: cost-model-study CR9 · situation-reports RC4 · research-findings-stage FND13† FND18† · wave 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Independent review, client version and release state
A named reviewer who did not build the study challenges it against five questions, and the researcher fixes what the review finds, once. AIA keeps a client version beside the internal one, each approved separately with its warnings recorded, and shows whether the report is internal, preliminary ('předběžné') or an approved recommendation.
The ChemVitro study can end with a signed internal document without this card, but then 'approved' says only that the document was signed, and estimates from methods the methodologist has not yet approved have no labelled way to reach the client.
Open point: The scope record ends its last wave with an independent review that decides release, yet this card is optional. It goes with Q-END.
Plan: report-delivery RD3 RD0✓ RD14† · cost-model-study CR9 · research-findings-stage FND14† · wave 4, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in the 9 Nov scope
open point
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Agreed legal scope and the 'not legal advice' text
The owner and a lawyer agree what AIA may flag as a legal point, and the wording of the 'not legal advice' text that goes with it.
ChemVitro's model uses tax rates and depreciation as cited legal values, and the plan says the agreed legal scope and its text come first; the fictional study would still run without them.
Plan: legal-context LGL0
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
4
Competitor analysis report and the 'measured' grade
For a study comparing companies, the reader sees a ranked table, the map, a profile of each company and a table of strengths, weaknesses, opportunities and threats. Numbers from a sample the researcher collected or from a public register print as measured, with their date and sample size.
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik's tracked suggestions and fuller editing screens
AIVyzkumnik's edits appear in the document as tracked changes the researcher accepts or rejects one by one. The editor fills the whole step with a parts-and-sources panel, one bar holds the version, approval and downloads, an approval dialog lists what is still open, numbers changed by hand are marked in the text, drafts are numbered, and the client version can be edited with its checks run again on every save.
more
Keep
Change
Cut
Later
Discuss
+ Note
Legal points marked in the report; internal-document warning
The report marks each legal point and prints the 'not legal advice' text wherever one is used. When approving the client version, the researcher is warned if it cites a client file marked 'Interní dokument'.
more
Keep
Change
Cut
Later
Discuss
+ Note
Other languages, layouts, model types and client files
An English report, an academic layout, a 'what to watch after deciding' section, report blocks for the cost-scenarios model type, a state-of-the-world reading beside the map, an appendix listing each source file with its pages and versions, map pictures approved on their own, map coordinates and a processed data file for the client, AIA's own look inside the editor, and the rule that a modelled survey number never prints as measured.
more
Keep
Change
Cut
Later
Discuss
+ Note

Open this step ›

AIVyzkumnik, the AI lead
Across all steps
2 needed · 0 optional · 12 after
The study stops without it
2
The workbench, AIVyzkumnik and the saved draft
The researcher works in the workbench with AIVyzkumnik beside it: every item keeps its identity when it is reworded or moved, a save made from an out-of-date copy is refused, AIVyzkumnik's changes go through the same edit actions as a person's, and after an edit each step is marked current, changed or needing a recheck. AIA keeps all of this as it is built today, and the nine business steps reuse it.
Every ChemVitro step is written, proposed and accepted in this workbench, and when the finance director's rule or an input changes the researcher must see which steps to redo.
Plan: working-copy-edit-ops WCE1✓ WCE7c✓ WCE7d1✓
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
Paid work quoted, held and confirmed first
Before any paid step the researcher sees its ceiling, and a start that reaches the study's confirmation threshold needs their recorded yes; four named amounts (the client's budget, the study's budget, the study's wallet and the confirmation threshold) read the same everywhere. AIA holds the ceiling before the call leaves, settles the real cost once, and refuses on the server any start that skips the confirmation.
It is the rule that paid work is held against a budget before it starts, ChemVitro's desk research and AIVyzkumnik's replies are paid work, and it is already built.
Open point: The scope document keeps the wallet and it is built, but ChemVitro needs only the hold against the study's budget; the wallet's separate cap matters once approved plans exist.
Plan: lead-orchestration LO15✓ LO1✓
your earlier choice
open point
built
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
0

None.

After the MVP
12
Undo, change-by-change accept and edit previews
The researcher undoes their own edit or an accepted AI proposal, brings back an edit by AIVyzkumnik that they dismissed, accepts a proposal change by change, sees before saving which steps an edit reopens and what re-running them costs, compares two design revisions and freezes a revision on request. AIA saves each edit as a single named change, records every undo as a new revision and erases nothing.
more
Keep
Change
Cut
Later
Discuss
+ Note
One priced, honest way to start AI work
The researcher starts AI work only through AIVyzkumnik's cards or a typed command, and every paid card shows its maximum price first; AIVyzkumnik offers only work that is switched on, says once and honestly whether it is available, and a job that reuses an earlier run says so and costs nothing new. AIA retires the older study layout and the steps' own AI buttons, and removes the paid test run of a draft prompt from Settings.
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik looks things up while it replies
Within one reply AIVyzkumnik may ask AIA to read something and then continue, in at most eight rounds and 0.50 dollars a reply. AIA prices every round, holds it against the budget, checks the data rules first and logs it, so a retried reply replays its logged reads instead of paying twice.
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik reads results, status and client knowledge
The researcher asks 'Kde jsme?', 'Summarise what the run found' or about a client document, and AIVyzkumnik reads the run's admitted results, the study's readiness or the client's knowledge and answers with citations; each reply shows what it read, and the researcher chooses per message what is sent. AIA returns only admitted numbers, gives a dataset only as its preview and never its rows, records every read, and lets AIVyzkumnik offer a card that proposes knowledge items from a client document.
more
Keep
Change
Cut
Later
Discuss
+ Note
One approved plan and workers that build on it
AIVyzkumnik proposes a plan as one card (its steps, each with a spending ceiling); the researcher approves it once, can withdraw it while it runs, and AIVyzkumnik reports back and proposes the next step when each step finishes. AIA also lets one reply carry several action cards, hands each AI worker what the earlier steps accepted, and adds workers that interpret the map and draft report wording.
more
Keep
Change
Cut
Later
Discuss
+ Note
Cards that show state, cost and a stop button
On each card the researcher sees how long the work has run and exactly what it will change, can stop a running job or AIVyzkumnik's reply, can raise the budget from a waiting card and continue, and finds finished cards folded to one line; each reply shows its cost, model and data class, and a dismissed request stays dismissed. AIA reads every card's facts from the job itself, adds cards for desk-research runs, and reworks the cancel, approval and job dialogs so they do not block the page.
more
Keep
Change
Cut
Later
Discuss
+ Note
System prompts: who edits them, what each run used
Every researcher can read the system prompts, only the methodologist (Metodik) edits them and switches a version on, a waiting version opens on its changes, and Settings says truthfully which prompts are in use. AIA pins the prompt version on desk-research and analysis work when it is queued, and each run records the AI route, model and switches it ran with.
more
Keep
Change
Cut
Later
Discuss
+ Note
Tailored step screens and a test per module
Each business step's screen is drawn from a stored, approved description that AI may tailor in content only, with Undo and 'Show the standard form' always at hand, and every tailored screen is stored so an approval can be audited later. AIA also gives every module a fictional test case with a planted answer, which the module must find to pass.
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik's memory for long conversations
In a long study the researcher sees older turns summarised, each sentence pointing to its source turn, keeps a list of facts AIVyzkumnik never loses, corrects or pins them, and pins items AIVyzkumnik must always keep in view. AIA sizes AIVyzkumnik's view to what the model can read, retrieves relevant older turns before answering, sets the memory size by a benchmark, shows a typical cost per reply and builds one shared study file for every researcher's assistant.
more
Keep
Change
Cut
Later
Discuss
+ Note
More autonomy, several researchers and a real-figures test
AIVyzkumnik comments on its own after a pause, keeps working until a person is needed, applies structural edits automatically where the researcher allows it, runs a plan across several studies and calls workers an organization defines; two researchers on one study see each other and each other's changes. AIA would also score the maps and the report against a sealed test dataset built from real public figures.
more
Keep
Change
Cut
Later
Discuss
+ Note
The researcher's own assistant and conversation comforts
The researcher grows their own assistant in four steps with a model writing the assistant's personality, picks a mark for it, uses a rebuilt Můj Vedoucí page that lists the assistant's real skills and tools, and approves updates to the assistant's files; in the conversation they regenerate or edit messages, see replies appear as they are written, copy, search, export, give feedback and save templates. AIA adds a personal allowance and a house payer for this work, and keeps a departed member's assistant sealed for a year before erasing it.
more
Keep
Change
Cut
Later
Discuss
+ Note
Rework of survey-era, client and settings screens
The survey Zadání and Návrh get in-place editing, links between objectives, research questions, hypotheses and report chapters, tracked assumptions, comments and AI proposals shown in place; every survey-era stage gets one common frame AIVyzkumnik can point at and change the view of; and Profil, the client lists and Settings get shared in-place controls. AIA also makes the eight survey analysis prompts editable and kept per run, makes a survey run's card agree with Průběh, and adds a worker that flags respondents who answer the same throughout.
more
Keep
Change
Cut
Later
Discuss
+ Note
Clients, files and settings
Across all steps
2 needed · 1 optional · 7 after
The study stops without it
2
Client files, Settings and the approval ledger, as built
The researcher keeps using the client's knowledge library, kept files, Přidat podklady and past-research search as they work today, administrators keep Settings, and the methodologist keeps switching on method versions in Metodika. AIA keeps each client file once, reads it with page and row locations, changes knowledge only when a person accepts it, and records every approval in one approval ledger.
ChemVitro's files must be kept and read with their locations before any data contract or report source can point at them, and every approval on the way to the report needs the one record of who approved what and when.
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
Client material reaches AI only over approved routes
AIA classes every piece of material (raw client data, derived client data, internal or public material) and lets it reach an AI model only over a route approved for that class; otherwise the step stops and says why. On the development site's fictional data a refusal made for the class alone is recorded and let through.
ChemVitro is fictional, so the advisory setting lets the study run from brief to report without stopping at every class check, while the same rule already protects the first real client's data.
built
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
1
Each study's own folders, filled from Zadání
In Znalosti the researcher finds Studie / the study's name / Vstupy and Výstupy, and a file attached on Zadání appears in the study's Vstupy. AIA lets a folder sit inside another, makes the folders for each study, keeps the attached file as a client source tied to that study, and never moves a file the researcher has placed.
The owner marked these in, and they give ChemVitro's brief files one known place in the client's library; without them a file attached to the brief stays only with the brief and the researcher adds it to the library separately with Přidat podklady, which still gets the study through.
Plan: study-files SF1 SF5 SF4 SF8 SF12 SF6
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
7
AIVyzkumnik's files and report downloads filed too
A file the researcher gives AIVyzkumnik appears in the study's Vstupy, and every report it downloads, in any version, appears in Výstupy with a note saying where it was filed. AIA files each unique file once, and approving a report files nothing by itself.
more
Keep
Change
Cut
Later
Discuss
+ Note
Frozen knowledge per study and a fuller review trail
The researcher chooses which knowledge a study uses ('Použít v této studii'), the study's AI work then reads only that frozen choice, and a corrected or retired item is flagged in the studies that rely on it. When reviewing AI-written knowledge the researcher sees the evidence beside each proposal, the upper price before the AI starts, people's names and rejection reasons in the trail, and can keep a web page as a source or delete an item for good; AIA records each accepted proposal in the approval ledger and proves the whole path with one recorded journey.
more
Keep
Change
Cut
Later
Discuss
+ Note
Znalosti redesigned as a file drive
The researcher browses Znalosti like a file drive: a folder tree, drag and drop with undo, rename in place, items opened in a side drawer, a whole folder deleted after a preview, and datasets in the same tree instead of a separate Data tab. In Přidat podklady it picks the destination folder and sees the upper price of AI extraction; AIA moves and renames without changing any knowledge and audits each change.
more
Keep
Change
Cut
Later
Discuss
+ Note
Client pages redesigned around what waits for you
The researcher gets a header with key figures on every client tab, the same two buttons in the same place, Přehled opening on Čeká na vás, one waiting list across all clients, Klienti and Výzkumy as sortable, searchable tables with matching stage names and 'Použít jako základ', and a timeline of who added which file. Past-research search moves into each client's Výzkumy and also finds approved reports, and an automated browser test proves the redesigned pages.
more
Keep
Change
Cut
Later
Discuss
+ Note
Settings pages redesigned, with waiting counts and figures
Nastavení opens as a flyout from the side rail, which also shows a dot on what waits; each Settings page starts with its headline figures (unknown is never shown as 0), Audit gets one category dropdown, administrators and the methodologist see what waits for them, and colours and wording follow the approved design. AIA also gains an operator command that erases kept AI spend and audit rows older than 365 days.
more
Keep
Change
Cut
Later
Discuss
+ Note
One shared set of screen parts and colours
Buttons, inputs, chips, cards, dialogs, tabs, tables and status marks look and behave the same on every screen, on the approved colour base, and the older study pages outside the main app are retired. AIA folds the many local copies of each part into one shared set and removes unused styles.
more
Keep
Change
Cut
Later
Discuss
+ Note
Frozen survey lane and ideas every plan excludes
The frozen survey lane waits here: its stages rebuilt to the approved prototype, and the AI respondents' answers as downloadable files filed in Výstupy. So do the ideas every record leaves out: client-branded report templates, live connections to a client's systems, billing a client, acceptance on real client data, estimating the effect of a past change from an experiment, and sending client rows to an outside machine-learning service, which is ruled out for good rather than postponed.
more
Keep
Change
Cut
Later
Discuss
+ Note
Money, data protection, tests and release
Across all steps
4 needed · 3 optional · 9 after
The study stops without it
4
Nine business steps replace the survey stages
The researcher sees every new study as nine steps, from Zadání to Zpráva, with the model steps shown only when the brief says the decision needs a calculation. AIA leaves the survey stages out of new studies and keeps them readable, but not editable, on old ones.
Without the nine steps the ChemVitro study has no place on screen, and every later step hangs on this one list.
Plan: research-findings-stage FND1 · wave 1
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Agreed defaults on record; changes mark results stale
The methodologist confirms seven agreed defaults, such as how costs are made comparable, how many simulated futures are enough and when a report may be released as a recommendation; AIA keeps them as one versioned record that every step reads. When a file, contract, input, rule, method or result changes, AIA marks everything built from it stale and withdraws any approval resting on it, leaving older versions untouched.
The ChemVitro report must be able to show which agreed defaults each number followed, and its acceptance fails if a changed input leaves an old result or an old approval standing.
Plan: cost-model-study CR0† · report-delivery RD14† · research-findings-stage FND8 FND17† · client-data-in-analysis 9 · wave 1, 2, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
ChemVitro proven: known answers, planted mistakes, recorded journey
An analyst who never writes model code freezes known-answer cases that the model must reproduce, and the methodologist signs them before model work starts. Tests then plant known mistakes and expect each one caught, and the whole ChemVitro study runs from its files to its report through a real browser, the server and the background worker on recorded answers, with one pass or fail line per criterion.
The MVP is finished only when this one study is accepted, and the scope document puts the independent known answers before any ChemVitro result.
Plan: mvp-master-plan MP17 · cost-model-study CR10b† · mvp-acceptance-harness 5 6 10 · wave 1, 5
† written into its plan file on 7 Dec, in draft PR #1176; merging waits for the owner's word.
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
Scored comparison: options ranked by weighted criteria, no cost model
The researcher starts a study without the Model step, for example to choose between countries or strategies. One table holds the options, the criteria and a score in every cell, each with its source or the named person who judged it. The goals and weights are locked first; then AIA ranks the options and shows whether the order holds when a weight changes.
Added by Nigel on 30 Dec, on top of the plan: past client work often compares options in a scored table, and ChemVitro alone does not cover that.
Open point: Rough estimate 16 to 23 build days; no plan file yet. Open: how to score a criterion with no hard number, and what an empty cell does.
No plan item names it yet.
open point
no plan yet
more
Keep
Change
Cut
Later
Discuss
+ Note
In the MVP, optional
3
Existing surveys with AI respondents stay readable
The researcher can still open survey studies that already exist and read their results, analysis and respondent maps. AIA keeps that code running on the development site and adds nothing to it.
The ChemVitro study has no respondents and never touches surveys; this is above the line only because the owner marked it in.
your earlier choice
built
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik works on the model steps
The researcher can ask AIVyzkumnik about the model and its inputs and accept or dismiss its proposed changes one at a time. AIVyzkumnik never states a number that was not given.
The 9 November scope schedules it inside its ten weeks, and AIVyzkumnik's proposals on Předpoklady rely on it; the study still reaches its report with the researcher doing this work by hand.
Plan: cost-model-study CP9 · wave 3, 5
in the 9 Nov scope
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
One delete path that a backup restore cannot undo
When a person deletes a client's or a study's data, one service removes its rows, stored files, logs and error-tracker data under the owner's written policy, which allows at most 30 days in backups. AIA keeps a deletion journal apart from the backups and replays it after any restore, so deleted data does not come back.
The fictional ChemVitro study deletes nothing; this is above the line because the owner marked the delete service in and the release checklist tests that a restore does not bring deleted data back.
Plan: study-data-lifecycle SDL0 SDL1 SDL2 SDL3 SDL4 SDL5 SDL6 · study-deletion SD11
your earlier choice
in a plan file
more
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP
9
Paid public data held against the study's budget
Before a public data source that charges is queried, the researcher sees its cost inside the step's ceiling and approves it. AIA holds each such call against the study's budget before it leaves and settles it once, on the same record as model and web-search costs.
After the MVP since 16 Dec: its plan builds it in wave 7, and the MVP is waves 1 to 5. Earlier: Holding paid work before it starts is a rule that does not bend and the owner marked this in, but the ChemVitro study types its public figures by hand from quoted sources, so it queries no paid source.
your earlier choice
more
Keep
Change
Cut
Later
Discuss
+ Note
A live run, then one checked production release
A person runs the accepted study once on the development site against real model and web providers, inside an approved spending allocation. An operator then releases to a production environment kept apart from the development site, with a database snapshot and rollback, the first organization created by one audited command, the AI route approved for each class of data, and a checklist that must be evidenced before the MVP counts as released.
After the MVP since 16 Dec: the MVP is waves 1 to 5 and ends when the ChemVitro study runs end to end on the development site (Q-END a). It is built in wave 6. The live run on the development site stays in wave 5.
more
Keep
Change
Cut
Later
Discuss
+ Note
AIVyzkumnik's plan, summaries and pointers for business studies
AIVyzkumnik builds its study plan from the business study type, reads short summaries of the business records, and can point at a source, an assumption or an outline point.
more
Keep
Change
Cut
Later
Discuss
+ Note
Competitor analysis as a second study type
The researcher can ask for a comparison of competitors, such as the pharmacy chains a supplier could sell through; AIVyzkumnik proposes a study with no Model step and an AI task proposes the factors to compare. AIA tailors each step's fields and help to the study type, quotes and holds paid data collection, and proves the type on a fictional pharmacy case with planted answers.
After the MVP since 16 Dec: the competitor case is wave 7, and the MVP is waves 1 to 5 (Q-END a, Q-CASE2 b).
more
Keep
Change
Cut
Later
Discuss
+ Note
Spending checked against the ledger and cloud bill
An owner or operator can read all spending in one record, month by month and with paid web search included, and check it line by line against AIA's own spending record and the cloud provider's bill for each environment. A test also proves that AI work done for a client, outside any study, is charged to the client's budget.
After the MVP since 16 Dec: the MVP is waves 1 to 5 and ends when the ChemVitro study runs end to end on the development site (Q-END a). It is built in wave 6.
more
Keep
Change
Cut
Later
Discuss
+ Note
Delete a study or one file, restore, purge
The researcher can delete a study from its menu (Smazat studii), bring it back within seven days (Obnovit), and delete a single client file from its card. AIA hides a deleted study everywhere at once, erases it after the seven days and keeps only content-free spending and audit records.
more
Keep
Change
Cut
Later
Discuss
+ Note
Production hardened before the first real client
Before a real client signs in, an outside reviewer tests the production address and the findings are fixed, sign-in moves to a secure cookie with no token kept in the browser, and outgoing web traffic passes an allow-list. Each journey also gets a response-time limit as a release gate, and one member's rapid changes are limited.
After the MVP since 16 Dec: the MVP is waves 1 to 5 and ends when the ChemVitro study runs end to end on the development site (Q-END a). It is built in wave 6.
more
Keep
Change
Cut
Later
Discuss
+ Note
Survey work later: new sources, report extras, archiving
Everything that would add to the frozen survey side: respondents drawn from the licensed population panel or bought from a paid panel, a client's real survey answers imported and mapped, collection by phone in the field, extra survey report chapters and reading notes, questions about whether two things go together, and the survey-era test journeys. It also holds the opposite plan: archiving and removing the survey code once the MVP is accepted.
more
Keep
Change
Cut
Later
Discuss
+ Note
Other study types, learned methods, cross-study reuse
Simulation studies and study types outside the catalogue, methods that learn from data (customer groups, delivery times, unusual invoice rows, items bought together, weights learned from past outcomes), and records, inputs and outline points shared across studies. It also holds study variants and partial reruns, layouts tailored by AI, a self-service export of a client's data, and test cases for study types that are parked.
more
Keep
Change
Cut
Later
Discuss
+ Note
In short
In the MVP

What the study is made of. This gets built and tested.

One study for one business decision, in nine steps
A2
One cost model, computed over 20,000 possible futures
W17 · R2-Q10
The client's goals and priorities applied exactly as locked, with finance, operations and logistics views
M-4 · W20
Sociomap of systems: one map, many inputs
R2-Q15 · R2-Q16
A report outline where every point has its proof, then the report in Czech, as DOCX and PDF
W25 · W28
Deep Research on every study: the client's market, competitors and pain points, checked by a person
D-RESLOOP
Public facts taken from accepted quotes, each with its source
W9–W12
A grade and a source link on every number
A5 · M-2
After the MVP

Planned, but not needed for the first client.

More model types: pricing, market entry, investment, make or buy, hiring, financing
Q-TEMPL
Reports in English
W28
Maps compared across years, and maps redrawn when a scenario changes the data
mindmap
Machine learning: weights learned from outcomes and past shocks, customer and product groups, delivery-time models
ML-AFTER
Further statistical methods that need rows a client rarely has yet
Methods tab
Out

Decided against, or frozen.

The AI-respondent survey: frozen now, archived after MVP acceptance
D2
Respondent maps, the panel and the population
R2-Q15 · A11
The old -5 strategy map
W23
Sending client data to an outside machine-learning service
Methods tab
Legal advice: the law is cited, never interpreted for the client
W19
Waiting for a decision

56 questions are open. Each has its background and a proposed answer on the Decisions tab.

Click a group to open its list.

For you, the product owner
25
What does starting from the ground up mean for the code?
Q-GROUND
Is the assistant chat on every step part of the MVP?
Q-CHAT
Is the MVP line in the right place?
Q-SPINE · answered
Which map inputs enter the MVP, the indicator profile among them?
Q-PROFILE · answered
Does the fixed-price Czech 3PL back up the Polish 3PL?
Q-HEDGE · answered
Financial statements: review PDFs by hand, or buy structured data?
Q-SBIRKA · answered
Does the client also get the processed data and the map coordinates?
Q-XLSX · answered
Public data connectors: in the MVP or after it?
Q-FETCH · answered
Which machine-learning use comes first after the MVP?
Q-MLFIRST · answered
What is the first real client study?
Q-FIRST · answered
Where does the MVP end: at acceptance, or at a production release?
Q-END · answered
How is the MVP accepted?
Q-ACCEPT · answered
The competitor case adds 41 to 63 build days: keep it in the MVP?
Q-CASE2 · answered
What does a model result hand to the outline? A proposal
Q-RESOUT
The weight-settings map: a map of its own, or a test on every map?
Q-WMAP · answered
Who stands behind an input: a team member, or a person at the client?
Q-GUAR · answered
How is a tie between options treated? A proposal
Q-TIE
What goes into the report's quality annex? A proposal
Q-QAANNEX
Does a statement the outline does not hold block approval, or only warn?
Q-BLOCK · answered
Does the rule that keeps a confidential client's name out of research queries move into the MVP?
Q-CLIENTNAME · answered
The research loop can fit a new model: is that the machine learning the MVP leaves out?
Q-MLLOOP · answered
How does Aram's system come into AIA?
Q-MASTERSW · answered
Does AIA take Aram's "close together" rule for the map?
Q-MAPMETHOD · answered
How much of Aram's system goes into the MVP?
Q-ASCOPE · answered
May a tested model answer go into a client report?
Q-MODELCLIENT · answered
For the methodologist
17
When do two points on the map stand close together?
Q-AR1
What does the height of a point mean?
Q-AR2
What picks the winner: several client goals, or one measured result?
Q-AR3
Who sets the weights?
Q-AR4
When are two options tied, and what may the report say then?
Q-AR5
What may a model show before it has passed its test?
Q-AR6
How do we word a share of simulated futures?
Q-AR7
Does every result show how often the method was right in the past?
Q-AR8
What happens to a number nobody has confirmed yet?
Q-AR9
Where does the range of an uncertain input come from?
Q-AR10
May a study use numbers from 2026?
Q-AR11
How do we compute an investment that pays back over years?
Q-AR12
How much time does Aram have, and is the split right?
Q-ARAMTIME
Vlivy needs 5 raters, the expert map 12 experts: is that intended?
Q-RATERS
The rule that admits the client's numbers
Q-CLIENTNUM
Are the public data licences behind the models cleared for a client product?
Q-DATALIC
Where do the 2D-map models live?
Q-MAPMODELS
Raised by the coordinator
14
The plan files still use the 2 Nov wording for the maps
Q-PLANWORDS · answered
Is flagging tax rules regulated tax advice in Czech law?
Q-TAXADV · answered
Which decision types get a model template after cost scenarios?
Q-TEMPL · answered
How does the client see a shared stop?
Q-SHARE · answered
How does a business study start its research?
Q-RSTART · answered
Nothing planned shows the finance table on Výsledky
Q-FINTAB · answered
The cost-scope check has no build slot
Q-COSTSCOPE · answered
Who builds the inputs table and the Model step screen?
Q-MODELSCREEN · answered
The library of chapter types behind the ready-made outline
Q-CHAPLIB · answered
Two question forms: which one wins?
Q-QFORM
How do about 166 GB of Aram's data get into AIA's cloud?
Q-DATAMOVE
How do Aram's answer labels fit AIA's six grades?
Q-GRADEMAP
One plan id, SYS13, names two different pieces of work
Q-SYS13
Needed work with no place in the waves: done on 7 Dec
Q-BUILDSLOT
Where to read next
Executive

What are we building, what is still open, and when is it done?

Decisions
what has been decided, in your words, and what waits for you
Done when
the twelve statements that define a finished MVP
Build order
how much work sits in each wave
Build team

What exactly happens in each step, and in what order do we build it?

Process map
each step's process, data objects, plan chunks and what is not designed yet
Hand-offs
what every step receives and passes on
Build order
every plan chunk by wave
Methodologist

Which methods need my approval, and what do you propose for each?

Sociomap
the seven map steps, each input's test and your thirteen questions
Methods & ML
six methods for the MVP, each with a question for you
Decisions
filter “for Aram” to see only what waits for you
Four documents, one scope
How this page was checked against the mindmap, the lifecycle page and the scope record. Click to open.

The MVP is described in three artifacts and one scope record in the repo. They were compared on 11 Nov 2026. This page now carries what the others say and marks what is still undecided.

Document | What it is for | The example it uses
MVP scope, version 3
9 Nov 2026
 | A scope record in the repo (prototypes/obchodni-model/MVP-SCOPE.md), with your decisions of 8 and 9 Nov: one study as the spine, what is parked, five two-week waves and how the MVP is accepted. There is a ten-page Czech version for executives beside it. | ChemVitro: a site decision, the case behind “report 2”.
AIA MVP Map
11 Nov 2026
 | This page. The whole MVP: the nine steps, who does what, what is decided and open, the build order and the tests that say it is done. | Velis Commerce: where to store and ship its orders, seven options. The numbers illustrate the journey; nothing is computed.
Sociomap Lifecycles
10 Nov 2026
 | The textbook for the maps, in Czech (“Životní cykly Sociomapy”): the two map types and five configurations, each with its test, its limits and what it may claim. The Sociomap tab has since moved to seven inputs (13 Nov). | A delivery firm renewing its fleet, six options. Invented data, computed by the real engine.
AIA MVP (mindmap)
9–10 Nov 2026
 | The indicator-map idea: options compared on company-independent indicators, one weighted table per map, its open decisions and a test dataset close to reality. | “Which of 8 sites for the plant?” No data yet.
Where they differed
Topic | What differed | What this page does
Which scope is current | The master plan and this page keep the 2 Nov decision: everything stays in the MVP and no single study is its spine (A1). The scope record of 9 Nov says your words of 8 Nov replaced A1: one study, report 2, is the spine, and a list of things is parked. It also plans five two-week waves; this page shows four. And it adds an acceptance step before the case: an independent calculation with known answers. | On 30 Nov one line was drawn across the nine steps: one study carried through, plus what you had already put in. It is on this tab, under “What is in the MVP, and what is not”. It waits for your confirmation. Since 7 Dec the Build order tab shows the scope record's five waves.
open
Q-SPINE

What “the MVP” is | The mindmap calls the indicator map the MVP. This page's MVP is the nine-step study, and the indicator map is one proposed map inside it. | The indicator profile is now one of seven map inputs on the Sociomap tab, with its engine built; which inputs enter the MVP is your decision.
open
Q-PROFILE

Four method choices | The mindmap leaves open what “close” means, how indicators are put on one scale, where the weights act and the minimum number of rows. This page stated two of them as settled and left one out. | On 13 Nov the Sociomap tab decided three of them: close, the scale and where the weights act. The minimum number of rows was decided on 24 Nov (SM13).
corrected
SM1 · SM4 · SM6 · SM13

The word “ML” | The mindmap says ML is out of the MVP. This page had six “ML” methods in it. They are different things: the mindmap means weights that learn from outcomes; the six are fixed statistical methods. | Decided on 11 Nov: machine learning follows the MVP. The tab is now “Methods & ML” and ends with the candidates and what each needs first.
corrected
ML-AFTER

What the client receives | The mindmap lists three deliverables: the maps with coordinates, the processed data file and the report. This page hands over the report only. | Raised as a question.
open
Q-XLSX

Public data connectors | After the MVP in the mindmap; in waves W1–W3 in the build order. | Raised as a question.
open
Q-FETCH

The test dataset | The mindmap asks for a dataset built from real figures, with planted traps. This page had only the rule that its answer is sealed first. | The traps are now on the Sociomap tab; who builds it is a question.
open
Q-ACCEPT

Three figures | The futures map's weakest agreement was quoted as both 0,871 and 0,846 (they are two samples). The expert radius was 0,28–0,41 (the runs give 0,28–0,43). The weight result did not say which client weights it used. | Corrected against the stored runs of the lifecycle page. Every other figure checked matched.
corrected
Sociomap tab

A scenario map's grade | “Modelled” here and in the plan; “odhad” (estimate) in the methodology, and there is no grade called modelled. | “Odhad” on this page. The plan files still carry the 2 Nov wording.
open
Q-PLANWORDS

On 11 Nov they agreed on the rest: one engine, a test for each map, and the rule that a map supports the recommendation and never makes it.

Words used on this page

Czech names are the ones the product shows on screen. English is given beside each. Two names differ: this page says Report and Osnova reportu, the screens still say Zpráva and Osnova zprávy (decision NAME-REPORT).

All abbreviations and codes →

The study
Zadání (brief)
The client's decision written down: the options, the limits and the rule for choosing.
Option
One of the choices the client is deciding between: a site, a supplier, a way to finance.
Decision rule
A sentence written before any result that says which option wins, for example “the lowest five-year cost, with at most a 10 % chance of a loss above 10 mil. Kč”.
AIVyzkumnik
AIA's AI research lead. It proposes; a person accepts or rejects each proposal.
Researcher
The person at AIA who runs the study and approves the report.
Methodologist (Metodika)
A. Bahbouh. He approves each estimating method before a client sees its result without a label.
Guarantor
The named person at the client who stands behind the range of one input.
Osnova reportu (report outline)
The report as bare points, each with its picture and its proof, checked before any prose is written.
The evidence
Grade
A label on every number that says how sure it is: calculated, estimated, from the client's data, public source, judgement or law.
Estimate (odhad)
A number from a statistical method, so it has a range. Until the method is registered it is printed with “metoda čeká na schválení metodikem”.
Register
The methodologist's list of approved methods. A map input enters it after it passes its planted-answer test.
Data contract
The agreement on which columns of a client file may be used and how. Personal columns stay out.
Future
One possible combination of the uncertain inputs (prices, wages, demand). The model computes 20,000 of them.
Approval ledger
The record of who accepted what and when.
Machine learning (ML)
Methods that learn a rule from data instead of being given one. None is in the MVP; they follow it.
The maps
Sociomap of systems
AIA's map of business options. Two objects sit close when they are related in the rows of a table; the height shows how well each serves the question.
Point and row
Points are what the map places: options, competitors, factors or indicators. Rows are what describes them: indicators, criteria, ratings, units, months or futures.
Modelled input
A table whose rows a model computed: the futures. Its map is tested under other assumptions.
Observed input
A table whose rows someone recorded: indicators, competitors' scores, influences, experts' ratings, units or months. Its map is tested against shuffled and redrawn tables.
Map input
One of the seven kinds of table a map can be drawn from, listed on the Sociomap tab. Each has its own preparation, test and allowed claims.
Planted-answer test
A test on invented data in which we hid a known structure. The map must find it, and must draw nothing in data that has none.
aia-sociomap-5
The engine in AIA that computes every map, also written “-5”. Its layout method is called BB1 in older documents.
The build
Plan chunk
One buildable piece of a plan file in the repo (.planning/plans). Its id, such as SYS9, is shown in small type.
Wave
Work that is built together. Five two-week waves, from W1 (contracts and data) to W5 (report and acceptance).
Marks
Keep, Change, Cut, Later and Discuss, plus a note, on every item of this page. They are saved for everyone.
Velis, the fleet and ChemVitro
Three invented cases. Velis (warehouses) walks through the nine steps on this page. The fleet (vans) is the map example computed by the real engine. ChemVitro (a site decision) is the case of the 9 Nov scope record.
