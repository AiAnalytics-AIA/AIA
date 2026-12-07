# Settings prototype, 28 Oct 2026

**Renamed in the repo, 7 Dec 2026.** The Lead's example name in these files is AIVyzkumnik; it was Ada (the
owner, 7 Dec: "lets get rid of the name Ada, lets call it AIVyzkumnik"). The rename was made here, not in the live
artifact: the artifact and the images under `reference/` still show Ada, and an export made before the artifact is
renamed too would bring the old name back.

A snapshot of the Design canvas "AIA Nastavení – prototyp" in the owner's second account
(<https://claude.ai/artifact/8bHnTkAJNiPNgGcYTzQqLS>), exported on 28 Oct 2026. The 27 Oct export came
from the first account's canvas (<https://claude.ai/artifact/8W9LR8Ju9BWnR5JACmiWv7>). That export replaced the 26 Oct snapshot, `prototypes/settings-v99/` (v99), which is in git history. Design reference only, no product code; every client, person and number is fictional.

- **Owner:** the second account's canvas, <https://claude.ai/artifact/8bHnTkAJNiPNgGcYTzQqLS>, since 28 Oct
  2026 (the owner: "This account now owns the Settings prototype"). It was rebuilt from these files on 27 Oct
  (artifact version `1793114802-6ae6`): every file byte-identical, and every board's render matching
  `reference/`. Change the design there, and export it here. Don't edit the first account's canvas any more.

- **Version:** v119, the second account's artifact version `1793223735-c383` (28 Oct 2026), on core v4.3.
  It is v118 (`1793147967-5454`) with the Lead's tools drawn as ADR 0026's amendment of 28 Oct sets them
  (see below). v118 was v117 (first account, `1793098752-b063`) with every hero drawn as core v4.3 draws it.
- **How to read it:** as in [`../README.md`](../README.md) § How to read a `.dc.html` file. Each
  `.dc.html` is one canvas artboard that loads `./support.js`, the canvas runtime, which is not exported.
  `canvas.json` gives each board's size, position and order.
- **Assets:** the canvas's uploaded files are under `assets/`, and the pages reference them relatively:

| File | What | Canvas asset |
|---|---|---|
| `assets/aia-core.css` | Core v4.3, the shared stylesheet: the Petrol palette, the shell (Dock rail, top bar with ⌘K palette and activity tray), the components and the Phosphor icons. Written by the design-system session from Settings' core v3 | `be52e47160b1f8335f5ed91f934ae252` |
| `assets/aia-settings.css` | Settings-only: Metodika steps and maps, KPI tiles. Loaded second on the nine Settings boards | `88037ffee3c58d5ab72ffad1caf4bfc2` |
| `assets/thinking-orb.js` | thinking-orbs 0.3.2 (MIT, Jakub Antalik) as a `<thinking-orb>` element; licence in its header | `6659cc2592302e4ff9bbdaaa4c953b68` |
| `assets/889c3d28bc209704c3ef7887107cb48d.webp` | The Metodika Sociomapa card's placeholder image | `889c3d28bc209704c3ef7887107cb48d` |
| `assets/PHOSPHOR-LICENSE` | MIT licence of the Phosphor icons inlined in core | (copy of `../shared/PHOSPHOR-LICENSE`) |

Links to `https://claude.ai/artifact/…` point at the live sibling canvases (research stages, Klienti).

## Boards

| Board | File | Size |
|---|---|---|
| Metodika | `Main.dc.html` | 1440 × 1100 |
| Systémové prompty | `Prompts.dc.html` | 1440 × 1182 |
| Deep Research | `DeepResearch.dc.html` | 1440 × 1491 |
| AI běh | `AI.dc.html` | 1440 × 1401 |
| Přístup a schvalování | `Access.dc.html` | 1440 × 1239 |
| Studie a rozpočty | `Studies.dc.html` | 1440 × 1149 |
| Audit | `Audit.dc.html` | 1440 × 947 |
| Stav systému | `System.dc.html` | 1440 × 1603 |
| Správa dat | `Data.dc.html` | 1440 × 930 |
| Vypěstovat Vedoucího | `Hatch.dc.html` | 1440 × 1050 |
| Můj Vedoucí | `LeadSettings.dc.html` | 1440 × 2433 |

## What changed in v119

- **The Lead's tools, as ADR 0026's Amendment 2026-10-28 sets them** (the owner, 28 Oct: "we decided on
  ammending adr26 regarding the tools the lead agent has, i want this to be reflected in the design
  prototype in the settinds"). The amendment is accepted but not built (chunks G1–G6), so the reads are
  drawn as "připravujeme".
  - **Můj Vedoucí.** "Nástroje a připojení" becomes "Nástroje: co si přečte během odpovědi", which lists
    the seven free, internal reads (R2): Výsledky běhu, Zjištění analýzy, Připravenost, Stav běhu, Změny od
    minula, Hledat ve znalostech klienta (at most 2 a turn) and Číst znalost klienta (at most 3 pages).
    Under them are one turn's bounds (R4): 4 reads a round, 8 rounds, USD 0.50 held from the study budget,
    and "Nepřečetl jsem …" when the bounds run out. Below that is what the Lead answers with: point at an
    item, propose an edit you accept, prepare a job you start.
  - **Úlohy ke schválení.** "Dovednosti" is renamed, because every worker is now a card the person
    approves and is never called inside a turn (R7). "Hledat na webu" moves here as a paid job (ADR 0040).
    The hero shows Úlohy 12 and Nástroje ke čtení 7.
  - **Přečteno.** The chat preview's Lead message carries "Přečteno: Připravenost · Změny od minula" (R6).
  - **AI běh.** A new row, "Čtení Vedoucího během odpovědi" (`AIA_AI_RESEARCH_LEAD_READS`, Nepostaveno).
    The Lead's row states the turn bound, and the design workers' row says "jen jako karta ke schválení".
  - **Systémové prompty.** The Lead's prompt is v6 in force, with its purpose updated:
    - numbers come from the context or from what this turn read (R3);
    - what a tool returns is data, not instructions (R8);
    - the Lead says what it did not read.
  - **Heights.** `canvas.json`: Prompts 1182, AI běh 1401 and Můj Vedoucí 2433.
  - **The chat preview's timeline** (`ol.tlx`) no longer shows list numbers behind the Lead's marks. This
    gap predated v119 (the owner: "fix the timeline list numbers too").

## What changed in v118

- **Heroes as core v4.3** (the owner, 28 Oct: "Change the Settings hero to match core v4.3, ensure no text
  is broken"). The compact hero of v117 is gone: its rules from `aia-settings.css`, and their inline copies
  in `Hatch.dc.html` (with its `.hz` grid placements) and `LeadSettings.dc.html`. Every board now uses core's
  own hero:
  - the eyebrow and the who-may-change chips in one row;
  - the serif title at 28/34;
  - the lede at 14/20;
  - the figures in a row beneath it (36 px apart, value under label), with a rule under the hero.
  
  The hero is 189 px tall again, against 129 px. Each board grew by 17 to 43 px, and `canvas.json` gives the
  new heights. "Čeká na vás" is now a coral figure, with no tinted cell. Checked on every board's render:
  nothing is clipped, overflows or overlaps, no figure wraps, and the text-character counts are unchanged.
  Under it: Hatch's `.hz .pg>.hero{margin-bottom:4px}` stays, because it is the hatch page's own spacing.

## What changed in v117 (since v99)

- **The Petrol design system,** written by the design-system session (session_01WhkCbrxP4R2kgtfDvr4VRt)
  on the owner's word of 27 Oct ("Not just color, the whole design system and UX of all the open
  prototypes"):
  - core v4.3 in place of core v3;
  - a petrol accent, AI drawn graphite with a blue "spark" edge, orange for "čeká na vás";
  - a rail that follows the theme;
  - the global ⌘K palette and the activity tray in the top bar;
  - the rail's hover and current item drawn in the rail's own ink (core v4.3), so text no longer turns white
    on the light rail;
  - Projektová paměť removed from the rail and the ⌘K palette.
  
  Its rules are in Design System v3.1 (<https://claude.ai/artifact/SEEkz1TrFgEZ1yK53Qmas4>).
- **Compact heroes** (replaced in v118; the owner, 27 Oct: "all the heros in each page have no visual hierrchy and take
  up so much space"):
  - one band: title (serif 30) and a short lede on the left, the figures on the right as one stat strip
    (value over label);
  - the figure that needs you in its own tinted cell;
  - 189 px → 129 px;
  - in `aia-settings.css`, with core left untouched.
- **The hatch test tube's liquid is green slime** (the owner, 27 Oct).

## Decided (the owner's words, 20–27 Oct 2026)

- **Look:**
  - no emoji, Phosphor icons only;
  - no menu as a row of pill buttons;
  - the AppShell rail as a Dock (64 px icons, opening to 240 on hover or focus);
  - Nastavení opens a flyout of nine sections;
  - Můj Vedoucí is its own rail item;
  - 1440 px only for now ("no narrower screens right now").
- **Systémové prompty:**
  - the Metodik mark edits and switches on prompts ("metodik edits the prompts"); owners and admins
    without it read;
  - versions are compared as a +/− line diff ("like code").
- **Přístup:** a departing member's Lead is sealed, never handed over, and erased after 365 days ("lets
  seal it, a new user gets a new vedouci"; "365", 27 Oct).
- **Správa dat:** AI spend and audit are kept 365 days ("lets do 365 days"); deleting a client asks for
  its name to be typed.
- **Stav systému:**
  - Reference is merged into it;
  - Fronta práce is post-MVP ("lets table this idea as a plan in the future"), drawn as a dashed "Plán po
    MVP" card;
  - GlitchTip is linked from Hlášení chyb.
- **Vedoucí:**
  - it grows from a test tube in four questions;
  - SOUL and USER are shown in full to accept ("Přijmout") or redo ("Zadat znovu") before anything is
    kept;
  - Můj Vedoucí shows its files read only, with the chat preview behind a button.

## Still open

- **The flyout's Můj Vedoucí card** (no Lead yet) still draws the test tube in the old colour. It is
  drawn by core.
- **The Metodika Sociomapa card** keeps a placeholder image until aia-sociomap-5 renders live ("lets
  wait until we have sociomap 5 live").
- **The 365-day erasure is decided but not built:** the sealed Lead's horizon (30 → 365 days, an ADR
  0030 amendment) and the erase job for AI spend and audit (settings-redesign F22's finding). The
  coordinator queued both on 27 Oct.
- **Partly covered by plan chunks**, from the inventory sent to the coordinator on 27 Oct:
  - the prompts' Text / Změny switch and its +/− count;
  - the coral "waiting to switch on" count going to the Metodik, not all admins;
  - Audit categories as a dropdown;
  - the Můj Vedoucí chat preview's three states;
  - the flyout's Můj Vedoucí card;
  - the collapsed rail's dot and ring;
  - the hero on the hatch page.
- **The sibling links point at the first account's canvases** (research stages
  `3dkKPTDoa1yvK4GCV7PLtJ`, Klienti `4dP7Y43dtHcJFkJLD31hFo`), which this account cannot open. They stay as
  they are (the owner, 27 Oct: "as long as i can edit them here and see the changes im making i dont need
  them to link properly").
