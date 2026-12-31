<!-- Text of the MVP Map page, version 1798683086-2433, exported 31 Dec 2026. Drawn, not edited. -->

# How a study works > Sociomap  (#sociomapa)

Sociomap of systems

A sociomap turns a table too large to read into one landscape. Things that behave alike stand together, things that differ stand apart, and the height of the ground under each shows how well it serves the question being decided. One look then answers what the table cannot: what kinds there are, which are real alternatives to each other, and which serves the question best. The map supports the recommendation; the client's goals and priorities make it.

How the map is computed now

Since 20 Nov the maps come from the AIA desktop software (AIA SW), which uses the TPA profile method. On 8 Dec the project owner confirmed it: closeness means similar results row by row, level and pattern together. This replaces the earlier rule "the same pattern, even at a different level". The method was checked the same day on tables with a planted answer, and the results are below.

Position

Two options stand close when their results are close on each row: the weighted average gap between their percentiles (TPA profile distance). Level and pattern count together. The layout keeps the order of these distances as faithfully as it can.

Height

The Score: the weighted average percentile over the rows an option has. Higher is better for the question. A missing value is left out, never counted as average.

Scale

Every value becomes a percentile from 0 to 100: against a population norm where one exists, otherwise on the declared range of its scale. Each row is first turned so that higher is better.

Weights

Pairwise comparison of fields (Fuller triangle); equal weights when no comparison was made. They count in both position and height.

Lines

A line joins two options whose results rise and fall together, compared with the others, when the relation passes its test. A line can join two options that stand far apart: same direction of change, different level.

Tests

A structure test against 400 shuffled tables says whether the picture is more than chance; when it fails, read only the heights. Circles show how much a point moves when the rows are drawn again.

Example: where the two rules disagree
Option | Results on 5 rows (0–100) |
A | 90 / 80 / 70 / 40 / 30 | the starting option
B | 55 / 45 / 35 / 5 / 0 | A's shape, 35 lower everywhere
C | 70 / 40 / 90 / 60 / 50 | near A's level, another shape
D | 20 / 60 / 30 / 80 / 70 | the opposite shape
Old rule: the same pattern

A's nearest is B (distance on the map 0,28): "B is the same kind as A, only weaker". C and D stand at 0,70.

Now (TPA): similar results

A's nearest is C (0,45): "C's results are the most like A's". B stands at 0,70, D farthest at 1,00. That B is weaker shows in its height.

Both rules agree on simpler tables: for 100/80/20, 20/80/100, 95/42/11 and 50/40/10 both put the third option nearest the first, then the fourth, the second far away. Computed with both engines on 8 Dec.

Checked on tables with a planted answer (8 Dec)
Planted groups | found as well as the data allow (agreement 0,99–1,00 from 10 indicators) | holds
Structure test on pure noise | false alarms 3–7 %, as intended | holds
Height (Score) | exact to the formula; follows the weights; gaps left out | holds
Pairwise weights | exact on hand-computed cases | holds
Lines on small maps | pure noise draws false lines below about 8 options; fix ordered (a test that keeps each column's values) | fix ordered
Missing values | today filled with the middle value for position and lines; fix ordered: compare two options only on the rows both have, at least 5 shared rows | fix ordered
Maps of 3 options | always drawn as the same triangle; fix ordered: draw from the distances directly | fix ordered
Circles | about two thirds of new draws stay inside, not 90 %: read them as a rough spread | fix ordered

Until the fixes are in: trust relation lines only on maps with 8 or more options, read 3-option maps as a table, and treat maps with many missing values with care. The checks were reviewed independently before they were reported.

What clients ask

The questions behind about twenty AIA client analyses of 2023–2026, reviewed on 13 Nov. Almost every table in them was scored by AIA from public sources; no client handed over a data file.

1
Where do we stand among our competitors?

Contractors, distributors, e-shops, award competitions, websites.

Competitors
Indicator profile
2
Which option should we choose, and in what order?

Countries to expand into, segments to enter, sites, suppliers.

Indicator profile
Futures
3
What drives what?

Market determinants, a firm's own success factors, risks that set each other off.

Influences
4
Which future would hit us hardest?

Disruptive market scenarios, a war, a new regulation.

Futures
Influences
5
How ready are we?

Digital maturity or readiness for AI, by department or category.

Indicator profile
Units
6
How do groups see us?

Brand image by target group, media reputation.

Not in the MVP

Respondent maps are left out, and the past data for this question were simulated.

How to read a map

The example is a fleet decision with invented figures: six options scored on ten indicators. AIA SW computed and drew the map below (8 Dec 2026).

1
2
3
4
5
Structure test p = 0.0025: the grouping is real, not chance. Stability 0.13 (lower is steadier).
Colour = height: how well it serves the question

The height is the Score, the weighted average percentile. Warm is high, cool is low: EL scores 63.7 (red), NK 47.0 (blue). The colours are stretched from this map's lowest to its highest Score, so a strong contrast can be a modest difference; the exact Score is in the table below.

Close = similar results, row by row

EK and EL stand close: on the ten indicators their percentiles differ by 11 points on average (weighted). NK and NL differ by 8.5. Level and pattern count together.

White lines = groups that hold together

A line goes round options whose profiles are alike; a group inside a larger group is more alike still. Here NK and NL form the tightest pair and EXT joins them; EK and EL form a pair and CNG joins them.

Between and far

CNG stands between the diesel and the electric options: 21–27 points from each. EXT is far from the electric pair (42–50 points): it differs on almost every row.

Only distances count

Up, down, left and right mean nothing; a turned or mirrored map is the same map. The ground between the points is drawn smoothly, not measured: read the colour at the points.

Dashed circles (a switch)

How far a point moves when the indicators are drawn again. A rough spread, not a confidence region: in our check about two thirds of new draws stayed inside. See them in Try it below.

When the test fails

Each map prints its structure test. When p is 0.05 or more, the distances cannot be told apart from chance: read only the heights. Relation lines (rise and fall together) are shown in the 3D view and the report, only when tested.

On the competitor and influence maps closeness can be one-sided: B covers A, or A drives B. These maps mark such pairs with an arrow.

One map, many inputs

Every sociomap shows the same two things. Closeness is a relation: on a profile map, similar results row by row; on other inputs, moving together, one covering another, or one driving another. Height is how well a point serves the question: higher is better for our purpose. What a map tells you depends on the table you feed it.

Observed someone recorded the rows
Modelled a model computed the rows
OBSERVED
Indicator profile
Points: options
In our engine
One row
One indicator about every option: a price, a distance, a margin, with its source and weight.
Close means
Their results are close on each indicator: level and pattern together.
Higher means
The option scores better on the weighted indicators.
Check
Engine built. Planted groups recovered 0,98 relative / 1,00 absolute; the same pattern at another level is the nearest pair in 15 of 30 tables relative, 30 of 30 absolute.
AIA used it for
Countries for an expansion, e-shops, websites, a firm's own departments.
EXAMPLE INPUT
rows ↓ · points → | Praha | Brno | Ostrava
Rent, CZK/m² | 185 | 120 | 95
Distance to the D1, km | 2 | 1 | 6
Warehouse wage, CZK/h | 245 | 210 | 190
Keep
Change
Cut
Later
Discuss
+ Note
OBSERVED
Competitors
Points: options
Formula checked, not built
New 13 Nov
One row
The same table as an indicator profile: every competitor scored on every criterion.
Close means
B sits near A when B has what makes A strong: B covers A. It is read from A's side and need not hold the other way.
Higher means
The competitor scores better on the weighted criteria.
Check
AIA's formula reproduces its past competitor maps (6 firms to 0,0005; 13 maps to 0,001). It finds planted kinds less well than the profile (0,87 against 0,99), so it is read for who covers whom, not for kinds.
AIA used it for
Most of AIA's past competitor analyses.
EXAMPLE INPUT
rows ↓ · points → | Firm A | Firm B | Firm C
Service, 1–10 | 8 | 6 | 4
Price, 1–10 | 5 | 7 | 6
Branch network, 1–10 | 9 | 5 | 3

Decided 24 Nov
The weights count inside the coverage, on rows scaled to the real world (SM16). An arrow only where the one-way difference is tested (SM15).

Keep
Change
Cut
Later
Discuss
+ Note
OBSERVED
Influences
Points: factors
Planned
New 13 Nov
One row
One factor, risk or scenario, rated by how strongly it affects each of the others, by named raters on a declared scale.
Close means
The two factors are bound together: each strongly affects the other. An arrow marks a pair where one drives the other much more than back.
Higher means
The factor drives the others more, or carries a higher priority score if the client has one.
Check
Not built. AIA's past maps scaled one rater's matrix to 0–1; it is to be tested on planted structures of drivers.
AIA used it for
Market determinants, risks, SWOT items, scenarios.
EXAMPLE INPUT
rows ↓ · points → | Wages | Permits | Public investment
Wages affect | – | 2 | 6
Permits affect | 3 | – | 8
Public investment affects | 7 | 4 | –

Decided 24 Nov
At least 5 raters, the median per cell, their agreement printed, disputed cells without lines; height is the total influence on the outcome (SM17). An arrow only where the one-way difference is tested (SM15).

Keep
Change
Cut
Later
Discuss
+ Note
OBSERVED
Experts
Points: options
Tested in Nigel's example
One row
One named expert rating every option on one criterion.
Close means
The experts rate the two options alike.
Higher means
The experts rate the option higher on the weighted criteria.
Check
In Nigel's example the planted pairs were the two closest in 1 of 6 maps.
EXAMPLE INPUT
rows ↓ · points → | NK | NL | EK
Novák · price | 7 | 6 | 4
Novák · reliability | 8 | 8 | 6
Dvořák · price | 6 | 6 | 5

Decided 24 Nov
At least 12 experts, below that a table instead of a map (SM13). One steadiness number on every map; the uncertainty circle is a switch, off by default (SM14).

Undecided
The influence map accepts 5 raters, this map needs 12 experts. Is the difference intended? (Q-RATERS)

Keep
Change
Cut
Later
Discuss
+ Note
OBSERVED
Units
Points: indicators
Tested in Nigel's example
One row
One depot, branch, product or customer, measured on every indicator.
Close means
The two indicators rise and fall together across the units.
Higher means
The indicator matters more for the question.
Check
In Nigel's example all 7 planted pairs were drawn, with up to 5 false pairs of 21.
EXAMPLE INPUT
rows ↓ · points → | Cost per km | Late deliveries | Staff turnover
Depot Praha | CZK 31 | 4 % | 12 %
Depot Brno | CZK 28 | 6 % | 15 %
Depot Ostrava | CZK 26 | 9 % | 21 %

Decided 24 Nov
Importance is how much a tested model's forecast gets worse when the indicator is scrambled; with no tested model, a weight a named person states (SM10).

Keep
Change
Cut
Later
Discuss
+ Note
OBSERVED
Months
Points: indicators
Tested in Nigel's example
One row
One month of the firm's figures, trend removed.
Close means
The two figures move together over time.
Higher means
The figure matters more for the question.
Check
Needs 36 months or more; at 24 months 1 of 16 planted pairs were found.
EXAMPLE INPUT
rows ↓ · points → | Sales | Diesel price | Overtime
January | 12,4 mil. | CZK 38.9 | 410 h
February | 11,8 mil. | CZK 39.6 | 385 h
March | 13,1 mil. | CZK 40.2 | 440 h

Decided 24 Nov
A trend declared first, a test against made-up series with the same rhythm, at least 36 months, the false-link rate printed (SM12). Importance as on the units map (SM10).

Keep
Change
Cut
Later
Discuss
+ Note
MODELLED
Futures
Points: options
In our engine
One row
One future the model computed: every option's saving against today.
Close means
The two options do well in the same futures.
Higher means
The option saves more on average.
Check
Fleet example: the planted pairs were the two closest in 6 of 6 maps; order kept at 0,94 and 0,95 under the other assumptions.
EXAMPLE INPUT
rows ↓ · points → | NK | NL | EK
Future A | 6,1 | 4,2 | 11,3
Future B | 7,4 | 5,0 | −2,0
Future C | 6,8 | 4,9 | 9,7

Decided 24 Nov
Checked against the real past of the same figure, else a declared range, else their own spread, flagged; a warning when much narrower or wider (SM11).

Keep
Change
Cut
Later
Discuss
+ Note

The indicator profile and the competitor map hold the same table. The profile asks which options are alike; the competitor map asks which competitor covers which. Both maps can be drawn from one table.

The indicator profile and the units map can hold the same kind of table, read the other way round: in the profile the options are the points, in the units map the indicators are. If the units are the options being decided, their table becomes an indicator profile.

Weights belong to every map. We set a weight for each row (later adapted by machine learning), and each map gets a check of what changes when one weight doubles or halves. Weight settings are no longer a map of their own.

Respondent maps are left out. Which inputs enter the MVP is decided next.

The status on these cards dates from the older engine (11 Nov). AIA SW today maps any table of options × indicators on the percentile scale: an indicator profile, competitors scored as a profile, or units read the other way round; futures enter as modelled maps in its Modelling tab. Experts, months and influences wait for their own tests (SM12, SM13, SM17).

Try it: the fleet example in AIA SW

Click an option on the map to see its Score, its nearest options and its percentile on every indicator. The figures are invented; the map, the Score and the tests are AIA SW's own.

Map
With circles
Bands
EL · Electric, leased

Score
63.7

Nearest: EK (11.1), CNG (21.7) (average gap in percentile points)

Purchase cost ×1.5
45
Running cost per km ×2.0
80
CO2 emissions
95
Range
35
Service network
50
Resale value
35
Flexibility
60
Fuel price risk
80
Subsidies
85
Administration
65
The whole table
Indicator (percentile, higher = better) | Weight | NK | NL | EK | EL | CNG | EXT
Purchase cost | 1.5 | 60 | 75 | 20 | 45 | 55 | 95
Running cost per km | 2.0 | 35 | 30 | 85 | 80 | 60 | 25
CO2 emissions | 1.0 | 15 | 15 | 95 | 95 | 55 | 40
Range | 1.0 | 90 | 90 | 35 | 35 | 60 | 80
Service network | 1.0 | 85 | 85 | 45 | 50 | 40 | 70
Resale value | 1.0 | 60 | 40 | 55 | 35 | 50 | 50
Flexibility | 1.0 | 40 | 60 | 35 | 60 | 40 | 95
Fuel price risk | 1.0 | 30 | 35 | 80 | 80 | 50 | 45
Subsidies | 1.0 | 10 | 10 | 90 | 85 | 50 | 20
Administration | 1.0 | 50 | 70 | 40 | 65 | 45 | 90
Score |  | 47.0 | 50.2 | 58.7 | 63.7 | 51.5 | 59.3

Weights: running cost counts twice, purchase cost one and a half times, the rest once. Option names: NK diesel bought, NL diesel leased, EK electric bought, EL electric leased, CNG bought, EXT external carrier.

What AIA's past maps teach

AIA's past maps put two options close when one contains the other's strengths, on each row's own range, without weights. We ran that formula on the engine's planted tables beside ours.

Check, 30 planted tables each | AIA's past formula | Ours, relative | Ours, absolute
Planted kinds stand together | 0,87 | 0,99 | 1,00
Same pattern at a lower level: its twin is the nearest | 43 % | 77 % | 100 %
Two weights tripled: largest change of a relation | 0 | 0,22 | 0,19
A near-equal row (tax 21,0–21,2 %): largest change of a relation, lower is better | 0,11 | 0,46 | 0,00
Height follows the true weighted score | 0,92 | 0,96 | 0,99

The planted answer defines close as the same pattern, the older engine's definition. Coverage answers a different question, and none of these rows scores it; that is why the competitor map stays as its own input.

These lessons were computed with the older indicator-map engine (11 Nov, relative and absolute scales). The current software places options by profile distance on percentiles (owner, 8 Dec); the lessons about past formulas and weights still hold.

Rules taken from the past files
Each map is stored with the exact table it was drawn from

In five past maps the drawn numbers differ from the data sheet beside them.

No map without its question

Appendices of hundreds of unlabelled maps were drawn from random matrices.

Simulated rows are labelled modelled

Simulated respondents were once reported as a field survey.

Weights act, or the map says they do not

In the past competitor maps the weights were stored but not used.

One person's scores are graded as judgement

Most past tables were scored by one analyst, without the source or certainty kept.

From question to report

The same steps for every input. Each step has a check that must pass before the next one starts.

1
Question and weights

One decision question, the options, and the weights we set, written down before any map.

Recorded before any result

Planned
2
The table

One named table per map. Every row has its source, date, direction and weight; a missing value stays missing. Who scored it, and how sure they are, is kept with it.

The map is stored with its table and a fingerprint of it

Planned
3
Preparation

Fixed before the map is seen: every row turned so that higher is better and turned into percentiles, against a population norm or on the declared range of its scale. Raw values are never overwritten.

Preparation declared first

In the engine
4
Relations and layout

How alike each pair is, then a layout in which alike stands together. Coverage and influence keep both directions; the layout reads each point's own row.

Drawing fidelity printed with the map

In the engine
5
Height

How well each point serves the question: the Score, the weighted average percentile over the rows it has.

Heights also in a table beside the map

In the engine
6
Test

Is the picture real? Against shuffled tables, on test data with a sealed answer, and under other assumptions.

A failed test is printed as it is; then only heights are read

In the engine
7
Report

What the map cannot show: the state of the world from Deep Research, what one doubled weight would change, and the limits.

Claims only what the map may say

Planned
Where we are
Decided
Close means similar results, row by row: level and pattern together (TPA profile distance; owner, 8 Dec, replaces "the same pattern, even at a different level").
Height means how well a point serves the question: higher is better for our purpose.
Two more inputs: competitors, the coverage maps AIA has made for competitors, and influences, rated influences between factors. On these two a relation can be one-sided.
Every value becomes a percentile: against a population norm where one exists, otherwise on the declared range of its scale.
Weights count in both the position (profile distance) and the height (Score).
Weights are set by us; machine learning adapts them later.
Height is the Score: the weighted average percentile over the rows an option has; a missing value is left out.
Pairwise weights by the Fuller triangle over fields; equal weights when no comparison was made.
An average option is placed by the layout like any other; there is no hollow marker.
Respondent maps are left out.
Importance of an indicator: how much a tested model's forecast gets worse when it is scrambled.
Futures are checked against the real past of the same figure.
Months: a trend declared first, at least 36 months, the false-link rate printed.
Each input's minimum rows come from its planted-answer test; starting at 36 months and 12 experts.
Lines only for tested relations; a steadiness number on every map; the uncertainty circle is a switch, off by default.
One-sided relations: layout from both directions, an arrow only for a tested one-way difference.
Competitors: the weights count inside the coverage.
Influences: at least 5 raters, their agreement printed, disputed cells without lines.
Each input waits for the methodologist's approval after its own test.
Open
Which inputs enter the MVP.
Who builds the test dataset, and when.
The influence map needs 5 raters, the expert map 12 experts: is that intended?
The test dataset, with its answer sealed first

Built from real places and public figures where they exist. Which option is right, under which weights and why, is written down and sealed before any map is made. Each trap has an expected effect on the map.

Double counting
Two rows that measure the same thing, such as fuel price and transport cost.
A misleading leader
Best on paper, fails on one hidden indicator.
An outlier
One extreme value that stretches the scale.
A wrong direction
A row where lower is better but it is read as if higher were better.
Real-world mess
Missing and stale values, two official numbers that disagree, mixed currencies, weights that contradict the stated goal, a world event the research should find.
The map never claims…
The recommendation: the client's goals and priorities make it; the map supports it.
That two close options win together, or that one can stand in for the other in operations.
Distances when the map's test failed: then only the heights are read.
A cause; a distance as the size of an effect; the ground between points as an estimate.
That a pair without a line is unrelated: the test may only have lacked rows.
On a coverage map, that B covering A means A covers B.
The methodologist's questions (13)
Q1
Removing false alarms (months)
SYS6

With many pairs of monthly series, some links appear by luck. Which correction removes them?

a · Benjamini–Hochberg
★
b · Benjamini–Yekutieli
c · FDR calibrated by block resampling
d · Cai & Liu bootstrap test
something else

We recommend: (b): the lifecycle page's months chapter uses it beside 1 000 surrogates. (a) has no guarantee for these tests. Decided on 24 Nov (SM12).

Keep
Change
Cut
Later
Discuss
+ Note
Q2
Growing numbers
SYS2

KPIs that grow over time look linked just because both grow. What do we map?

★
a · remove a trend declared first
b · differences
c · show both
something else

We recommend: (a), written down before results; in the example every growing series otherwise correlated with every other. Decided on 24 Nov (SM12).

Keep
Change
Cut
Later
Discuss
+ Note
Q3
Counting independent months
SYS5

How do we count truly independent months when they follow each other?

a · Bartlett / Bayley–Hammersley
★
b · Pyper & Peterman (modified)
something else

We recommend: (b), printed beside every pair (e.g. 34,6 of 36 months). Decided on 24 Nov (SM12).

Keep
Change
Cut
Later
Discuss
+ Note
Q4
How many months at least?
SYS7

At 24 months the example's test found 1 of 16 planted pairs; at 36 and 60 it found them under low inertia.

★
a · 36 months minimum
b · 48 months minimum
★
c · below the minimum, describe only, no map
something else

We recommend: (a) with (c): print the minimum on the map and refuse a shorter series by name. Decided on 24 Nov (SM12).

Keep
Change
Cut
Later
Discuss
+ Note
Q5
Fake “no link” series
SYS4

How do we make series that behave like the real ones but have no real link?

a · phase randomisation
★
b · IAAFT
c · block permutation
something else

We recommend: (b), 1 000 per series after removing the trend; their autocorrelation checked against the original. Decided on 24 Nov (SM12).

Keep
Change
Cut
Later
Discuss
+ Note
Q6
Measuring “move together”
SYS3

Which number measures how two objects move together?

★
a · baseline-corrected r̃ after the row mean (futures, weights, experts)
★
b · correlation of standardised columns (units, months)
c · Spearman
something else

We recommend: (a) and (b), each fixed for its map input before results are seen.

Keep
Change
Cut
Later
Discuss
+ Note
Q7
When do we trust a map input?
SYS1 · SYS11

What must it score on data with a planted answer before we trust it?

planted groups found
false pairs in a no-relation world
stability of the layout
something else

We recommend: All three, each at a rate declared in advance. In the example the units map drew 12 false pairs of 126 (10 %), where about one per run was expected. So the rate must be stated before the register entry.

Keep
Change
Cut
Later
Discuss
+ Note
Q8
Today's value of future money
CM7 · CR7

Which interest rate turns future money into today's money when the futures are simulated?

a · risk-free on simulated flows
b · risk-adjusted rate
c · the client's WACC
something else

We recommend: One rate per study for all options; show how the verdict changes at other rates; never lowered because the model is simulated.

Keep
Change
Cut
Later
Discuss
+ Note
Q9
From low/likely/high to a curve
CR3

How do we turn a person's low, likely and high into a distribution?

a · PERT throughout
★
b · fit beta or lognormal where data exist
★
c · mixture when experts disagree
something else

We recommend: (b) where data exist and (c) whenever people disagree.

Keep
Change
Cut
Later
Discuss
+ Note
Q10
Was the forecast any good?
CR5

How do we score a forecast against what really happened?

a · held-out MAE
★
b · MASE
c · RMSSE (M5)
something else

We recommend: (b), scaled by the seasonal naive forecast; never MAPE where zeros occur.

Keep
Change
Cut
Later
Discuss
+ Note
Q11
What height means for units and months
CS4

On these maps the objects are indicators, not options, so a mean result has no meaning.

a · the mean of the standardised indicator
b · no height, layout only
c · a business measure declared per study
something else

We recommend: Decided on 12 Nov: height is how much the indicator matters for the question. Measured since 24 Nov as how much a tested model's forecast gets worse when the indicator is scrambled (SM10).

Keep
Change
Cut
Later
Discuss
+ Note
Q12
How firm must the futures map be?
SYS7

The futures map passes when every two of its three maps agree at Spearman ≥ 0,8. The example's weakest agreement was 0,846.

★
a · 0,8 across three assumptions and a new sample
b · 0,9
c · set per study
something else

We recommend: (a), the methodology's default; print the weakest agreement, not just the verdict.

Keep
Change
Cut
Later
Discuss
+ Note
Q13
How many experts at least?
SYS10 · EX1

The expert map missed the planted answer in 3 of 4 runs with 4 or 7 experts and found it 2 of 2 times with 12.

a · at least 7
★
b · at least 12
★
c · below the minimum, a table instead of a map
something else

We recommend: (b) with (c); 12 decided on 24 Nov as the starting minimum (SM13).

Keep
Change
Cut
Later
Discuss
+ Note
Where this tab comes from. Since 20 Nov the maps are computed by the AIA desktop software (AIA SW) with the TPA profile method; the demo and the lessons below were made with the older indicator-map engine (11 Nov), built on the signed-off methodology; the example rows come from Nigel's Sociomap Lifecycles page. The questions, the two new inputs and the lessons come from AIA's client analyses of 2023–2026 (reviewed 13 Nov). The plan chunks (SYS0–SYS12) and M-8 in the master plan still use the 2 Nov wording.
