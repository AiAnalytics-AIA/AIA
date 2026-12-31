# First build tasks for the new codebase

Wave 1 of the MVP. Where the map or an older plan still describes a new study inside this repository, this page is newer.

Written 31 Dec 2026 after Nigel chose "New codebase, reuse proven parts". Today's AIA, in this repository, is the source of proven parts.
Measured on `develop` at 31 Dec 02:10 UTC. Build days are rough first estimates.

**Approved:** the scope. **Not approved:** the budget and the dates.
**Open:** where the new codebase lives. Nigel has a card with a new private repository as the recommendation. Until they answer, plan and draft but do not create it.

## The rule for moving a part over

Today's repository is a parts store, never a starting copy. Do not fork it, and do not copy a whole folder "for now". A part moves only when:

1. a task below or a needed card on the map asks for it,
2. it imports nothing from the survey code,
3. its own tests move with it and pass in the new codebase,
4. it runs on the ChemVitro example.

One part per pull request. The pull request names the source file and commit. A part that fails is rebuilt, with the old one as a reference.

## What the measurement says

Copying files as they are would bring most of the old app along: the parts we want are about 82,000 lines, and with everything they import it is 156,000 of 205,000.
So most parts need cutting free first. "Pulls in" counts the part plus everything it imports.

| Part | Own lines | Pulls in | How it moves |
|---|---|---|---|
| Map maths (`domain/sociomap`) | 13,600 | 14,300 | Nearly as it is. Leave `signed_off_respondents` behind |
| File store and results records | 1,300 | 14,500 | Move, cut the table definitions |
| Sign-in, clients, permissions | 3,700 | 19,100 | Move, cut the table definitions |
| Job queue and worker | 6,000 | 48,400 | Move the worker; cut `workflow_repository` free of `domain.population` |
| Controlled AI route | 3,500 | 48,600 | Move the gateway and adapters; cut the usage records |
| Budgets and approvals | 800 | 28,500 | Rewrite on the new tables, old one as reference |
| Client files | 2,300 | 29,100 | Move the file readers; rewrite the storage part |
| Deep Research | 33,200 | 139,600 | The hard one. Move engine and source readers in slices; drop its ties to the survey's study design |
| Report export to Word and PDF | 5,200 | 38,400 | Move the renderer; drop the fieldwork tables |
| Report editor | 1,000 | 117,100 | Rewrite the storage part; keep the ONLYOFFICE set-up |
| Methodology registry | 8,800 | 46,700 | Take the registry idea only; most of the rest is for surveys |
| Database tables | 156 tables | – | Start empty. Add a table when a task needs it |

Not moved: respondents, personas, questionnaires, fieldwork, the Czech population, the survey hold-out, the old survey screens.

## In this order

| # | Task | Days | Lead | Can start |
|---|---|---|---|---|
| 1 | The empty codebase with its checks | 4–7 | Nigel's side | once its home is decided |
| 2 | The five shared contracts, one page each | 3–5 | Nigel and Aram | draft now; agreed after Aram's five answers |
| 3 | The first tables, sign-in, clients and studies | 5–9 | Nigel's side | after 1 |
| 4 | The study frame with nine steps | in wave 1 | Nigel's side | after 3 |
| 5 | Job queue, AI route, budgets | 4–7 | Nigel's side | after 3 |
| 6 | Client files under a data contract | in wave 1, plus 2–3 for the move | Nigel's side | after 3 |
| 7 | The brief, goals, inputs and evidence as data | in wave 1 | Nigel's side | after 2 and 4 |
| A | The independent ChemVitro calculation | in wave 1 | Aram | after #1155 is fixed |
| B | Test tables with planted answers | in wave 1 | Aram | now, as files that depend on nothing |

1. **The empty codebase.** API, worker and web app that start and do nothing, plus one check that fails if anything imports survey code. Checks finish in under 15 minutes. Carry over the lessons in `ARCHITECTURE.md` and `AGENTS.md`, rewritten short, not copied. **Done when** a fresh clone starts with one command and the checks pass.
2. **The five contracts.** The decision; an input; a model run and its result; a question and its answer; the table behind a map. **Done when** Nigel and Aram agree to each page.
3. **Tables and sign-in.** A new migration history from zero. **Done when** two test users in different clients cannot see each other's studies.
4. **The frame.** Zadání, Data, Rešerše, Předpoklady, Model, Výsledky, Sociomapa, Osnova reportu, Report, after the screens in `prototypes/study-drawing/reference/`. Take the design tokens and base components, not the old screens. **Done when** a new study opens all nine steps, tested in a browser.
5. **Queue, AI route, budgets.** **Done when** a job survives a killed worker, and no AI call can happen without an approved budget. Tests use recorded answers, no paid calls.
6. **Client files.** Every row is read within stated limits; a person accepts the columns. **Done when** statement M-1 holds in tests.
7. **Brief, goals, inputs, evidence.** Locked before the first result; every number has unit, period, source, grade and guarantor. **Done when** no result can be computed before the lock, and an input without a source is refused by name.

**Read the old plan files with two corrections:** the client's goals and priorities pick the winner, not a decision rule (28 Dec), and the MVP also ranks options by weighted
criteria without a cost model (30 Dec, no plan file yet).

The chunk ids in the old plan files (CP3, DB0, 3a and so on) still describe what each piece must do. Where they name files in today's repository, read that as the reference, not the place to write.

## After these

Deep Research moves in wave 2 (8–14 days), map maths in wave 4 (1–2), report export and editor in wave 5 (5–8).

## Dates

Moving parts and building the new foundation adds about 32 to 55 build days. The MVP is now about 323 to 501, or 1 to 31 March at 8 sessions a day from 4 January. Not approved.

## Not decided

- Where the code lives (card to Nigel).
- The development site: today's stays up on the old code. The new one needs its own space on AWS; price it and ask Nigel before creating it.
- Q-CHAT, and Aram's Q-AR3, Q-AR4, Q-AR5, Q-AR9, Q-AR10.
- Do not ask how many days Aram has. Nigel closed that on 31 Dec.
