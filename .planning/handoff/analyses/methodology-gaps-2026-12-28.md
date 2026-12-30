# AIA methodology gaps in the drawn study

Dec 28, 2026 · @Nigel

The drawn study handles data, sources, ranges and simulation well. The gaps are in how it reaches the verdict and in the newer method, which is only partly on the screens. There are ten gaps. All of them fit into the existing ten screens, so no new step is needed.

This compares the [study drawing](https://claude.ai/artifact/BSftmyHsXWkBDK5caK7dCT) with the [MVP Map](https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6), Aram’s method pages on it, and the methodology document of 9 November (v5, in the repository). The figures come from the fictional ChemVitro example report.

## Six gaps that can change the recommendation

| # | What is missing | Why it matters in ChemVitro | How to include it | On the map today |
| --- | --- | --- | --- | --- |
| 1 | **Keep buying is never scored.** The brief has nine options; Results scores eight. | With the drawn priorities, keep buying would score about 50, above Eschfeld (41.5). If saving money mattered least, it would beat every site. | Results answers two questions in order: is building better than buying, and if so, where? Buying gets its own row. | Not stated |
| 2 | **What would flip the verdict.** Results asks about the Hanshin price but does not show the price at which building stops paying. | At the 2025 average price of EUR 1,296/t, every site loses money at the median. At EUR 1,470/t, the low end of our own input range, buying outscores every site. The drawn report’s first page names only the Opole condition. | A “what would change this” panel in Results, with the flip value of each decisive input. The price becomes a second condition on the report’s first page. | Optional |
| 3 | **A rule for a tie.** | The screen calls a gap of 0.5 points unsettled and 3.3 points settled, but no rule says where the line is. | Set the tie rule in the Brief and lock it with the goals. Two options are tied if the simulation cannot separate them or the gap is below the agreed size. | Open question (Q-TIE) |
| 4 | **Rules for scales, weights and overlap between goals.** | See the three checks below. | Three automatic checks before the goals lock, in the Brief. | Not there |
| 5 | **The investment limit is tested on one number.** | Eschfeld is out at EUR 175.5M against a limit of 175M. Wendelstedt passes at 171.8M, yet has a 44% chance of going over. Odrzyca has 8%. | Show the chance of crossing each limit. The client says in the Brief how much chance is acceptable. | Not there |
| 6 | **A second person checks the model.** | The same person can accept the inputs, run the study and approve the report. A repeatable calculation can still be the wrong one. | Five review questions before Approve in the Report, answered by a named person who did not build the study. | Optional |

### The three checks behind gap 4

- **Weights ignore the amounts.** The client compares real amounts, but only the direction of each answer is used. Three “equally important” answers give 33/33/33, while the amounts shown imply about 41/32/27. AIA should work out every set of weights that fits the answers and say whether the winner holds across all of them. With the drawn answers it does: Odrzyca stays first.
- **The savings scale is too short.** It ends at EUR 150M, but at a 6% rate the three leading sites save 178 to 187M. If scores are cut off at the end of the scale, Kamenec overtakes Odrzyca. The scale must cover all three rates.
- **Goals overlap.** Across the eight sites, saving and big-loss risk rank almost identically (correlation −0.99), and together they carry 83% of the weight. A late start is also already paid for inside the saving. Each goal should state what it adds that the others do not.

## Four parts of the new method with no proper place on the screens

| # | What is missing | Why it matters | How to include it | On the map today |
| --- | --- | --- | --- | --- |
| 7 | **The indicator table.** This is the core of the 13 November method: one table of options by indicators, each with a source, direction, weight and comparison range. | The goals map now rests on three rows. Aram’s checks found groups reliably from ten indicators. Most of AIA’s past client work also used such a table. | A “what we compare the options on” table in Data, with about ten rows grouped under the goals. It feeds the goals map. A row already counted in the saving is marked and adds nothing to the score. | Optional |
| 8 | **The list of questions the study must answer.** | The Model step shows which of Aram’s models may answer, but the questions come from nowhere. | The Brief ends with the questions and their type. Each goes to a tested model, the study’s own model or research. | In the MVP scope, not drawn |
| 9 | **Research on the client’s business, and a check of the options.** | You decided that research covers market, competitors, pain points and profit levers. The drawn questions are almost all technical. Nobody asks whether an option is missing, such as a second supplier. | A client-context block in Research, plus one step: “is an option missing?” A new option goes back to the Brief for approval. | Research is needed; the options check is not there |
| 10 | **How expert judgement is collected.** | The chance of emission offsets decides the start date, yet it is a single 20% from one person with no document. | In Assumptions, a decisive judgement needs a low and high value, a reason and, where possible, a second person. | Optional, in part |

## The method itself needs one current version

The sources disagree, so a builder could follow the wrong one. I recommend settling these four points first and putting them on one method page on the map.

| Point | The sources say | Recommendation |
| --- | --- | --- |
| Who picks the winner | v5: a rule with cut-offs. Your decision of 28 December: goals and priorities. | Goals and priorities. Mark that part of v5 as replaced. |
| Close together on a map | 13 November: same pattern. Aram, 8 December: similar level and pattern. | Aram’s rule, as you chose on 14 December. |
| A missing value | Sociomap: leave it out. v5: never compare options on different weights. | Leave it out on a map. In the verdict, show a range and call the result unsettled if the gap could change it. |
| Limits and the score | An average can hide a crossed limit. | Keep limits outside the score, as drawn. |

The third point and gaps 3, 4 and 7 need the methodologist’s agreement.

## How the figures were checked

I recalculated the scores from the example report’s rounded results, using the drawn scales and weights. For keep buying I assumed a saving of 0, no big-loss risk and no late start. That last assumption is generous, because buying carries its own supply risk, so the client should set it. The result at EUR 1,470/t uses the best values the report gives for any site at that price, and assumes the German sites do no better on big-loss risk.
