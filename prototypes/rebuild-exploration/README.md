# AIA od základu znovu: zdroje

Prototype of a from-scratch AIA rebuild (22 Dec 2026). An exploration only: it changes no plan, no repo and not the MVP Map.

- `site/` is the published page, file for file. Open it through any static server (`python3 -m http.server`), not from disk.
- `kernel/kernel.c` is the whole calculation: cost model, 20,000 futures, the map (Aram's rule: weighted average gap row by row, order-keeping layout, 400 shuffled tables; ties in the ranking share their place) and the SHA-256 seal. Build:
  `clang --target=wasm32 -O3 -msimd128 -mbulk-memory -ffp-contract=off -nostdlib -Wl,--no-entry -Wl,-z,stack-size=262144 kernel.c -o kernel.wasm`
  then put the base64 into `site/js/kernel.js` and copy the source to `site/src/kernel.c.txt`.
- `tools/bake.mjs` writes `site/js/baseline.js` (results of the approved version). Run it after any change to the kernel, the inputs or `data/people.json`.
- `tools/icons.mjs` collects the Phosphor icons the code names.

How the page is put together (`site/js/`):

- `app.js` state, small DOM helpers, the worker queue, the sentences with live numbers. `text.js` all inputs, sites, people and Czech typography (`T.glue`, `T.ve`, `T.ze`).
- `chart.js` draws islands (projection, shadows, names that make room for each other). `stage.js` is the big map: turning, water gauge, flags, ties, the film of futures. `little.js` is every other map (report, small pictures, the table lab).
- `parts.js` questions, cards, levers, what floats over the map. `ask.js` the "Co kdyby" field. `pages.js` assumptions and the report. `blueprint.js` the "Stavba" page. `lab.js` the table anyone can type into; it stays silent when more than 20 of 400 shuffled tables fit as well as the real one.
- On a phone and an upright tablet the map sticks under the menu (`--map`, `--top`, `--seen` in `app.css`); `stage.clear()` scrolls so that a bar at the foot never lies on it.

Checks in `test/` (they point at `/tmp/aia`; change `root` first):

- `flow.mjs` the whole story, clicked. `keys.mjs` keyboard only. `focus.mjs` the keyboard never falls off the page. `grip.mjs` the water gauge by finger, mouse and keys.
- `wide.mjs` 13 views at 13 widths in both languages: nothing sticks out, no text under 13 px, nothing to tap under 44 px. `contrast.mjs` WCAG AA in 21 states, both themes.
- `tags.mjs` names on 240 maps; 10 have a name slightly in the way (at most 23 px). `words.mjs` prints every sentence built from numbers, to be read by a person. `first.mjs` the first three seconds, frame by frame.
- `ask.mjs` phrases for "Co kdyby". `parse.mjs` pasted tables. `lab.mjs` the table lab. `flip.mjs` a scale turned round gets the same verdict. `power.mjs` how often the test against chance sees a real pattern.
- `fp.mjs`, `fp_native.py`, `fp_wt.py` the same fingerprint in other engines (Firefox and ARM not tried). `speed.mjs` recalculation and redraw. `pdf.mjs` the printed report. `look.mjs`, `sheet.py` pictures to look at.

The company, people, letter and night proposals are invented. The numbers come from the ChemVitro exemplar report; seven medians land within EUR 2.2 million of it, Lindenau is 6 million higher.
