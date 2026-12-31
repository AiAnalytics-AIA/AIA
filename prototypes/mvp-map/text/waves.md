<!-- Text of the MVP Map page, version 1798683086-2433, exported 31 Dec 2026. Drawn, not edited. -->

# Build plan > Build order  (#waves)

Build order

The MVP is waves 1 to 5 (your decision of 16 Dec): it ends when the ChemVitro study runs end to end on the development site. That is 323 to 501 build days, about 22 to 33 weeks at three build sessions. The scope record's five waves were re-cut on 7 Dec with the work your answers added, on 9 Dec with Aram's system rebuilt inside AIA (77 to 122 days; see Models and Database, Into AIA), on 30 Dec with the work the agreed screens added, together with scored comparisons (44 to 69 days, rough), and on 31 Dec with the new codebase (32 to 55 days, rough; see With Aram). After the MVP: Production (wave 6), to the production release 351 to 546 days, and the second case (wave 7), all seven 387 to 602. Each row is a card the study stops without; a dot marks a wave that builds part of it.

Timeline: early March is the aim, at 8 build sessions a day

Your aim of 16 Dec: the MVP, waves 1 to 5 at full scope, done early March 2027. The build starts on 4 January, not on 17 Dec as first planned, working days only. Up to 3 March there are 43 working days, and the full estimate of 323 to 501 build days needs 8 to 12 sessions a day. At 8 a day the MVP is done between 1 March and 31 March.

Decision prototype: 5 February – 25 February. The end of wave 3: the ChemVitro study runs from Zadání to the decision on the development site, with its futures and the finance table, but without the maps and the report. Around 5 February a thin version passes all nine steps.

The dates on each wave are when it ends, at the low and the high estimate.

WAVE 1
Foundation, contracts and Data
52–82 build days
Done 12 January – 18 January at 8 sessions a day

The new codebase stands with its own checks, sign-in, job queue and AI route. Contracts and known-answer cases accepted. The rule is frozen. The study shell, the evidence rules and the contracts for questions, answers and registered models exist.

needed cards it works on: 17
WAVE 2
Inputs and Model
81–124 build days
Done 26 January – 8 February at 8 sessions a day

Deep Research runs in the new codebase. Sources reconciled with the cost scope checked. The model reads fixed inputs. Research runs on the study and keeps the client's name out. Zadání writes the question record. Aram's source data sit in AIA's cloud with their licences listed.

needed cards it works on: 15
WAVE 3
Futures and Decision
66–100 build days
Done 5 February – 25 February at 8 sessions a day · decision prototype

Futures at three rates and the finance table. A study without a model ranks its options from a scored table. Every decisive comparison settled or printed as unsettled. The router answers on the Model step; the master database and the 2026 hold-out run in the cloud.

needed cards it works on: 16
WAVE 4
Information and maps
60–96 build days
Done 17 February – 15 March at 8 sessions a day

Worth of information computed. Maps find what was planted and pass the weight test. Results reach the outline. The registered models run inside AIA; the map engine runs on Aram's rule and is checked again.

needed cards it works on: 13
WAVE 5
Report and acceptance
64–99 build days
Done 1 March – 31 March at 8 sessions a day

The report with its quality annex and PDF. The meaning check warns. The new-model pipeline runs with your click and gives the same answers as Aram's system. The review decides release. One live run on the development site.

needed cards it works on: 13
WAVE 6 · ABOUT 2–3 WEEKS AT 3 SESSIONS A DAY · AFTER THE MVP
Production
28–45 build days

A separate production environment, hardened, with the spending check. One checked release.

cards after the MVP it builds: 3
WAVE 7 · ABOUT 3–4 WEEKS AT 3 SESSIONS A DAY · AFTER THE MVP
Second case
36–56 build days

The competitor analysis runs end to end on its own case.

cards after the MVP it builds: 9
waits on an open point · 2
Client numbers admitted and labelled 'z dat klienta' Q-CLIENTNUM
Deep Research on every study, started on the decision's own questions Q-MASTERSW
proposals to confirm · 3

Written into the plans as proposals; each plan builds the proposed default until you answer.

Q-TIE Q-RESOUT Q-QAANNEX

† in draft PR #1176

The plan changes of 7 Dec are in one draft pull request, #1176. Merging waits for your word.

Plan status:
built
in a plan file
planned, waits on an open point
in the scope record only
part has no plan
no plan yet
The needed cards, wave by wave
Card | W1 | W2 | W3 | W4 | W5 | W6 | W7 | Plan
Step 1 · Zadání
The decision, its options and the client's goals and priorities, locked first Q-TIE |  |  |  |  |  |  |  |
in a plan file
Readiness checks, then the hand-off to later steps |  |  |  |  |  |  |  |
in a plan file
Step 2 · Data
Client files kept once, read and previewed |  |  |  |  |  |  |  |
built
A data contract per table, accepted on Data |  |  |  |  |  |  |  |
in a plan file
Every data problem decided; conversions and cost scope declared |  |  |  |  |  |  |  |
in a plan file
Numbers from client documents, checked on their page |  |  |  |  |  |  |  |
in a plan file
Client numbers admitted and labelled 'z dat klienta' Q-CLIENTNUM |  |  |  |  |  |  |  |
planned, waits on an open point
Step 3 · Rešerše
Approved settings and client rule before paid research |  |  |  |  |  |  |  |
built
Run web research and read quoted findings |  |  |  |  |  |  |  |
built
Deep Research on every study, started on the decision's own questions Q-MASTERSW |  |  |  |  |  |  |  |
planned, waits on an open point
Type public and legal values with source and state |  |  |  |  |  |  |  |
in a plan file
Research that names the client's market, or explains a result |  |  |  |  |  |  |  |
in a plan file
Step 4 · Předpoklady
One inputs table with sources and guarantors |  |  |  |  |  |  |  |
in a plan file
Inputs computed from the client's files |  |  |  |  |  |  |  |
in a plan file
Ranges and spreads, with gaps never filled in |  |  |  |  |  |  |  |
in a plan file
Declared links between inputs, drawn together |  |  |  |  |  |  |  |
in a plan file
Step 5 · Model
The site model, kept in the study and frozen |  |  |  |  |  |  |  |
in a plan file
See the model and its inputs on screen |  |  |  |  |  |  |  |
in a plan file
Run thousands of futures, the same every time |  |  |  |  |  |  |  |
in a plan file
Estimates stay internal until their method is approved |  |  |  |  |  |  |  |
in a plan file
Aram's models answer the questions they were tested for |  |  |  |  |  |  |  |
no plan yet
Step 6 · Výsledky
Headline results as a middle value with its range |  |  |  |  |  |  |  |
in a plan file
The client's goals and priorities give the verdict, at three rates |  |  |  |  |  |  |  |
in a plan file
What further information is worth, by the client's goals |  |  |  |  |  |  |  |
in a plan file
Step 7 · Sociomap
Maps declared first, approved, never the recommendation |  |  |  |  |  |  |  |
in a plan file
Planted-answer tests each map must pass |  |  |  |  |  |  |  |
in a plan file
Futures map, its stability test and shared-failure table |  |  |  |  |  |  |  |
in a plan file
Maps on the Sociomap step and in the report |  |  |  |  |  |  |  |
in a plan file
Every map tested with one weight doubled or halved |  |  |  |  |  |  |  |
in a plan file
Step 8 · Osnova reportu
The outline as chapters and short points |  |  |  |  |  |  |  |
in a plan file
Every point shows what stands behind it |  |  |  |  |  |  |  |
in a plan file
Research findings and model results become candidate points Q-RESOUT |  |  |  |  |  |  |  |
in a plan file
Linked tables and the model's three chart types |  |  |  |  |  |  |  |
in a plan file
Close stops; an unsourced point holds the hand-off |  |  |  |  |  |  |  |
in a plan file
Step 9 · Report
Czech draft written from the closed outline |  |  |  |  |  |  |  |
in a plan file
A grade and a source beside every number |  |  |  |  |  |  |  |
in a plan file
Check, approve and download one exact version |  |  |  |  |  |  |  |
in a plan file
Edit the report inside AIA |  |  |  |  |  |  |  |
in a plan file
AIVyzkumnik, the AI lead
The workbench, AIVyzkumnik and the saved draft |  |  |  |  |  |  |  |
built
Paid work quoted, held and confirmed first |  |  |  |  |  |  |  |
built
Clients, files and settings
Client files, Settings and the approval ledger, as built |  |  |  |  |  |  |  |
built
Client material reaches AI only over approved routes |  |  |  |  |  |  |  |
built
Money, data protection, tests and release
Nine business steps replace the survey stages |  |  |  |  |  |  |  |
in a plan file
Agreed defaults on record; changes mark results stale |  |  |  |  |  |  |  |
in a plan file
ChemVitro proven: known answers, planted mistakes, recorded journey |  |  |  |  |  |  |  |
in a plan file
Scored comparison: options ranked by weighted criteria, no cost model |  |  |  |  |  |  |  |
no plan yet
The optional cards
32 cards in the MVP that the study gets through without. Click to open.
Card | W1 | W2 | W3 | W4 | W5 | W6 | W7 | Plan
Step 1 · Zadání
Describe the decision once and attach the client's files |  |  |  |  |  |  |  |
in a plan file
AIVyzkumnik drafts the brief, asks and advises |  |  |  |  |  |  |  |
in a plan file
Objectives, readers, certainty level and the model outline |  |  |  |  |  |  |  |
part has no plan
Analysis frameworks: catalogue, picker, research subjects and outline chapters |  |  |  |  |  |  |  |
in a plan file
Step 2 · Data
Automatic checks across files, periods and outliers |  |  |  |  |  |  |  |
in a plan file
One stored, named table behind each map |  |  |  |  |  |  |  |
no plan yet no place in a wave
Step 3 · Rešerše
Legal ground rules for automatic data routes |  |  |  |  |  |  |  |
in a plan file no place in a wave
Already built: research agents, official lookups, survey research |  |  |  |  |  |  |  |
part has no plan no place in a wave
Reach and read more inside a run |  |  |  |  |  |  |  |
in a plan file no place in a wave
Collect complete lists of records from websites |  |  |  |  |  |  |  |
in a plan file no place in a wave
Rates, statistics and law fetched and extracted automatically |  |  |  |  |  |  |  |
in a plan file
Measure accuracy and prove research live |  |  |  |  |  |  |  |
in a plan file no place in a wave
Step 4 · Předpoklady
Stricter range rules: ends, disagreement, justification |  |  |  |  |  |  |  |
in a plan file
AIVyzkumnik proposes links and better-grounded ranges |  |  |  |  |  |  |  |
in a plan file
Known-answer tests for the sampling methods |  |  |  |  |  |  |  |
no plan yet no place in a wave
Done-or-waiting sign and tracked open questions |  |  |  |  |  |  |  |
part has no plan
Step 5 · Model
Break-even, tornado sensitivity, return rate and incentives |  |  |  |  |  |  |  |
in a plan file
A second model type: top-down market size |  |  |  |  |  |  |  |
in a plan file
Step 6 · Výsledky
Cost breakdown, payback, operating cost and timetable views |  |  |  |  |  |  |  |
in a plan file
The points at which the verdict would flip |  |  |  |  |  |  |  |
in a plan file
Stress tests, sensitivity chart and break-even points |  |  |  |  |  |  |  |
in a plan file
Logistics analyses computed from the client's data |  |  |  |  |  |  |  |
in a plan file no place in a wave
Step 7 · Sociomap
Expert map with a scoring form for named experts Q-RATERS |  |  |  |  |  |  |  |
planned, waits on an open point
Unit map and month map with their tests |  |  |  |  |  |  |  |
in a plan file
Step 8 · Osnova reportu
Graphs built from outline tables, every mark linked |  |  |  |  |  |  |  |
in a plan file
Step 9 · Report
Method appendix, signed method texts, literature, quality annex Q-QAANNEX |  |  |  |  |  |  |  |
in a plan file
Independent review, client version and release state |  |  |  |  |  |  |  |
in a plan file
Agreed legal scope and the 'not legal advice' text |  |  |  |  |  |  |  |
in a plan file no place in a wave
Clients, files and settings
Each study's own folders, filled from Zadání |  |  |  |  |  |  |  |
in a plan file no place in a wave
Money, data protection, tests and release
Existing surveys with AI respondents stay readable |  |  |  |  |  |  |  |
built
AIVyzkumnik works on the model steps |  |  |  |  |  |  |  |
in a plan file
One delete path that a backup restore cannot undo |  |  |  |  |  |  |  |
in a plan file no place in a wave
The plan chunks of 13 Nov
The older grouping, in four waves, made before the MVP line. The five waves above replace it; it stays here for the build team. Click to open.
W1
26
Foundations

What everything else stands on: contracts, the business brief, data routes, the first legal rules.

Client data in analysis
11
Sociomap of systems
3
Osnova reportu
3
Personal data from registers
2
Diagrams, charts, tables
2
+ 5 more plans
W2
62
The platform

The model, its inputs and the results screens.

Model platform
16
Public data routes
7
Sociomap of systems
7
Osnova reportu
6
Diagrams, charts, tables
6
+ 7 more plans
W3
64
Estimates and maps

The methods Metodika has to approve, and Sociomap of systems.

Finance · accounting · operations · market
19
Model platform
16
Client data in analysis
4
Analysis frameworks
4
Deep Research v2
3
+ 8 more plans
W4
14
Acceptance

The whole journey, end to end, tested.

Situation reports & expert map
8
Sociomap of systems
2
Deep Research v2
1
Legal context
1
Analysis frameworks
1
+ 1 more plans
LATER
9
After the MVP

Parked, or planned for after acceptance.

Finance · accounting · operations · market
3
Client data in analysis
1
Deep Research v2
1
Public data routes
1
Analysis frameworks
1
+ 2 more plans
All chunks
Plan
W1 · Foundations
W2 · The platform
W3 · Estimates and maps
W4 · Acceptance
After the MVP
Business Zadání
DB0
DB1
DB2
DB3
DB4
DB5
DB6
Client data in analysis
0
1
2
2a
3
3a
3b
8
9
8a
10
11
4
5
7
12
6
Deep Research v2
DRV0
DRV1
DRV2
DRV3
DRV4
DRV5
DRV6
DRV7
DRV8
DRV9
Public data routes
PDR0
PDR1
PDR2
PDR3
PDR4
PDR5
PDR6
PDR8
PDR7
PDR9
PDR10
Personal data from registers
RPD0
RPD1
RPD2
RPD3
RPD5
RPD4
Legal context
LGL0
LGL1
LGL2
LGL3
LGL4
LGL5
LGL6
Model platform
CP1
CP2
CP3
CP4
CP5
CP6
CP7
CP8
CP9
CM1
CM2
CM3
CM4
CM5
CM6
CM7
CP10
CR1
CR2
CR3
CR4
CR5
CR6
CR7
CR8
CR9
CS1
CS2
CS3
CS4
CS5
CR10
Finance · accounting · operations · market
ACC1
ACC2
ACC3
ACC4
ACC5
FIN1
FIN2
FIN3
FIN4
FIN5
FIN6
OR1
OR2
OR3
OR4
OR5
MKT2
MKT4
MKT5
MKT1
MKT3
LINK1
Analysis frameworks
AF0
AF1
AF2
AF3
AF6
AF4
AF5
AF7
AF8
AF9
AF10
Sociomap of systems
SYS0
SYS1
SYS1b
SYS2
SYS3
SYS4
SYS5
SYS6
SYS7
SYS8
SYS9
SYS10
SYS11
SYS12
Situation reports & expert map
SR0
RC1
EX1
EX2
RC2
RC3
RC4
RC5
RC6
EX3
MM1
MM2
FW1
Osnova reportu
FND0
FND1
FND2
FND3
FND4
FND5
FND6
FND7
FND8
FND9
FND10
FND12
FND11
Diagrams, charts, tables
DG0
DG1
DG2
DG3
DG4
DG5
DG6
DG7
DG8
DG9
DG10
DG11
