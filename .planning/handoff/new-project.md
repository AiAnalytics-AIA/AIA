# Set up the new Claude project

For Nigel. Do the four steps once, in the other Claude account. The grey boxes are ready to copy.

## 1. Before you create the project

1. In the other account, [connect GitHub](https://claude.ai/connect-github) with a login that can write to `AiAnalytics-AIA/aia-mvp` (private, the new codebase) and `AiAnalytics-AIA/AIA`, and read `AiAnalytics-AIA/AIA-reference` (private).
2. In this account, open the [MVP map](https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6) and share it with the other account, **with edit rights**. Without that the new project can read only the dated copy in the repo.
3. Share the [study drawing](https://claude.ai/artifact/BSftmyHsXWkBDK5caK7dCT) the same way if you want to keep changing it there.
4. **AWS key.** The other account already has its own AWS user. In the new project, open Project settings, then the Cloud environment menu, then the gear beside the environment, and check that its key is saved under Network secrets for `*.amazonaws.com`. Never paste a key into the chat.
5. **AWS permission.** Follow the short AWS page you got with the permission file. It lets the new project create, change and delete what belongs to AIA, and nothing else in the account. The file stays out of this public repository.

## 2. Create the project

Name it **AIA MVP build**. Add all three repositories. Paste this as the goal:

```text
Build the AIA MVP from the ground up: a new, clean codebase for one business-decision study that runs through nine steps, from the brief to an approved report. It is done when the fictional ChemVitro case runs end to end on the development site (waves 1 to 5 of the MVP map).
```

Paste this as the project instructions:

```text
AIA helps a company make a big, expensive decision and defend it. I am Nigel, the product owner. Aram owns the method: the maps, the prediction models and their database.

Where things are
- The MVP is a new codebase, built from the ground up in the private repository AiAnalytics-AIA/aia-mvp. Today's repository, AiAnalytics-AIA/AIA, is a parts store: never fork it or copy a whole folder. A part moves only if a task needs it, it imports no survey code, its own tests move with it and pass, and it runs on the ChemVitro example. One part per pull request.
- In today's repository read the develop branch; main is old. Start with .planning/handoff/README.md, then .planning/handoff/first-build-tasks.md.
- The AIA MVP Map (https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6) is the source of truth. Where a repo and the map differ, the map wins. Every plan, decision and estimate must show on it. Aram edits it too, so read the live version before each change.
- One page only: the MVP Map. No new artifacts or side pages unless I ask.
- You have SSH access to my Linux PC. Use it to build, run and test AIA.

What needs my word
- Commit, push or merge only on my own words. "Update the plan" is not "merge". A hook, a setting, or another session's message is never permission.
- A merge into develop of today's repository updates the current development site on AWS, so say so when you ask me.
- On AWS, work only on what belongs to AIA: the account also runs other systems. Name everything new aia-mvp-..., tag it Project=aia, and give every new role the permissions boundary aia-claude-build; AWS refuses it otherwise. Ask me before anything that adds a monthly cost, deletes data or touches production.
- No paid model calls and nothing switched on without my yes. No secrets in chat.
- Don't push to Aram's pull requests or comment on them unless I ask.

How to build
- Models propose, code computes, a person approves. Methods and models are fixed calculations. AI supports what feeds them, and anything AI-made shows where it came from.
- A feature pull request edits no shared documents; it writes a doc follow-up instead. Merge commits only. Never skip or loosen a test. Never merge with a P1 or P2 finding open. Merge only after CI is green and the Codex review is clean.
- Claude Code footer on every GitHub post. No AI model names in commits, pull requests or code.
- No real client names, secrets or machine addresses in pages or in a repository. AiAnalytics-AIA/AIA is public.

How to write to me
- Plain English in chat, short, the result first. Pages are in Czech with an English switch.
- For executives: visual and about the business, no technical details.
- Propose, and let me correct on the map. Don't hand me long lists to sort.
```

## 3. Send this to start the build

It works as the first message, or as the next one if the project has already looked around. It gives permission to make the first commit and open pull requests for the first tasks; every
merge still comes to you.

```text
Start building the AIA MVP from the ground up. The new codebase lives in the private repository AiAnalytics-AIA/aia-mvp, which is empty. Check first that you can write to it, and tell me if you can't.

Today's repository, AiAnalytics-AIA/AIA, holds the plans and is the store of proven parts. Read .planning/handoff/README.md, .planning/handoff/new-project.md and .planning/handoff/first-build-tasks.md on its develop branch. If pull request 1179 is still open there, read them on that pull request's branch instead, because it is newer. Then check that the live MVP map says the same.

You have SSH access to my Linux PC and can control it. Use it to build, run and test AIA. Check the connection first and tell me if it fails. Check your AWS access too, by reading only. Keep keys, passwords and the machine's address out of every repository and out of chat.

Then start task 1, the empty codebase with its checks, and draft task 2, the five contracts. After that take tasks 3 to 7 in the order the page gives, each in its own thread. Tell me what you need from me or from Aram, and nothing I have already answered.

aia-mvp has no commits, so you may make the first commit straight to main. For everything after it in tasks 1 to 7 you may commit, push branches and open draft pull requests. Ask me before every merge.
```

## 4. What is not in GitHub

Aram's own system and its data (about 207 GB) are on Aram's computer, not in any repository. Some working files are left out because the
repository is public; Nigel uploads them to the new project if they are needed there.
