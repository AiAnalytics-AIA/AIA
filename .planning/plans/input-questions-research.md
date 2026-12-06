---
status: proposed
chunks:
  - "[ ] IQR1. The open question as data: one per model input that is missing, provisional or too wide; it names the input, the unit and period wanted, and whether it is public (researchable) or client-only"
  - "[ ] IQR2. A third research purpose, INPUT_RESEARCH, whose subjects come from the open questions (new SubjectKind INPUT, origin `inputs[<id>]`), started from the Rešerše step; no survey design needed"
  - "[ ] IQR3. Land a value: from an accepted quote the researcher types the value; code refuses it unless the number is in the quote and unit and period are given; it enters the inputs table as provenance research_result, state prozatímní, tier Úřední / Oborový / Ostatní; the question closes"
  - "[ ] IQR4. The loop (in the MVP, Nigel 6 Dec): after each model run the open questions are re-ranked by value of information (CR6) and the top ones proposed as the next round; nothing starts without a person"
---
# Questions that drive research for the model's inputs

Written 2026-12-06. Scope set by the owner on 2026-12-06: the link (IQR1-IQR3) and the loop (IQR4) are both
in the MVP. Estimates are not yet made.

## What exists today (develop @ b675b5ed4)

- Deep Research runs on **subjects**: research questions and tracked objects of a *survey design*
  (`domain/deep_research/planning.py:226` `extract_subjects`, `contracts.py:138` `SubjectKind`).
  With no survey design there is nothing to aim at.
- Two purposes only: before the design freeze and to explain a result
  (`domain/deep_research/integration.py:146` `DeepResearchPurpose`).
- Every finding is a quote located in a saved page (`grounding.py:116` `locate_quote`), sealed in a
  bundle (`bundle.py:112`). No typed number comes out (MVP-SCOPE §2.3).
- The planned inputs table already reserves a provenance kind `research_result`, "declared and refused
  until built" (`cost-model-study#CP1`). Value of information per input is planned (`cost-model-study#CR6`).
- Map card `reserse-start-research-from-the-decision` (MVP, needed): "No plan builds this."

So the question layer exists, but it is tied to the old survey pipeline, and nothing carries an
answer back into a model input.

## The shape

```
inputs table ──(missing / provisional / too wide)──► open questions
open questions ──(person picks, Rešerše step)──► research run (purpose INPUT_RESEARCH)
run ──► quoted findings ──(person accepts, types value)──► input, provenance research_result, prozatímní
model run ──► value of information per input ──► re-ranked open questions ──► next round   (after MVP)
```

Traceability: input id → question key → run → finding → quote → saved page. Every link is stored, so a
report line can name the page a number came from.

## Guards (all fail closed)

- A typed value must appear in the accepted quote (the same check the brief uses,
  `brief.py:384` `check_brief`, `number_not_in_cited_evidence`).
- Research never fills a client-only input. Client numbers come only from the Data step.
- A question sent to the web is written in public terms; naming the client's market or competitors stays
  with `reserse-aim-research-at-the-decision` (after the MVP).
- Nothing starts a paid run on its own. Ranking proposes; a person starts.
- Values stay prozatímní until checked at the original source (`reserse-type-public-values-with-source-and-state`).

## Where it sits against the MVP line

Nigel chose on 6 Dec: the link **and** the loop are both in the MVP.

- In the MVP: IQR1–IQR4. They are the missing link between three needed cards already on the line
  (`reserse-start-research-from-the-decision`, `reserse-type-public-values-with-source-and-state`,
  `predpoklady-inputs-table`). ChemVitro's sixteen public inputs become sixteen open questions.
- IQR4 needs value of information per input (`cost-model-study#CR6`, map card `vysledky-information-worth`,
  today an optional MVP card). With the loop in the MVP that card becomes needed, and its tornado
  (`vysledky-stress-and-sensitivity`) is the cheap first ranking until value of information is signed.
- After the MVP: automatic extraction (`deep-research-v2#DRV2`, `#DRV3`), triangulation
  (`#DRV6`), monitoring (`#DRV8`), the Lead proposing questions.

## Engine

The engine's freeze is lifted for v2 capabilities only (ADR 0046 decision 6) as "a new step or a new
purpose around" the six steps. INPUT_RESEARCH is a new purpose and a new subject source; retrieval,
grounding and the bundle are unchanged.

## Not decided here

Estimates per chunk; who may accept a value (team member or client person, the open point on
`predpoklady-inputs-table`).
