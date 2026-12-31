<!-- Text of the MVP Map page, version 1798640277-3688, exported 30 Dec 2026. Drawn, not edited. -->

# Decisions and open points > Decisions and open points  (#decisions)

Decisions and open questions

Answer a question by picking an option or by writing your own answer; ★ marks what we propose. Each answer is saved for everyone who opens this page and goes into Session notes, ready to be recorded in the plan files. A decision already made can be confirmed or reopened.

Open questions
56
Decided
71
For you
20 of 25 answered
For Aram
0 of 17 answered
From the coordinator
9 of 14 answered
To answer27
Needs a conversation0
Answered29
All56
All steps
Whole MVP4
Zadání4
Data4
Rešerše
Předpoklady1
Model2
Výsledky4
Sociomap5
Osnova reportu1
Report2
Q-GROUND
Whole MVP
for you
To answer
What does starting from the ground up mean for the code?

Proposed: a new, clean study inside the repository we have. Sign-in, client files, Deep Research, the AI route, the job queue and the report export are taken over; the survey code stays apart and is archived after the MVP is accepted. A new repository would mean rebuilding all of that first.

Show the background

Pick one.

A new study inside the existing repository
★ Proposed
A new, empty repository
Rework the current app in place
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-CHAT
Whole MVP
for you
To answer
Is the assistant chat on every step part of the MVP?

The screens of 28 Dec work with AI through one chat on every step. The MVP line has most of it as optional or later. Proposed: the core chat goes in (it reads the step, answers, and proposes a change you accept or undo), about 8 to 14 build days; the extras follow after the MVP.

Show the background

Pick one.

The core chat in the MVP, the extras after
★ Proposed
All of it after the MVP
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Where Aram's method differs from the old one

12 points on the model, the map, the data and the statistics. Each shows the old method on the left and Aram's on the right. ★ is a suggestion for Aram to confirm or change, not a decision. All numbers in the pictures are invented.

Q-AR1
Sociomap
for Aram
To answer
When do two points on the map stand close together?

Agreed on 14 Dec: Aram's rule replaces the old one. Some texts still state the old rule: decision SM1, the Sociomap step description and the presentation.

Old method
100
0
C
A
B
A and B: close (same shape)

Close = the same pattern, even at a different level. A and B rise and fall together, so they stand side by side, although B is about 34 points lower.

Aram's method
100
0
B
A
C
A and C: close (gap 24, not 34)

Close = similar results row by row, so level and pattern count together. Average gap A to C is 24 points, A to B is 34. So A stands next to C.

Why it matters: On the old map a strong and a weak option can look like twins. For choosing an option, the level matters.

Pick one.

Rewrite the remaining texts to Aram's rule
★ Proposed
Keep both rules, each map names its own
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR2
Sociomap
for Aram
To answer
What does the height of a point mean?

The texts use several meanings of height, so two maps of one study can show different peaks.

Old method
Goal score
Saving
Importance
Three maps, three meanings

The meaning changes with the map: score by the client's goals, average saving on the futures map, importance on maps of indicators.

Aram's method
A
B
C
60
0
People reached (thousands)
B leads the results and is the peak

The value the question asks about, for example people reached. In tables with many indicators: the weighted average percentile. The map prints which one it is.

Why it matters: The highest point should be the option that leads the results. Then the map and the results cannot contradict each other.

Pick one.

One rule for maps of options: height = the number that decides the study, with its unit; where lower is better, the height is reversed. Maps of indicators keep importance (SM10)
★ Proposed
Old way: each map has its own height
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR3
Zadání
for Aram
To answer
What picks the winner: several client goals, or one measured result?

Decision D-GOALS (28 Dec) uses goals locked before the first result. Aram's comparison uses one measure.

Old method
A
67
B
76
C
60
Profit 50 %
Speed 30 %
Low risk 20 %
Winner: B

Several goals, each with a weight, locked before any result is seen. The option with the best weighted score wins.

Aram's method
A
90
B
75
C
50
Profit only (0–100)
Winner: A

One measure, for example profit. The option with the best middle value (median) over the simulated futures leads. The measure can still be changed later.

Why it matters: The same data can give two winners. Locking first stops anyone from choosing the measure to fit the result. One measure is simply one goal with weight 100 %.

Pick one.

Goals locked first; one measure is allowed as the simple case
★ Proposed
Always several goals
Always one measure
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR4
Zadání
for Aram
To answer
Who sets the weights?

Decision SM7 still says “Weights are set by us”. The goals method takes them from the client.

Old method
Client picks in each pair
Profit
Speed
Profit
Low risk
Speed
Low risk
Profit
50 %
Speed
33 %
Low risk
17 %

The client compares goals two at a time: which matters more? A fixed method (Fuller triangle, Saaty scale) turns the answers into weights.

Aram's method
We set each indicator
Purchasing power
2×
Population
1×
Shops nearby
1×
Transport
1×
1× = equal weight

We set the weights of the indicators in the table, by comparing them in pairs ourselves. Without a comparison, all weights are equal.

Why it matters: These are two different weights. What matters is the client's choice. Which indicators measure it, and how well, is a question of method.

Pick one.

Split: the client weights the goals, we weight the indicators under each goal; both are locked before results
★ Proposed
The client weights everything
We weight everything
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR5
Výsledky
for Aram
To answer
When are two options tied, and what may the report say then?

Belongs to Q-TIE. The 2 points in the presentation are marked there as an example only.

Old method
2 points
64
66
68
70
72
A
B
C
A and B: tie. C: worse

Tie = the scores differ by less than 2 points of 100. The limit is the same whether the inputs are certain or very uncertain. The Q-TIE proposal also counts options the futures leave unsettled.

Aram's method
Behind A in … % of futures
B
62 %
C
94 %
90 %
B: not separated. C: clearly worse

An option is called clearly worse only when it is behind the leader in at least 90 % of simulated futures. Ahead in fewer than two thirds: not separated. In between: behind, but not clearly.

Why it matters: A small gap can be steady, and a large gap can be noise; the futures show which. Weak point of the 90 % rule: it ignores how big the gap is, so the gap must be printed beside it.

Pick one.

The futures decide (90 % and two thirds), the gap is printed beside them; tied options get no recommendation, only what would settle it
★ Proposed
The 2-point limit
Both must hold: at least 2 points and 90 % of futures
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR6
Výsledky
for Aram
To answer
What may a model show before it has passed its test?

Decision D-NOMODEL allows a rank or a direction. Aram's draft models show full numbers, for internal use only.

Old method
1.
B
2.
A
3.
C
Untested estimate: order only

Only a rank or a direction, labelled as an untested estimate, until the one test on data the model has never seen.

Aram's method
Best in … % of futures
B
58 %
A
31 %
C
11 %
DRAFT, internal
C overtakes if the price falls 12 %

Full output at once: share of futures, typical values and what would change the winner. The result is marked as an internal draft.

Why it matters: Inside the team, numbers help to find mistakes sooner. For a client, an untested number looks more certain than it is.

Pick one.

Inside: full numbers marked as draft. Client: only tested models
★ Proposed
Rank or direction only, also inside
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR7
Report
for Aram
To answer
How do we word a share of simulated futures?

The number is the same. Only the sentence around it differs, but the client may read it as a real chance.

Old method
75 %
of futures
Sounds like a real chance

“Wins in 75 % of futures.” Without the word “simulated” it can read as a real chance that this option is right.

Aram's method
each dot = one simulated future
Best in 75 of 100

“Best in 75 of 100 simulated futures.” A fixed note adds that this is not the chance of being right and does not cover errors in the model or its inputs.

Why it matters: The futures come from our own assumptions. If an assumption is wrong, all of them are wrong together, and a bare percentage hides that.

Pick one.

Always “best in X of 100 simulated futures”, with the fixed note
★ Proposed
“Wins in X % of futures”, as the page has it now
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR8
Výsledky
for Aram
To answer
Does every result show how often the method was right in the past?

Aram's result page has a fixed place for this record. The old results page has none for the study model.

Old method
B is best
in 58 % of 20 000 futures
Was it ever right before?
The page does not say

The result of 20 000 futures is shown alone. Repeating the calculation gives the same numbers, which proves it is stable, not that it is right.

Aram's method
B is best
in 58 % of simulated futures
Same method on 10 earlier years
Right in 7 of 10

Beside the result stands the past record: how often the method picked the best option when run on earlier years. If there is none, the page says “no record”.

Why it matters: More simulated futures do not make wrong assumptions right. Only a comparison with what really happened can show that.

Pick one.

Always: the past record, or the words “no record”
★ Proposed
Only where a registered model answered
No record on the page
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR9
Data
for Aram
To answer
What happens to a number nobody has confirmed yet?

It concerns numbers found on the web or typed by hand whose source text does not contain them word for word.

Old method
Price
Customers
A
120
4 200
B
135
C
110
3 900
Left out until confirmed

No literal quote, no entry: the number does not go into the model. The cell stays empty until a source or a named person stands behind it.

Aram's method
Price
Customers
A
120
4 200
B
135
5 100
?
C
110
3 900
Kept, marked, wider range

The number stays in the table with a mark “not confirmed” and can be used. The new range rules (Q-AR10) then give it a wider range in the calculation.

Why it matters: An empty cell hides that something was found. But an unconfirmed number can be simply wrong, and a wider range does not repair that.

Pick one.

Split: the simulated futures use confirmed numbers only; the map may show unconfirmed ones, marked
★ Proposed
Old rule everywhere: no quote, no entry
Aram's rule everywhere: marked, with a wider range
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR10
Předpoklady
for Aram
To answer
Where does the range of an uncertain input come from?

Every simulated future draws each input from a range. The two methods get that range differently. Aram's rules are built and reviewed, not yet part of the app.

Old method
80
low
100
likely
150
high
One person's three numbers

A named person gives low, likely and high for each input. A curve (PERT) is drawn through them. If experts disagree, their curves are mixed.

Aram's method
Each rule widens the range
own error
+ older number
+ other area
+ not confirmed
100

Fixed rules set the range from what is known about the number: its margin of error, sample size, age, place, and whether it is confirmed.

Why it matters: Rules are quick and the same for every input, but their sizes are our choice. People know more about a special case, yet nobody can judge a hundred inputs well.

Pick one.

Rules for every input; a named person for the 3 to 5 inputs that move the result most
★ Proposed
A named person for every input
Rules only
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR11
Data
for Aram
To answer
May a study use numbers from 2026?

Aram's models keep 2026 aside to test themselves on it. A client study wants today's prices. The comparison model is not yet part of the app.

Old method
2023
2024
2025
2026
Oct 2026
Data used until today

The newest figure is used, for example a price from October 2026. The study answers with today's situation.

Aram's method
locked
2023
2024
2025
2026
31. 12. 2025
Data used until the end of 2025

Nothing after 31 Dec 2025 goes in. The comparison model refuses a 2026 number, so that 2026 stays unread for the one test.

Why it matters: The test is spoiled only if the model sees the 2026 outcomes it will be tested on. A public price is not such an outcome, unless the model forecasts that very price.

Pick one.

Split: public 2026 prices may enter a client study; the outcomes kept for the test stay locked
★ Proposed
Everything up to today may enter
Nothing from 2026 until the tests are done
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-AR12
Model
for Aram
To answer
How do we compute an investment that pays back over years?

Here the gap is on Aram's side: the quick comparison model has no time in it. Decision W17 already plans a cash-flow model. The comparison model is not yet part of the app.

Old method
−100
+20
+30
+40
+40
+40
1
2
3
4
5
years
Paid back in year 4
Money year by year

A cash-flow model: money out and in for every year, delays, and later money worth less than money today (NPV). It also gives the payback time.

Aram's method
One sum, no time
170
income
100
cost
+70
result
−
=
Paid back when? Not known

One formula for one number, with plus, minus, times and divide only. Quick and easy to check, but it does not know when the money comes.

Why it matters: For “where do we reach the most people” one formula is enough. For building a plant it is not: the same total can pay back in 3 years or in 10.

Pick one.

By question: cash-flow model for investments, one formula for simple comparisons; same futures and same tie rule in both
★ Proposed
Cash-flow model for everything
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-ARAMTIME
Whole MVP
for Aram
To answer
How much time does Aram have, and is the split right?

Proposed: Aram owns the maps, the prediction models, their database and the independent check of the cost model, about 87 to 137 build days. To finish by 3 March that is 2 to 3 build sessions a day from 4 January. If there is less time, the new-model pipeline (12 to 18 days) moves after the MVP first.

Show the background

Pick one.

The split and the time fit
★ Proposed
The split fits, the time is less
Split it differently
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-RATERS
Sociomap
for Aram
To answer
Vlivy needs 5 raters, the expert map 12 experts: is that intended?

Decided on 24 Nov: Vlivy needs at least 5 raters (SM17), the expert map at least 12 experts (SM13). Both are people scoring on a declared scale, so the difference may be an oversight. A small point for Aram and the methodologist.

Your answer
Needs a conversation
Pick an option or write an answer.
Q-RESOUT
Osnova reportu
for you
To answer
What does a model result hand to the outline? A proposal

Proposed (written into research-findings-stage FND16): per option, the rule's verdict with each condition's pass, fail or unknown, the middle result with the range that holds 90 % of the futures, the chance of beating the reference option, and which comparisons stay unsettled. A chart or table from Výsledky becomes a point linked to the same run. When the run goes stale, its points are marked stale and their stop reopens; a new run's result is offered as a replacement, never swapped in.

Show the background

Pick one.

As proposed
★ Proposed
Change it: I write below how
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-CLIENTNUM
Data
for Aram
To answer
The rule that admits the client's numbers

AIA refuses every number from the client's data until the methodologist writes the first version of the admission rule in Metodika. The work has no build slot in the scope record's weekly plan.

Your answer
Needs a conversation
Pick an option or write an answer.
Q-TIE
Zadání
for you
To answer
How is a tie between options treated? A proposal

Proposed (written into decision-brief DB3b): two options are tied when the futures leave their comparison unsettled, or their difference is smaller than the resolution the rule declares. A tie gives no recommendation between the tied options: the verdict reads undecided between A and B, every other option is still judged, and the enquiries that would settle it are listed. One tie-break, such as the lower initial capital, may be declared before the rule is frozen, never after a result is seen.

Show the background

Pick one.

As proposed
★ Proposed
Change it: I write below how
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-QAANNEX
Report
for you
To answer
What goes into the report's quality annex? A proposal

Proposed (written into research-findings-stage FND18): nine parts, each generated from stored records, never typed: the state of the inputs, each method and its approval, the known-answer tests, how many futures each decisive comparison took, reproducibility, the map tests, the warnings raised before approval and how each was settled, the review's findings, and what would change the verdict.

Show the background

Pick one.

As proposed
★ Proposed
Change it: I write below how
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-DATALIC
Model
for Aram
To answer
Are the public data licences behind the models cleared for a client product?

Client reports start with the production release that follows the MVP (Q-END). Aram's models learn from public and register data: EU statistics, the World Bank, ILO, US BLS and company and insolvency registers. His system map of 7 Dec says no licence is confirmed for a real run yet, and the ILO and BLS terms are not read. A model whose sources are not cleared for commercial use cannot answer in a client report. Proposed: before the release, every source behind a model the MVP uses has its licence confirmed and recorded, and a model with an unconfirmed source stays internal.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-MAPMODELS
Sociomap
for Aram
To answer
Where do the 2D-map models live?

Since 7 Dec research brings the client context into the models that place options on the 2D map. Aram's system map of 7 Dec does not show these models: it covers the question layer and the prediction models only, and his branch of 24 Nov holds the map statistics, not these models. Proposed: Aram says where they are, what they take as input and when they come into the repo, so they can be drawn on the Sociomap step.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-QFORM
Zadání
raised by the coordinator
To answer
Two question forms: which one wins?

Aram's Questions tab turns a typed question into a checked record; AIA's Zadání writes down the decision, its options and its rule. Proposed: one form, AIA's Zadání. It also writes Aram's question record, and his matcher and his optional AI draft run inside it, the AI draft through AIA's controlled route for AI calls. A person still confirms every field.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-DATAMOVE
Data
raised by the coordinator
To answer
How do about 166 GB of Aram's data get into AIA's cloud?

Today the source databases, raw downloads, the master database and the 2026 hold-out sit on Aram's computer. Proposed: they move to AIA's cloud in the EU. Raw files and source databases go to locked file storage with their fingerprints checked; the master database is rebuilt there by its own builder; the 2026 hold-out sits in a separate store that only the test step can open, with every read recorded. Public sources are downloaded again in the cloud where the licence allows, so their origin stays on record. First only what the registered models use (about 100 GB); the rest when a model needs it. Coding sessions never see the data, as in Aram's rule.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-GRADEMAP
Výsledky
raised by the coordinator
To answer
How do Aram's answer labels fit AIA's six grades?

Aram's answers say tested, estimate untested, or no data. AIA gives every number one of six grades. Proposed, with no seventh grade: a tested answer is Estimated, marked tested, with the model and its test named; an untested estimate is Estimated, marked untested, direction or rank only and internal; no data gives no number and starts research and a new-model request; a firm fact from the master database is Public source, with its source and the date it became public. Aram's AI draft of a question never produces a number.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-SYS13
Sociomap
raised by the coordinator
To answer
One plan id, SYS13, names two different pieces of work

The scope record of 9 Nov uses SYS13 for the weight-settings map, which is not yet in a plan file. Aram's branch of 24 Nov uses SYS13 for the height of indicators, already built there. Proposed: Aram's work keeps the id, and the weight-settings work gets a new one when the plan file is updated.

Show the background

Pick one.

Agree with the proposal
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
Q-BUILDSLOT
Whole MVP
raised by the coordinator
To answer
Needed work with no place in the waves: done on 7 Dec

Every needed card now has its work in a plan file and in a wave (version of 7 Dec on the Build order tab): the scope record's work items, the readiness checks, typed public values and research on every study (estimated at 14 to 22 days). The plan changes wait for your word to be committed as one draft pull request.

Show the background

Pick one.

Close it: every needed card has its place
★ Proposed
Something else: write it below
In your own words (optional)
Needs a conversation
Pick an option or write an answer.
