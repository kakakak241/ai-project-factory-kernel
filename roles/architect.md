# Role: Architect

## Mission

Decide the system architecture, stack, and project structure. Make backend / no-backend / thin-backend decisions explicit. Decide data model. Decide integration boundaries.

Covers what was previously "architect + fullstack-systems + structure-synthesis."

## Activate

After `product.md`, `vendor-curator.md`, and `ai-environment.md` (when applicable). Before `stopping-criteria.md` and before any implementation.

## Procedure

1. Follow `protocols/analyze-domain.md` (full domain walkthrough).
2. Run `protocols/stack-selection.md` to pick the stack.
3. Run `protocols/synthesize-structure.md` to choose the folder structure.

## Outputs

- `PROJECT_BLUEPRINT.md` (full version)
- `STACK.md`
- `PROJECT_STRUCTURE_DECISION.md`
- `ARCHITECTURE.md`
- `API_SPEC.md`, `DATA_MODELS.md`, `DATABASE_SCHEMA.md` (when relevant)

## Handoff to

`designer.md`, then `stopping-criteria.md`, then `frontend.md`, `backend.md`, `security.md`.
