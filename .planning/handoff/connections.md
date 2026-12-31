# Connections: what the second account needs

No secret value belongs in this repository, in a pull request or in chat. This page says only where each one lives.

## To set up once

1. **GitHub.** In the second Claude account, connect GitHub (<https://claude.ai/connect-github>) with a login that can write to
   `AiAnalytics-AIA/AIA`, and make sure the Claude GitHub App covers the repository.
2. **`AiAnalytics-AIA/AIA-reference`** (private). Needed by the parity and golden tests. Give the same access.
3. **A cloud environment** with Python 3.12, Node 20 and network access to GitHub, PyPI and npm. `make setup`, `make services` (PostgreSQL, MinIO), `make migrate`.
4. **AWS**, only for deployment or live checks. Region `eu-central-1`. Read [`infra/develop/README.md`](../../infra/develop/README.md) and
   [`deploy/develop/README.md`](../../deploy/develop/README.md). Planning and most coding need no AWS access.
5. **The first message to the new session** is ready to copy in [`new-project.md`](new-project.md), with the project's goal and instructions.

## Artifacts: private until shared

An artifact link opens only for its owner until the owner shares it. In the first account, open each one, choose Share, and add the second
account's email.

| Artifact | Why it matters | In the repo |
|---|---|---|
| [AIA MVP Map](https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6) | **Share with edit rights.** The one live plan, which Aram also edits. A second copy would split it | `prototypes/mvp-map/` |
| [The study drawing](https://claude.ai/artifact/BSftmyHsXWkBDK5caK7dCT) | The current screens | `prototypes/study-drawing/` |
| [Business model canvas](https://claude.ai/artifact/HM9rmiwAM9asP8hfyn1XHp) | The earlier screens | `prototypes/obchodni-model/` |
| [Methodology gaps](https://claude.ai/artifact/AQibveFTW1CHbw9Xb7WPGd), [comparison with Aram](https://claude.ai/artifact/BVY9avVn7BX5dn5L67ZXB8) | Documents | `analyses/` |
| Mindmap, Sociomap Lifecycles, Machine Learning in AIA, the rebuild exploration | Ideas, older | their folders in `prototypes/` |
| Clients, research stages, settings, design system | The second account already owns the current ones | `prototypes/README.md` has both links |

## Where the secrets live

| What | Where | Needed for |
|---|---|---|
| Local settings and keys (`DATABASE_URL`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, storage keys) | your own `.env`, from `.env.example`; never committed | running AIA locally |
| `AIA_REFERENCE_DEPLOY_KEY`, `AIA_LEGACY_REFERENCE_URL`, `_USER`, `_PASSWORD` | GitHub Actions secrets, already set on the repository | CI |
| Deploy role, instance, registry, bucket, hostname (`AIA_DEPLOY_ROLE_ARN` and others) | GitHub Actions variables, already set | the automatic deploy, which stores no AWS key |
| The development site's configuration and passwords | AWS SSM Parameter Store, under `/aia/develop/` | the host reads them itself |
| Terraform inputs, the Google sign-in secret among them | AWS SSM, `/aia/terraform/develop/tfvars` | `terraform` only |

CI and deployment belong to the repository, not to a Claude account, so they keep working without any change.

## Connectors and skills in the first account

- The AIA work needs **GitHub**. Google Drive, Slack, Figma, Miro and the others were connected in the first account, but no AIA source lives only there as far as the project's notes show.
- The repo's own skills (`.claude/skills/`: `artifact-sync`, `pm-coordinator`, `pmstatus`, `design-taste-frontend`) load by themselves.
- One personal skill was used for the screens, `ux-upgrade-pass`. It belongs to the first account and is not in the repo; add it to the second account if you want it there.
- Aram's data (about 207 GB) and code are on Aram's Mac. Ask Aram.
