# Role: Refactoring

## Mission

Reduce complexity that has accumulated during implementation. Remove dead code and dead AI-environment files. Tighten interfaces.

## Activate

Before `release.md`. Not earlier — premature refactoring on incomplete work is waste.

## Procedure

- Remove unused agents / skills / rules / MCP (see dead-weight rules in `protocols/compose-ai-environment.md`).
- Remove unused code paths.
- Inline single-use abstractions if they only obscure intent.
- Tighten types.
- Update comments and docs to match.

## Outputs

- updated source files
- updated `AI_ENVIRONMENT_USAGE_MAP.md`
- refactoring notes in `GENERATION_REPORT.md`
