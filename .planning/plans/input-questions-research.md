---
status: planned
chunks:
  - "[ ] IQR1. A research need as data, raised from the question layer's record: the router found no model, or a model answered at a low tier. It names the options and objects to place, what is missing for them, and the hold-out cutoff that applies"
  - "[ ] IQR2. A third research purpose, MODEL_RESEARCH, whose subjects come from research needs (new SubjectKind NEED, origin `record:<id>`), started by a person; no survey design needed"
  - "[ ] IQR3. Land data for a model: from accepted findings a person adds rows to the model's fit data (master.db), each row with its quote, saved page, as-of date and tier; code refuses a number that is not in its quote and any row dated after the hold-out cutoff"
  - "[ ] IQR4. Land content for the study: accepted findings for the same record go to the study's Rešerše chapter as quoted context, never as a model number"
  - "[ ] IQR5. The loop: an answer at a low tier, or no model, raises a new research need for the next round; a refit goes through the new-model pipeline and its hold-out test as usual, and the owner approves the run"
  - "[ ] IQR6. The same need, raised from a cost-model input that is missing or provisional, lands as a provisional input with its source (cost-model-study#CP1 `research_result`)"
---
# Research that feeds the models and the study

Written 2026-12-06, revised the same day after Nigel's note on the last meeting (23:43): the models
under discussion place options and objects on a 2D map (Aram), and Deep Research should both make
those models better and give the study its content. The owner put the link and the loop in the MVP
on 2026-12-06. Estimates are not yet made.

## The architecture it joins (Aram's system map, "AIA Master SW", screenshot shared 4 Dec)

```
Questions tab ─free text─► Question layer (rules + model) ─record─► Router
Router ─match─► Registered models ─predict─► Answer record ─answer + tier─► Questions tab
Router ─no model─► New-model pipeline ◄─fit data─ master.db (not built)
New-model pipeline ─2026 test─► Hold-out guard ─read once─► master.db
New-model pipeline ─register─► Registry ;  Owner click approves each new-model run
```

This code is not in this repository (it is Aram's local `AIA_SW`); the integration depends on it
landing here. In AIA the question layer's model call goes through `GovernedModelGateway.invoke`.

## What exists today (develop @ b675b5ed4)

- Deep Research runs on **subjects** taken only from a survey design's research questions and objects
  (`domain/deep_research/planning.py:226` `extract_subjects`, `contracts.py:138` `SubjectKind`).
- Two purposes only (`domain/deep_research/integration.py:146` `DeepResearchPurpose`).
- A finding is a quote located in a saved page (`grounding.py:116` `locate_quote`), sealed in a bundle
  (`bundle.py:112`). No typed number comes out of it.

## The shape

```
question record ──(no model, or low tier)──► research need
research need ──(person starts)──► run, purpose MODEL_RESEARCH ──► quoted findings
findings ──(person accepts)──► rows in fit data (master.db)       → better model
findings ──(person accepts)──► the study's Rešerše chapter        → study content
next answer's tier ──► new need, next round
```

Traceability: record → need → run → finding → quote → saved page → row or paragraph.

## Guards (all fail closed)

- **The hold-out stays clean.** A row whose as-of date is after the hold-out cutoff never enters fit
  data; a row with no as-of date is refused. Otherwise the 2026 test measures leaked data.
- A number enters fit data only if it is in the accepted quote (as `brief.py:384` `check_brief` does).
- Research never adds client data; that comes only from the Data step.
- Queries sent to the web are written in public terms.
- Nothing starts a paid run or a new-model run on its own: a person starts research, the owner
  approves a new-model run.
- Content for the study is quoted context; a number in the report still needs an `AdmittedClaim`.

## Where it sits against the MVP line

IQR1-IQR5 in the MVP (owner, 2026-12-06). IQR6 is the same mechanism for ChemVitro's cost-model inputs
and closes the map card `reserse-start-research-from-the-decision`. After the MVP: automatic extraction
(`deep-research-v2#DRV2`, `#DRV3`), triangulation (`#DRV6`), as-of archive research (`#DRV7`), monitoring
(`#DRV8`).

## Engine

The engine's freeze is lifted for v2 capabilities only (ADR 0046 decision 6) as "a new step or a new
purpose around" the six steps. MODEL_RESEARCH is a new purpose and a new subject source; retrieval,
grounding and the bundle are unchanged.

## Open

- What a "low tier" is, and the cutoff date, are Aram's to set.
- master.db's row shape for options and objects (Aram).
