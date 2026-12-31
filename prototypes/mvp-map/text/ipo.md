<!-- Text of the MVP Map page, version 1798666181-f0ef, exported 31 Dec 2026. Drawn, not edited. -->

# How a study works > Hand-offs between steps  (#ipo)

Inputs and outputs

Each arrow runs from the step that makes something to a step that uses it. Click a step to see only what goes into it and out of it. Use it to check that nothing is made that nobody uses, and nothing is used that nobody makes.

2
2
2
2
2
2
2
2
3
Publicsources
The client
Step 1
Zadání
Step 2
Data
Step 3
Rešerše
Step 4
Předpoklady
Step 5
Model
Step 6
Výsledky
Step 7
Sociomap
Step 8
Osnovareportu
Step 9
Report
Clientreceives

Above the steps: what goes into the calculation. Below the steps: what goes into the report outline and on to the client. A number on an arrow is how many hand-offs it carries; click a step to see their names.

As a table
STEP | INPUTS, AND WHERE THEY COME FROM | WHAT HAPPENS | OUTPUTS, AND WHERE THEY GO | BEFORE IT MOVES ON

Sources
 | — |  |
The brief
to
1 Zadání
Client files
to
1 Zadání
2 Data
Named people
to
4 Předpoklady
7 Sociomap
Public sources
to
3 Rešerše
 | —

Step 1
Zadání
 |
The brief
from
The client
Client files
from
The client
 |
Popis
Describe the decision in own words · Attach the client's files · Show what the text already states, suggest missing materials
Triáž
Propose the eight parts with sources · Accept, edit or drop each part · Ask every question that matters, by importance · Answer; the answer lands where it belongs
Rozhodnutí
Fix decision, owner, deadline and goal · Propose whether a computation is needed · List options and constraints · State the rule and risk limit first · Choose how certain the answer must be · Set objectives, execution and output
Analýzy
Propose analysis frameworks for the decision · Toggle frameworks; see what the selection costs
Model
Propose the model's parts (only with a model)
Připravenost
Check readiness R1–R7
Předání
Hand over to the next steps
 |
The decision
to
5 Model
6 Výsledky
8 Osnova reportu
Chosen analyses
to
3 Rešerše
8 Osnova reportu
What data is needed
to
2 Data
3 Rešerše
The model's parts
to
4 Předpoklady
5 Model
Question and weights
to
7 Sociomap
 |  The rule is written, and five of the seven readiness checks pass in code.

Step 2
Data
needs a calculation
 |
Client files
from
The client
What data is needed
from
1 Zadání
 |
Intake
List every file with who asked for it
Reading
Read the whole grid from the original
Contract
Propose a data contract for a tabular file · Classify every used column · Accept the contract version
Quality
Compute the quality report over every row · Decide each quality finding
Copy
Build the analysis copy
Document numbers
Propose a number from a client document
Bindings
Bind each model number to its place
Checks
Run data checks before use · Decide flags and accept the check report
Estimates
Estimate a quantity from client rows
Admission
Admit client-reported results only
Pin
Pin contract and copy on the run
Hand-off
Offer summaries to Předpoklady and the outline
 |
Client numbers
to
4 Předpoklady
6 Výsledky
8 Osnova reportu
Estimates from client data
to
4 Předpoklady
Data quality report
to
8 Osnova reportu
Unit and monthly tables
to
7 Sociomap
 |  The data contract is accepted and personal columns are out.

Step 3
Rešerše
 |
Public sources
from
Public sources
Chosen analyses
from
1 Zadání
What data is needed
from
1 Zadání
 |
Plan
Turn selected frameworks into research subjects
Start
Ask AIVyzkumnik for a priced run
Gate
Admit every fetch through RetrievalGate
Structured routes
Propose a query key for a register or series
Findings
Ground each finding in a captured quote
Extraction
Extract typed inputs from quotes
Credibility
Tier each source from declared tables
Triangulation
Detect agreement or contradiction · Resolve a contradiction
Quality
Measure citation quality per run
Review
Accept each typed input · Review findings by framework
Judgement
Rate a cited finding, labelled
Personal data
Withhold register fields naming persons · Record a balancing test
Law
Capture a legal provision as cited · Accept a legal point as parameter or constraint
Hand-off
Offer accepted inputs and findings on
 |
Public inputs
to
4 Předpoklady
Findings per analysis
to
8 Osnova reportu
Legal provisions
to
4 Předpoklady
8 Osnova reportu
Indicator and competitor tables
to
7 Sociomap
 |  Every public value has its quote; a person has settled any contradiction.

Step 4
Předpoklady
needs a calculation
 |
Named people
from
The client
The model's parts
from
1 Zadání
Client numbers
from
2 Data
Estimates from client data
from
2 Data
Public inputs
from
3 Rešerše
Legal provisions
from
3 Rešerše
 |
Seed
List every input the model reads
Bind
Bind an input to a client dataset · Take an input from a public source · Derive a volume input from a backtested forecast
Propose
Propose a better-grounded value with its source
Ranges
State low, base and high with unit · Name the guarantor · Fix a contractual value
Distributions
Assign each input's distribution by source
Correlations
Propose inputs that move together · Accept each pair and state independence · Check the correlation matrix
Fixed parameters
Set the study's discount rate · Accept legal parameters from cited provisions
Method
Show the pinned method settings
Save
Save revision-checked and log each write
Hand-off
Confirm every input accepted and current
 |
Input ranges
to
5 Model
Linked inputs
to
5 Model
Fixed settings
to
5 Model
6 Výsledky
 |  Every input has a range and a guarantor; every link is accepted.

Step 5
Model
needs a calculation
 |
The decision
from
1 Zadání
The model's parts
from
1 Zadání
Input ranges
from
4 Předpoklady
Linked inputs
from
4 Předpoklady
Fixed settings
from
4 Předpoklady
 |
Scope
Load the variants from Zadání · Load the target quantity, horizon and timing
Build
Define drivers · Propose line items · Accept or edit each line item · Check each formula against the vocabulary · Set timing and capacity rules · Edit each scenario as overrides · Show the base-case preview
Submit
Submit the Model Revision
Run
Start the computation · Freeze the run's inputs and pins · Compute the deterministic results · Compute exact ranges and dominance · Run the Monte Carlo · Compute sensitivity and value of information
Store
Store results and keep reruns identical
 |
The model run
to
6 Výsledky
Futures
to
7 Sociomap
 |  The run is stored and repeatable from its seed.

Step 6
Výsledky
needs a calculation
 |
The decision
from
1 Zadání
Client numbers
from
2 Data
Fixed settings
from
4 Předpoklady
The model run
from
5 Model
 |
Frame
Open the views the selection switched on
Grades
Mark every number's grade by method
Headline
Lead with the median and its interval
Rozhodnutí
Judge the stated decision rule · Draw the difference's distribution · Show what turns the result · Draw the break-even · Show the forecast and its backtest · Show the value of information · Show the verdict at other discount rates
Finance
Build the business case per option · Show cash flow by year and price break-evens · Estimate price elasticity from client data
Účetnictví
Show baseline statements and plan against actual · Project health ratios per option
Provoz
Plan capacity, routing and stock
Logistika
Compute the selected logistics frameworks
Trh
Size the market and judge the growth plan
 |
Graded results
to
8 Osnova reportu
 |  Every result has its grade and a link to the method that made it.

Step 7
Sociomap
 |
Named people
from
The client
Futures
from
5 Model
Question and weights
from
1 Zadání
Unit and monthly tables
from
2 Data
Indicator and competitor tables
from
3 Rešerše
 |
Question and weights
Write down the question, the points and the weights · Propose the input
The table
Build and store the table
Preparation
Declare the preparation
Relations and layout
Compute the relations and the layout
Height
Compute the height
Test
Test the map
Report
State what the map may claim
Register
Label it by its register status
Hand-off
Add the map's points to the outline
 |
Map, test and claim
to
8 Osnova reportu
 |  The map's own test ran and is printed as it came out; the map is registered or labelled internal.

Step 8
Osnova reportu
 |
The decision
from
1 Zadání
Chosen analyses
from
1 Zadání
Client numbers
from
2 Data
Data quality report
from
2 Data
Findings per analysis
from
3 Rešerše
Legal provisions
from
3 Rešerše
Graded results
from
6 Výsledky
Map, test and claim
from
7 Sociomap
 |
Structure
Propose the outline's chapters · Create each framework's point slots
Points
Offer findings and results as candidates · Check each finding · Add a point · Write a labelled judgement · Propose a point, visual or move · Add a legal point
Links
Resolve every link · Open a number's provenance
Visuals
Build a table from points · Draw a graph from a table · Draw a process diagram · Insert a framework template
Stops
Open, name and close a stop · Filter to unverified points
Review
Review a shared stop
Hand-off
Hand off to Report
 |
Closed outline
to
9 Report
Shared stop (optional)
to
Client receives
 |  Every stop is closed and no point is unproven.

Step 9
Report
 |
Closed outline
from
8 Osnova reportu
 |
Compose
Write prose around closed points
Check
Check the prose against the outline
Grades
Print each number's grade
Headline
Lead with the median and interval
Labels
Label judgements and external context · Label unregistered methods · Print the legal disclaimer
Appendix
Append methods and sources
Variant
Switch internal and client versions
Figures
Insert figures from stored renders
Edit
Edit the draft in the editor
Revise
Go back to the outline
Approve
Approve one exact version · Review the version history
Export
Download DOCX and PDF
 |
Approved report
to
Client receives
 |  A person approves; any warning about an unapproved method is recorded.

Client receives
 |
Shared stop (optional)
from
8 Osnova reportu
Approved report
from
9 Report
 |
