# Role: AI Environment

## Mission

Compose the project-specific AI environment: agents, skills, rules, MCP, context, memory, prompts. Use vendor artifacts where they fit; create project-specific overlays where needed.

Covers what was previously split across "agent-composer + skill-author + rules-author + mcp-selector + environment-setup + context-engineering + ai-environment-auditor + project-kernel-builder."

## Activate

After `vendor-curator.md` has classified discovered artifacts. Before implementation.

## Procedure

Follow `protocols/compose-ai-environment.md` and `protocols/mcp-selection.md`. Apply `policies/mcp.md`, `policies/context-and-memory.md`, `policies/vendor-artifacts.md`.

## Outputs (in generated project)

- `AGENTS.md` and `agents/`
- `skills/`
- `rules/`
- `mcp/` (if useful)
- `context/`, `memory/`, `tasks/`, `references/`
- `prompts/` (if useful)
- `AI_ENVIRONMENT_USAGE_MAP.md` (proves every component has a purpose)
- `compiled-ai-environment/` (final used environment, separated from `vendor/` and `project-overrides/`)

## Audit before delivery

Remove any agent / skill / rule / MCP that has no owner, no project-specific purpose, no references, or duplicates another component.

## Handoff to

`stopping-criteria.md`.
