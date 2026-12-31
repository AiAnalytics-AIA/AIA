<!-- Text of the MVP Map page, version 1798683086-2433, exported 31 Dec 2026. Drawn, not edited. -->

# Build plan > With Aram  (#build-plan)

Building the MVP with Aram

The scope of the MVP is approved (30 Dec). It is built from the ground up in a new, empty codebase (your decision of 31 Dec) and takes over only the parts that are proven. Nigel and Aram build in parallel. This is a proposal: the split, the dates and the days wait for your corrections.

START
4 January

The five shared contracts first

FIRST DEMO
around 5 February

One study passes all nine steps; the later ones are thin and marked so

DECISION PROTOTYPE
5 February – 25 February

Real results up to the site recommendation

MVP
1 March – 31 March

323 to 501 build days at 8 sessions a day

Early March only if everything goes well

The build was to start on 17 Dec and starts on 4 January. The screens agreed on 28 Dec added work that had no estimate, scored comparisons joined on 30 Dec, and the new codebase on 31 Dec. Up to 3 March there are 43 working days, so the plan needs 8 to 12 sessions a day.

From the ground up, with what we have
1 · New foundation

An empty codebase with its own checks, database and screens. Today's AIA is a store of parts and is never copied as a whole.

→
2 · The gate

An old part moves only if it needs nothing from the surveys, brings its own passing tests and runs on ChemVitro.

→
3 · Built up in waves

Today's AIA keeps running with its surveys until the MVP is accepted, then it is archived.

Step | Move over | Cut free or rewrite | Build new | Lead
Foundation | The worker, the AI gateway, the file store, the sign-in rules | The job queue, budgets and approvals: today they depend on the survey tables | The empty codebase with its checks, a database from zero, the nine-step frame, the five shared contracts | Nigel Aram
1 Brief | – | The assistant's proposals | Options, goals, limits, priorities and their lock; the question record | Nigel
2 Data | The file readers | Keeping the client's files, once and with a preview | The data contract, checks, admitted client numbers | Nigel
3 Research | – | Deep Research with quoted sources, moved in pieces: the hardest part to cut free | Questions from the decision itself; public values with their source and state | Nigel
4 Assumptions | – | – | The inputs table with ranges, sources and guarantors | Nigel
5 Model | – | Aram's router, master database, hold-out guard and tested models | The site cost model and its simulated futures | Nigel Aram
6 Results | – | – | Scores by goals, ties, what would flip the answer, the finance table | Nigel
7 Sociomap | The map maths and the 3D landscape: almost free of survey code | Aram's nine statistics (on his branch) | The layout by Aram's closeness rule, planted-answer tests | Aram
8 Outline | – | The report's outline | Points that carry their source; results handed in | Nigel
9 Report | The Word and PDF renderer, without its survey tables | Approval and the editor's storage | The quality annex, the meaning check | Nigel
Two people, one codebase
Nigel
232–357 build days · 5.4–8.3 sessions a day

The study people see and work in, the cost model, the report, and every merge.

Aram
88–139 build days · 2.0–3.2 sessions a day

The method: maps, prediction models, their database, and the independent check of Nigel's model.

Sessions a day needed to finish by 3 March. The contracts, 3 to 5 days, are shared. Wave dates are arithmetic: they assume 8 sessions a day from the first day, and the first week, when little can run in parallel, will likely be slower.

WAVE 1
Foundation, contracts and Data
done 12 January – 18 January
Nigel

The empty codebase with its checks, sign-in, queue and AI route, the nine-step frame, the brief as data, the goals contract, client files under a data contract

Aram

An independent ChemVitro calculation with known answers, planted-answer test tables, the contracts for questions, answers and models

They meet when

Both approve the five contracts

WAVE 2
Inputs and Model
done 26 January – 8 February
Nigel

The brief and goals on screen, inputs, Deep Research moved over and run on the study's questions, the cost model on fixed inputs, the chat on these steps

Aram

Source data into AIA's cloud, the licence list, preparation and relation statistics for the maps

They meet when

The cost model gives the same numbers as Aram's independent calculation

WAVE 3
Futures and Decision
done 5 February – 25 February
Nigel

Simulated futures, scores by goals, ties and flip points, the finance table, answers on the Model step

Aram

The router, the master database and the 2026 hold-out in the cloud; the maps' significance tests

They meet when

A question typed in the brief gets a routed answer on the Model step

WAVE 4
Information and maps
done 17 February – 15 March
Nigel

What more information is worth, results into the outline, the map by goals on screen

Aram

The map engine on Aram's rule, its tests, the tested models running inside AIA

They meet when

The map finds the planted answer and appears in the study

WAVE 5
Report and acceptance
done 1 March – 31 March
Nigel

The report export and editor moved over, the report, the quality annex, one live ChemVitro run

Aram

The new-model pipeline, and the same questions through both systems

They meet when

Same questions, same answers: Aram's system on the Mac can stop

The first four weeks
 | Nigel | Aram
Before 4 Jan | Nigel says where the new codebase lives. The five contracts are drafted. | Aram answers the five questions the foundation needs: what picks the winner, who sets weights, ties, unconfirmed numbers, input ranges.
4–6 Jan | Together: the five contracts, each written on one page with ChemVitro as the example. Beside it, the empty codebase and its checks.
7–15 Jan | Database, sign-in, queue and AI route work. The nine-step frame opens a new study. | Aram's code gets its place in the repository. The independent ChemVitro calculation is frozen.
18–29 Jan | The brief, goals and client files work, the cost model runs on fixed inputs. A week later, thin versions of the other steps let one study pass. | Source data and licences in the cloud, once Nigel approves the cost. Map statistics continue.

The five contracts: the decision (options, goals, limits), an input (value, range, source, guarantor), a model run and its result, a question and its answer, and the table behind a map.

How the two work side by side
Contracts first. After that, a contract changes only when both agree.
Each owns separate parts of the code, so two people never edit the same file by accident.
Each reviews the other: Aram checks the method in Nigel's work, Nigel checks that Aram's fits the app. Merges wait for Nigel's word.
Monday: half an hour to plan. Friday: ChemVitro shown on the development site, as far as it gets.
Aram's system on the Mac stays the reference until AIA gives the same answers.
What can hold us up
Aram's open answers

Twelve method questions plus three on data. The first five are needed before the contracts.

Q-AR3 Q-AR4 Q-AR5 Q-AR9 Q-AR10

Then: Q-CLIENTNUM Q-DATALIC Q-MAPMODELS

New models cannot be tested yet

The 2026 data they are tested on come out from about February 2027, and the Czech and Latvian ones stay locked until at least 1 March. The MVP runs only the models that already passed, and they do not choose a site.

Cloud cost

Moving Aram's data to AWS is priced and shown to Nigel before anything is created.

Work added since the estimate of 16 Dec · 76–124 days
Rough first estimates. Click to open.
Work | Waves | Days
Goals, limits and priorities, with their scoring | 1–3 | 7–11
The map by goals | 4 | 2–3
The parts of the ten methodology additions that no plan covered | 2–5 | 8–12
The editor finished and switched on | 5 | 3–6
The core of the assistant chat on the study's steps | 2–5 | 8–14
Scored comparison: a study without the Model step | 1 | 3–4
Scored comparison: criteria in the brief and the scored table | 2 | 6–9
Scored comparison: the ranking, the weight test and its outline | 3 | 3–4
Scored comparison: a small made-up test case, start to end | 5 | 4–6
New codebase: empty start, checks and its own development site | 1 | 4–7
New codebase: database from zero, sign-in, clients and rights | 1 | 5–9
New codebase: job queue, AI route and budgets cut free | 1 | 4–7
New codebase: client files, base components of the screens | 1 | 5–8
New codebase: Deep Research moved over in pieces | 2 | 8–14
New codebase: map maths | 4 | 1–2
New codebase: report export and the editor | 5 | 5–8

The chat is included because it is on every screen agreed on 28 Dec; whether it is in the MVP is still your call. Q-CHAT
