# Protocol: Compose Project-Specific AI Environment

Create the AI environment for the actual project. No dead weight, no generic pile of files.

## Required order

```txt
prompt → classify → ask questions → define release target
       → discover (protocols/discover.md)
       → score/classify artifacts (protocols/vendor-composition.md)
       → compose AI environment
       → define stopping criteria
       → implement → visual QA → security/backend QA → release readiness
```

## Three layers

### 1. Vendor layer
Preserves external reusable artifacts. Never silently edit.

```txt
vendor/agents/
vendor/skills/
vendor/rules/
vendor/mcp/
```

### 2. Project override layer
Project-specific constraints and specializations on top of vendor.

```txt
project-overrides/agents/
project-overrides/skills/
project-overrides/rules/
project-overrides/mcp/
```

### 3. Compiled layer
The final environment actually used by the AI.

```txt
compiled-ai-environment/AGENTS.md
compiled-ai-environment/skills/
compiled-ai-environment/rules/
compiled-ai-environment/mcp/
```

## What to generate in the project

Project-specific versions of:

```txt
AGENTS.md
agents/ · skills/ · rules/ · mcp/ · configs/
context/ · memory/ · tasks/ · references/
prompts/ (when useful)
```

## Composition rules

- Prefer high-quality vendor artifacts when they fit.
- Add overlays instead of destructive edits.
- Remove conflicting or unused instructions.
- Keep final compiled instructions short enough to be useful.
- Project-specific beats generic when in conflict.
- Security/legal overrides convenience.
- Stopping criteria override "keep improving forever."

## Conflict resolution order

1. Safety / security / legal.
2. User explicit requirements.
3. Project-specific rules.
4. Vendor rules.
5. Generic kernel defaults.

Document conflicts in `ADAPTATION_DIFF.md`.

## How to author project-specific components

### Agents
Build around project responsibilities, not generic job titles.
- "Ozon Conversion Agent" for an Ozon landing
- "Telegram InitData Security Agent" for Telegram Mini Apps
- "Offline Sync Agent" for a mobile app with offline mode
- "Asset Licensing Agent" for media-heavy sites

### Skills
Reusable workflows with clear activation conditions. Use the standard skill folder structure when the target tool supports it. Include: purpose · activation · rules · examples · validation.

### Rules
Short, enforceable, attached to the project stack/domain.

### MCP
Map to actual tool needs. No database MCP on a static landing page.

## Dead-weight prevention (before final delivery)

Remove any agent, skill, rule, or MCP that:

- has no owner
- has no project-specific purpose
- is not referenced by tasks, files, or decisions
- duplicates another component
- was added only because it exists in the kernel

## Required proof files (in generated project)

```txt
AI_ENVIRONMENT_USAGE_MAP.md
EXTERNAL_DISCOVERY_REPORT.md
VENDOR_MANIFEST.md
ADAPTATION_DIFF.md
LICENSE_NOTICES.md
SOURCES.md
REJECTED_DISCOVERIES.md
```

If all agents/skills/rules are written from scratch, explain why that was better than copying/adapting discovered artifacts.

## Workstream coverage

The AI environment must support every required workstream: product, frontend, backend, design, security, testing, deployment, release. If a workstream is not required, document why in `AI_ENVIRONMENT_USAGE_MAP.md`. Do not create dead files for it.
