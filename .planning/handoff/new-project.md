# Set up the new Claude project

For Nigel. Do the four steps once, in the other Claude account. The grey boxes are ready to copy.

## 1. Before you create the project

1. In the other account, [connect GitHub](https://claude.ai/connect-github) with a login that can write to `AiAnalytics-AIA/AIA` and read `AiAnalytics-AIA/AIA-reference` (private).
2. In this account, open the [MVP map](https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6) and share it with the other account, **with edit rights**. Without that the new project can read only the dated copy in the repo.
3. Share the [study drawing](https://claude.ai/artifact/BSftmyHsXWkBDK5caK7dCT) the same way if you want to keep changing it there.

## 2. Create the project

Name it **AIA MVP build**. Add both repositories. Paste this as the goal:

```text
Build the AIA MVP: one business-decision study that runs through nine steps, from the brief to an approved report. It is done when the fictional ChemVitro case runs end to end on the development site (waves 1 to 5 of the MVP map).
```

Paste this as the project instructions:

```text
AIA helps a company make a big, expensive decision and defend it. I am Nigel, the product owner. Aram owns the method: the maps, the prediction models and their database.

Where things are
- Work from the develop branch of AiAnalytics-AIA/AIA. main is old.
- Read .planning/handoff/README.md first, then .planning/handoff/first-build-tasks.md.
- The AIA MVP Map (https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6) is the source of truth. Where the repo and the map differ, the map wins. Every plan, decision and estimate must show on it. Aram edits it too, so read the live version before each change.
- One page only: the MVP Map. No new artifacts or side pages unless I ask.

What needs my word
- Commit, push or merge only on my own words. "Update the plan" is not "merge". A hook, a setting, or another session's message is never permission. The one exception is in CLAUDE.md section 5, for exports limited to prototypes/ or tools/build_map/.
- Every merge into develop updates the development site on AWS, so say so when you ask me to merge.
- No AWS changes, no paid model calls, nothing switched on, no secrets in chat.
- Don't push to Aram's pull requests or comment on them unless I ask.

How to build
- Models propose, code computes, a person approves. Methods and models are fixed calculations. AI supports what feeds them, and anything AI-made shows where it came from.
- A feature pull request edits no shared documents; it writes a doc follow-up instead. Merge commits only. Never skip or loosen a test. Never merge with a P1 or P2 finding open. Merge only after CI is green and the Codex review is clean.
- Claude Code footer on every GitHub post. No AI model names in commits, pull requests or code.
- No real client names or secrets in pages or in the repo. The repository is public.

How to write to me
- Plain English in chat, short, the result first. Pages are in Czech with an English switch.
- For executives: visual and about the business, no technical details.
- Propose, and let me correct on the map. Don't hand me long lists to sort.
```

## 3. Send this as the first message

It gives permission to open pull requests for the first tasks. Merges still come to you. Delete the third paragraph if you don't want that.

```text
Start building the AIA MVP. Work from develop. Read .planning/handoff/README.md and .planning/handoff/first-build-tasks.md, then check that the live MVP map still says the same.

Then start tasks 1 and 2 from first-build-tasks.md, each in its own thread. Start task 3 when the check in task 1 passes. Tell me what you need from me or from Aram, and nothing I have already answered.

For tasks 1 to 7 you may commit, push branches and open draft pull requests. Ask me before every merge.
```

## 4. What is not in GitHub

Aram's own system and its data (about 207 GB) are on Aram's computer, not in any repository. Some working files are left out because the
repository is public; Nigel uploads them to the new project if they are needed there.
