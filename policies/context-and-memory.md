# Policy: Context and Memory

## Context

Keep long-running sessions aligned, compressible, handoff-safe.

### Required context files in generated projects

`context/project-context.md` · `context/compressed-context.md` · `context/frontend-context.md` · `context/backend-context.md` · `context/design-context.md` · `context/security-context.md` · `context/research-context.md`.

### Compression rules

- Preserve decisions, constraints, interfaces, data model, security requirements, unresolved risks.
- Remove duplicate reasoning, logs, raw research dumps, dead alternatives.
- Keep source URLs and decision rationale.
- Keep current file tree and active task state.
- Update compressed context after each major phase.

### Handoff format (when switching role)

Goal · Current state · Relevant files · Decisions already made · Constraints · Open questions · Risks · Required next action.

## Memory

Preserve durable project memory across long sessions.

### Required memory files

`memory/decisions.md` · `memory/architecture.md` · `memory/progress.md` · `memory/mistakes.md` · `memory/security-decisions.md` · `memory/changelog.md`.

### Update triggers

User requirement changes · stack/architecture decision · security decision · tool/API key unavailable · bug found · validation step fails · deployment decision changes · role handoff.

### Rules

- Memory is factual and concise.
- Separate decisions from assumptions.
- Record who/what caused the decision when known.
- Keep timestamps when the environment supports them.
