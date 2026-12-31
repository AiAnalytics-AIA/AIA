<!-- Text of the MVP Map page, version 1798666181-f0ef, exported 31 Dec 2026. Drawn, not edited. -->

# How a study works > Methods & ML  (#ml)

Statistical methods and machine learning in the study

Where a statistical method helps the nine steps: what goes in, what happens, what comes out, and what it adds to the report. Six methods are in the MVP. Each is fixed before the results are seen and none of them learns from outcomes. Methods that do learn come after the MVP (decided on 11 Nov); an example is weights adjusted after a decision proved wrong. They are listed at the end of this tab. All numbers are the fictional Velis case.

On this tab
Methods of the map
New
Is the table right?
New
Weights: a method before machine learning
New
Before machine learning can start
New
After the MVP: machine learning
Code computes

Built in AIA on numpy and scipy. No language model computes a number; AIVyzkumnik may only suggest.

Fixed before results

Every setting is chosen before the data is seen, and registered in Metodika by A. Bahbouh.

Graded “odhad”

Labelled until registered. Same inputs and seed give the same bytes.

Nothing leaves AIA

No client data to BigML or any ML service. Its rows are Class A, its summaries Class B.

Where each method sits
1
Zadání
none
2
Data
3. Is the forecast better than “same as last year”?
5. Is anything in the data odd?
Lost orders after a late delivery
Price elasticity
Delivery-time percentiles
Odd invoice rows
What a change caused
3
Rešerše
none
4
Předpoklady
2. Which input moves the answer most?
3. Is the forecast better than “same as last year”?
4. How wide should the range be?
5
Model
4. How wide should the range be?
6
Výsledky
1. When does each option win?
2. Which input moves the answer most?
6. Do two options lose together?
What is picked together
7
Sociomap
1. When does each option win?
6. Do two options lose together?
Weights learned from outcomes
Weights raised after a shock
Customer or SKU groups
8
Osnova reportu
1. When does each option win?
2. Which input moves the answer most?
3. Is the forecast better than “same as last year”?
4. How wide should the range be?
5. Is anything in the data odd?
6. Do two options lose together?
9
Report
1. When does each option win?
1 · VÝSLEDKY → SOCIOMAP, OSNOVA REPORTU, REPORT
MVP
wins in 81 %
Czech wage growth, % a year (2 → 8)
surcharge Kč
5.2
11

Each dot is one future. Filled: the Polish 3PL with express wins. The dashed box is what PRIM finds.

When does each option win?
Scenario discovery · PRIM, with a CART tree as a check

It reads the model's 20,000 futures and finds the two or three conditions under which an option wins. A cloud of simulations becomes one sentence a board can check.

VELIS

The Polish 3PL with express wins in 42 % of futures. When Czech wage growth is at least 5.2 % and the Polish freight surcharge at most 11 Kč per order, it wins in 81 % of them. Those two numbers are what Velis watches after deciding.

IN
The 20,000 futures from Model, every input as drawn
Which option won in each future, by the Zadání rule
WHAT IT DOES
Mark the futures where the option wins
Trim the edge that removes the most losing futures, a little at a time
Stop at a fixed minimum box size, at most 3 conditions
Check the box on the other half of the futures
OUT
A box: 2–3 conditions in plain numbers
Density: how often the option wins inside it
Coverage: how many of its wins the box holds
INTO THE REPORT
Osnova reportu: the point “When the recommendation holds”, with its table, linked to the run and the method
Report: the conditions become “what to watch after deciding”
Sociomap: explains why two options sit together
GRADE
odhad (it reads Monte Carlo futures)
BUILT
In AIA, numpy. A new chunk beside cost-model-study#CR4. Not in BigML.
FOR ARAM
Trim step, minimum box size, maximum conditions and the held-out check: all fixed before results?

Risk: It describes the model, not the market. Printed as “in this model”.

Keep
Change
Cut
Later
Discuss
+ Note
2 · VÝSLEDKY → PŘEDPOKLADY, OSNOVA REPORTU
MVP
Diesel price
58 %
Parcel volume
21 %
Polish rent
9 %
Wage growth
7 %
Other 8 inputs
5 %

Share of the spread in “Polish 3PL minus Czech 3PL, 5-year cost”.

Which input moves the answer most?
Variance-based sensitivity · Sobol (Jansen), PRCC when inputs move together

It splits the spread of a result between the inputs that cause it, so everyone can see which guess matters and which hardly does.

VELIS

Diesel price explains 58 % of the spread in the cost difference between the Polish and the Czech 3PL; parcel volume 21 %. Velis's COO is asked to firm up those two ranges first, not the other ten.

IN
The model and every input's range from Předpoklady
Which inputs move together (the Souvislosti table)
WHAT IT DOES
Re-run the model with one input changed at a time, many thousands of times
Measure how much of the result's spread each input causes, alone and with others
If inputs move together, use rank correlation instead
OUT
A bar per input: its share of the spread, with an interval
The 2–3 inputs worth measuring better
INTO THE REPORT
Osnova reportu: the chart “What matters most”, beside the tornado
Feeds the value of information in Kč (CR6)
Report: the method appendix names the method and its version
GRADE
odhad, with bootstrap intervals
BUILT
In AIA, numpy. Already planned: cost-model-study#CR4.
FOR ARAM
With inputs that move together (W13): rank correlation (PRCC) or Shapley effects?

Risk: A share of spread in the model is not importance in the world. A small share can still matter in the tails.

Keep
Change
Cut
Later
Discuss
+ Note
3 · DATA → PŘEDPOKLADY, OSNOVA REPORTU
MVP
today
forecast
MASE 0.82 vs 1.00 → used

Monthly orders: 30 months of history, 12 months forecast with its 90 % range.

Is the forecast better than “same as last year”?
Forecast baselines and ETS (Holt-Winters), scored by MASE

It forecasts a series such as monthly orders, then tests itself on the past: if it cannot beat the simple rule “same month last year”, it is not used, and the page says so.

VELIS

30 months of orders. The seasonal forecast scores 0.82 against “same month last year” (1.00) over 6 test points in the past, so it is used for next year's volume.

IN
24–36 months of one series from the client's data, under its contract
WHAT IT DOES
Fit the simple rules: last value, same month last year, trend
Fit a seasonal forecast (ETS)
Pretend it is an earlier month, forecast, compare with what happened; repeat
Keep the forecast only if it beats the seasonal rule
OUT
Next 12 months with their range
The score (MASE) and how many test points it rests on
Its past errors, for the next card
INTO THE REPORT
Osnova reportu: the volume chart with its test, linked to the data file
Report: the method appendix states the score and the test points
A forecast that failed is reported as not used
GRADE
odhad
BUILT
In AIA, numpy and scipy. Already planned: cost-model-study#CR5, with MAE replaced by MASE (ADR 0046 decision 10).
FOR ARAM
Your question 10: is “MASE below 1” enough? The minimum number of test points?

Risk: Six test points is a thin test. Breaks (a new carrier, a Black Friday) are not in the past.

Keep
Change
Cut
Later
Discuss
+ Note
4 · PŘEDPOKLADY → MODEL, OSNOVA REPORTU
MVP
−7 %
+9 %
past forecast error
orders: 412–486 thousand (90 %)

Past forecast errors; the shaded middle 90 % becomes the input's range.

How wide should the range be?
Empirical (conformal-style) intervals from backtest errors

It sets an input's low and high from how wrong the forecast actually was in the past, instead of from a guess or a textbook bell curve.

VELIS

Next year's orders: 412 to 486 thousand (90 %), because the forecast was off by up to −7 % and +9 % in its past tests. That range goes straight into Předpoklady.

IN
The forecast's past errors from the card before
WHAT IT DOES
Sort the errors
Read the 5th and 95th percentiles
Apply them to the new forecast
Too few errors: fall back to the guarantor's range
OUT
The input's range on Předpoklady, with its source “forecast errors”
The number of errors it rests on
INTO THE REPORT
Osnova reportu: the assumptions table shows the range and why it is that wide
Every headline downstream (median and 90 % interval) inherits it
GRADE
odhad
BUILT
In AIA, part of CR5, feeding the Monte Carlo (CR3).
FOR ARAM
From how many past errors do we trust the range, and how does it widen with the horizon?

Risk: Months are not interchangeable, so the 90 % is a calibration, not a guarantee. Call it that.

Keep
Change
Cut
Later
Discuss
+ Note
5 · DATA → OSNOVA REPORTU
MVP
threshold
Nov 2025: 3.4× median
Researcher: “Black Friday, keep”

Monthly returns; the dashed line is the threshold.

Is anything in the data odd?
Robust outlier flags · MAD, Hampel, seasonal residuals

It flags values far from the usual, using the median so one extreme month cannot hide another. It only flags; a person decides.

VELIS

Returns in November 2025 were 3.4 times the median month. Flagged. The researcher marks it “Black Friday, keep” and the note stays with the number.

IN
The client's monthly KPIs and rows, under the data contract
WHAT IT DOES
Take out the seasonal pattern
Measure each value's distance from the median, in robust units
Flag anything beyond a fixed threshold
A person keeps or excludes it, with a reason
OUT
A list of flagged values with the reason each was kept or excluded
Nothing removed silently
INTO THE REPORT
Report: the data quality appendix lists every flag and decision
Numbers that used an excluded value say so in their source link
GRADE
a flag on z dat klienta numbers, not a number of its own
BUILT
In AIA, a few dozen lines. Part of the quality report (client-data-in-analysis#2a, cost-model-study#CR1).
FOR ARAM
The threshold, who may exclude, and is an exclusion recorded in the approval ledger?

Risk: Excluding inconvenient points. Hence: a person decides, with a reason on record.

Keep
Change
Cut
Later
Discuss
+ Note
6 · SOCIOMAP → VÝSLEDKY, OSNOVA REPORTU
MVP
Own wh.
Own + auto
Polish 3PL
PL + express
Hybrid
Czech 3PL
CZ fixed
hedge

Options joined low in the tree win in the same futures.

Do two options lose together?
The joint-loss table beside the futures map · optional clustering of shared losses

For every pair of options it counts, over the futures, how often both lose against today. The map can't answer this: it removes each row's mean, and with it the shared level that a joint loss is made of. The table can.

VELIS

The two own-warehouse options win in the same futures, and so do the two Polish options. The fixed-price Czech 3PL stands apart: when the Polish 3PL with express loses, it tends to win, so it is the insurance if the pilot fails.

IN
The 20,000 futures, and which option won or lost in each
WHAT IT DOES
For each pair: how often they win together, and how often one wins when the other loses
Join the most alike options first, step by step
OUT
Groups of options and the hedging pairs
A tree, or the map's distances
INTO THE REPORT
Sociomap of systems: the content of the futures map, or a check beside it
Osnova reportu: the point “The insurance option”
GRADE
odhad (it reads the model's futures)
BUILT
In AIA, numpy; proposed in the methodology, not built yet.
FOR ARAM
Which similarity measure and threshold, and is this what the futures map should draw?

Risk: A distance read as an effect size. The group exists only in the model.

Keep
Change
Cut
Later
Discuss
+ Note
Methods of the map

The six methods above serve the cost model. The sociomap has its own methods; these are built into the engine or proposed for it.

Question | Method | Status | Evidence | Discuss
How alike are two options? | Weighted centred pattern correlation; coverage (fuzzy inclusion) for Konkurence; rated influence for Vlivy | Tested | Planted groups found 0,98 relative and 1,00 absolute. The coverage formula reproduces AIA's past competitor maps to 0,0005. |
Keep
Change
Cut
Later
Discuss
+ Note

Is the picture real? | Structure test against 400 shuffles that keep every option's own level | Tested | False alarms on noise 0–10 %; a real pattern confirmed in 93–100 % of tables from 8 options. |
Keep
Change
Cut
Later
Discuss
+ Note

Do the weights decide it? | One weight doubled or halved; the map reports what moves | Tested | Doubling a weight raises its influence from 1,53 to 1,75; a fourfold weight adds nothing more. |
Keep
Change
Cut
Later
Discuss
+ Note

Which kinds are there? | Groups named only if silhouette ≥ 0,25 and resampling agreement ≥ 0,6 | Tested | On the panel's noise studies the silhouette alone found groups in 39 of 40; with the stability rule in 0 of 40. |
Keep
Change
Cut
Later
Discuss
+ Note

What drives what? | Closeness from the weaker of the two directions; an arrow where one direction is much stronger; height from the influence given | Proposed | Definitions from the SOMECS dissertation. Not tested yet: needs planted structures of drivers. |
Keep
Change
Cut
Later
Discuss
+ Note
Is the table right?

Most tables are scored by people. These methods measure how much the map depends on who scored it, and tie every map to its table.

Question | Method | Status | Evidence | Discuss
Would a second scorer agree? | Two independent scorers on a sample of cells; Krippendorff's alpha per criterion; criteria below a fixed level flagged | Proposed | Most of AIA's past tables were scored by one analyst. |
Keep
Change
Cut
Later
Discuss
+ Note

How much does a scoring error move the map? | Each score redrawn within its certainty band, the map rebuilt many times; each point's movement becomes its uncertainty circle | Proposed | Answers the open stability check, using the certainty AIA already records (estimate, medium, verified). |
Keep
Change
Cut
Later
Discuss
+ Note

Is the map the table? | A fingerprint of the table stored with the map and printed in the report | Proposed | In five past maps the drawn numbers differ from the data sheet beside them. |
Keep
Change
Cut
Later
Discuss
+ Note

Is anything in the data odd? | Robust outlier flags, as in method 5 above | In the MVP | Already one of the six methods. |
Keep
Change
Cut
Later
Discuss
+ Note
Weights: a method before machine learning

Today the weights are set by us, with no method written down. We propose to set them with the client before any map, by comparing the criteria in pairs, and to let machine learning adjust them only later.

Proposed for the MVP

Pairwise comparison with the client. With up to five criteria the Fuller triangle: for every pair, which matters more. With more, the Saaty scale (AHP), whose answers are checked for consistency (ratio below 0,10). The result is a recorded weight vector that anyone can repeat.

These are the methods in the multi-criteria theses AIA collected: choosing a flat, an insurance product, a site.

Proposed
Keep
Change
Cut
Later
Discuss
+ Note
Already decided

Every map shows what changes when one weight doubles or halves. If the order of the top options changes, the report says which weight decides it.

Decided 12 Nov
Keep
Change
Cut
Later
Discuss
+ Note
Before machine learning can start

Learning needs something to learn from. Three things to start now, so that machine learning has material after the MVP.

An outcome ledger, from the first real study

One row per study: the option chosen, the date, and what happened after 6 and 12 months. Without it, weights learned from outcomes have nothing to learn from. AIA's twenty past analyses have no such record.

Proposed
Keep
Change
Cut
Later
Discuss
+ Note
An indicator library

Every indicator used, with its source, direction, comparison population and the kind of decision, so the next study starts from them. Later a recommender can propose indicators from it.

Proposed
Keep
Change
Cut
Later
Discuss
+ Note
Weights that learn slowly

When outcomes exist: each study's weights pulled towards AIA's defaults for that kind of decision, moved only as far as the outcomes justify.

Proposed
Keep
Change
Cut
Later
Discuss
+ Note
After the MVP: machine learning

Decided on 11 Nov: after the MVP we also want to use machine learning. These are the candidates, the two from the 9 Nov mindmap first. Some learn from data (weights, groups, delivery times, odd rows); the others are statistical methods that need rows a client rarely has yet. Which one comes first is open (Q-MLFIRST).

What has to be true before one starts
Something to learn from

What happened after past decisions, or tens of thousands of client rows. Monthly figures give 24 to 36 rows: a model fitted to those looks precise and is not.

Fixed first, then registered

The settings are chosen before the data is seen, and the methodologist registers the method. A method that picks itself cannot be registered.

The data stays inside AIA

No client rows go to an outside machine-learning service. A new library in the domain needs a change to ARCHITECTURE.md first.

It says what it is

The report prints the result as an estimate about the data or the model. It is never called a cause unless a design supports that.

What it answers | Method | Step | In | Out (Velis) | Into the report | Why later | Discuss
Weights learned from outcomes | Supervised learning over past decisions | Sociomap | Past studies and what happened after each decision | A weight adjusted because last year's choice proved wrong | A note on how the weights were set | Needs the outcomes of real studies; the MVP has none (mindmap) |
Keep
Change
Cut
Later
Discuss
+ Note

Weights raised after a shock | Rules or a model learned from past shocks | Sociomap | Past shocks and what they did to the indicators, e.g. a war and the fuel price | A higher fuel weight when Deep Research reports a similar scenario | The report's state-of-the-world chapter | Needs the indicator profile and a history of shocks (mindmap) |
Keep
Change
Cut
Later
Discuss
+ Note

Lost orders after a late delivery | Logistic regression or matched groups (W8) | Data | Order rows with delay and repeat purchase | Repeat purchase 31 % vs 38 % for matched orders: −7 points (3–11) | An assumption's range, with “association, not effect” printed | Needs Aram's method; high risk of a causal reading |
Keep
Change
Cut
Later
Discuss
+ Note

Price elasticity | Log-log regression (FIN5) | Data | Prices and volumes over time | Elasticity −1.4 (−2.1 to −0.8) | A model input for pricing decisions | Most e-shops rarely change prices: wide interval |
Keep
Change
Cut
Later
Discuss
+ Note

Delivery-time percentiles | Gradient boosting, quantile loss | Data | Tens of thousands of delivery rows | 95th percentile delivery time by region and carrier | The operations view's service-level input | Needs a new library in the domain (ARCHITECTURE.md change) |
Keep
Change
Cut
Later
Discuss
+ Note

Customer or SKU groups | k-means / G-means, PCA | Sociomap | Customer or SKU rows | Groups by recency, frequency, value | The unit map (SYS11) | The unit map waits on the validation suite |
Keep
Change
Cut
Later
Discuss
+ Note

Odd invoice rows | Isolation forest | Data | Invoice rows | A short list of rows to check | The data quality appendix | Only if the robust flags miss things |
Keep
Change
Cut
Later
Discuss
+ Note

What is picked together | Association rules | Výsledky | Order rows with SKUs | Cases and screen protectors together, lift 4.2 | Warehouse slotting in the logistics view | Only if the own-warehouse option needs layout |
Keep
Change
Cut
Later
Discuss
+ Note

What a change caused | Difference-in-differences, synthetic control, uplift | Data | An experiment, or a clean break and a comparable series | The effect of a change, with its assumptions | A finding only with a design behind it | Clients rarely have the design |
Keep
Change
Cut
Later
Discuss
+ Note
Avoid
Random forests, boosted trees, deepnets on monthly KPIs

24–36 rows: they over-fit and look precise.

OptiML / AutoML, fusions

A method that picks itself can't be fixed before results or registered.

Topic models

A finding is a quote in a source, not a topic.

WhizzML, batch predictions

AIA already has its workflow engine.

Client data to BigML

Class A/B data leaves only over an EU route approved for its class. BigML is none.

Learning from AIA's past maps

Their weights did not act and their appendices were random matrices. They are not training data.

Training on simulated respondents

A model trained on simulated people learns the simulation.

A language model scoring the table

AIVyzkumnik may propose a source; a score comes from the source or a named person.

Full analysis, with the BigML check and anchors: Machine Learning in AIA.
