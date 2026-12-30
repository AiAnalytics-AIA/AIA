# AIA MVP Map

**Version:** "AIA MVP Map", version id `1798640277-3688`, 30 Dec 2026. Exported the same day.

The source of truth for the MVP: what it is, the nine steps of a study, Aram's models and database, every decision and
open question, the build plan with Aram, the waves and the tests that say it is done. Where the map and the repo's plans
differ, **the map wins** (Nigel, 7 Dec 2026). Velis, ChemVitro and the delivery fleet are invented cases.

| | |
|---|---|
| Live map, first account (owner) | <https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6> |
| Second account | the same link, once Nigel shares it. **Do not publish a second copy**: Aram edits the live one too |
| Which one wins | the live map. This folder is a dated copy and goes stale with the next edit |

## What is here

| File | What |
|---|---|
| `text/<page>.md` | Every page as plain English text. **Read these first**: the page itself is 1.7 MB. `overview`, `build-plan`, `waves`, `decisions`, `journey`, `into-aia` and `acceptance` matter most |
| `mvp-line.json` | Every card of the MVP line (needed, optional, after), which plan builds it, and the waves |
| `marks.json` | The answers and marks saved in the map's database, which are not in the page's HTML. A readable list: [`../../.planning/handoff/decisions.md`](../../.planning/handoff/decisions.md) |
| `index.html` and its `.js`, `.css`, `img/` | The page itself, byte for byte |
| `view.html` | Opens the page with the saved answers filled in |
| `aram-system-map.html` | Aram's own "AIA System Map", the file he sent on 7 Dec 2026 |

To see it: `python3 -m http.server` in this folder, then open `http://localhost:8000/view.html`. Opened alone,
`index.html` shows every question as unanswered. The page opens in Czech, with an English switch.

## Editing the live map

1. Read the live version first, always: Aram's side publishes to it too. `list_files`, then `read_file` with `paths`, saves the
   files to disk without filling the conversation.
2. Patch by script, each replacement checked to match exactly once. Publish only the changed files on top of the version you read.
3. Every new English string needs a Czech entry in `<script id="i18n-cs">` (digits become `§`). Blocks marked `data-notr` carry both languages themselves.
4. Data lives in constants in `index.html`: `DECISIONS`, `QUESTIONS`, `QOPT` (answer options), `MVPLINE` (cards), `TRACE` (card to plan),
   `W5` (waves), `PACE` (dates), `MENU` (pages; the comment above it says how to add one).
5. An answer is a document `marks/q:<ID>` in the map's database, with `answer` set to the option's key. A `stance` alone is an old mark, not an answer.
6. Afterwards export it here again and update the version above.

This replaces the 13 Nov copy in draft [#1171](https://github.com/AiAnalytics-AIA/AIA/pull/1171).
