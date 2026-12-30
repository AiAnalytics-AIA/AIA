# AIA: one study, start to finish

**Version:** "AIA: jedna studie proti mapě MVP", version id `1798463048-27d6`, 28 Dec 2026.

The current UI and UX direction: an overview and the ten screens of one ChemVitro study, in Czech and English
(`…En.dc.html`), each compared with the MVP map at its foot. **Nigel has not yet confirmed the screens as a whole.** ChemVitro is
fictional and its figures are illustrative.

| | |
|---|---|
| Live canvas, first account (owner) | <https://claude.ai/artifact/BSftmyHsXWkBDK5caK7dCT> |
| Second account | share it, or rebuild it from this folder with the `artifact-sync` skill |
| Pictures of every board | [`reference/`](reference/): the quickest way to see the design |

## What was agreed

- One study only. Client folders are parked. "Lets get the concept down first."
- Each step opens with a one-sentence finding and what waits for the user, then a work area shaped to that step.
- **Calculation and AI stay apart.** Methods and models are deterministic. AI supports what feeds them, and anything AI-made shows where it came from and how it was built.
- **The user works with AIVyzkumnik through one chat on every step.** No separate AI suggestion buttons.
- The client's goals and priorities pick the winner. The report editor is a must. Aram's models sit in the Model step.

## Still open or different from the map

- The futures map is still drawn by the older method; Aram's closeness rule replaced it on 14 Dec. The planted-answer test has not run.
- The ten methodology additions (marked "Doplněno" or "Added") are drawn but mostly not on the map.
- The chat on every step: open question Q-CHAT.
- Invented for the drawing: who allowed each data use, the wording of the research questions, the contractor question on Model, the
  effects on Assumptions, the placeholder thresholds (a tie under 2 points, a limit that must hold in 75% of futures).

## Rebuilding

`source/` generates the boards: `steps.py` (the screens), `ux.py` (shared layout), `cmp.py` (the comparison), `shell.py`, `screens.py`,
run with `python3 -W ignore build.py`. The scripts expect a checkout of `develop` at `/tmp/dev` and other `/tmp` paths; adjust those
first. `.dc.html` files need the canvas runtime: see [`../README.md`](../README.md).
