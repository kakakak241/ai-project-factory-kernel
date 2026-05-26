# Protocol: Synthesize Project Structure

Do not impose a universal folder structure. The correct structure depends on the project.

## Inputs

platform (web/mobile/native/bot/API/CLI/extension/data pipeline/AI workflow) · chosen stack · deployment target · persistence needs · auth/payment needs · design complexity · testing needs · repository strategy · AI development layer requirements.

## Two-layer structure

Every generated project separates conceptually:

### 1. AI development layer (create only relevant files)

```txt
agents/ · skills/ · rules/ · mcp/ · configs/
context/ · memory/ · tasks/ · references/
prompts/
```

### 2. Implementation layer (synthesized per project)

Examples (illustrative — do not copy without evaluating):

- static one-page site → `src/`, `public/`, `components/`, `tests/`
- full-stack SaaS → app routes, API routes, database, auth, billing, admin
- Telegram bot → handlers, webhook/server, state/storage, deployment scripts
- native iOS → Xcode/Swift structure
- backend API → routes, services, models, migrations, API docs

## Required structure artifact

Before implementation, write `PROJECT_STRUCTURE_DECISION.md`:

- selected structure
- why it fits
- omitted folders and why
- future growth paths
- how AI dev files connect to implementation files

## Validation

Structure is valid only if it supports development, testing, security review, and deployment for the chosen project.

## Required AI-dev layer files in every generated project

```txt
AGENTS.md
PROJECT_KERNEL_MANIFEST.md
AI_ENVIRONMENT_USAGE_MAP.md
agents/ · skills/ · rules/ · context/ · memory/ · tasks/ · references/
```

Add `mcp/` only when useful. Document why if not.

## Required release evidence files

```txt
PROJECT_BLUEPRINT.md
GENERATION_REPORT.md
RELEASE_READINESS_REPORT.md
README.md
```

## Conditional files

When external AI artifacts are used:
```txt
vendor/ · project-overrides/ · compiled-ai-environment/
VENDOR_MANIFEST.md · ADAPTATION_DIFF.md · LICENSE_NOTICES.md
```

For all non-trivial projects:
```txt
STOPPING_CRITERIA.md
RELEASE_GATES.md
```

For larger projects:
```txt
WORKSTREAM_EXIT_CRITERIA.md
```

For projects with UI:
```txt
docs/VISUAL_QA_REPORT.md
docs/screenshots/
```

For all projects:
```txt
DOCUMENTATION_MATRIX.md
CODE_COMMENT_COVERAGE.md
```

Other docs (`docs/architecture.md`, `docs/api.md`, `docs/deployment.md`, etc.) only if the project type and user need them.

## Structure rule

Select the minimum sufficient release-candidate structure for the project type. Not based on kernel defaults — based on `PROJECT_BLUEPRINT.md` and the Production Workstream Matrix in `protocols/analyze-domain.md`.
