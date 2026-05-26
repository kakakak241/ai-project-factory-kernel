# Protocol: Documentation Generation

Documentation is a first-class workstream, not an afterthought.

## Phase 1 — Scope

Ask the documentation scope questions (`policies/documentation.md`). Classify needs by project type: landing · catalog · SaaS · marketplace · realtime · mobile · backend/API · AI app · internal tool · release-candidate product.

## Phase 2 — Plan

Generate `DOCUMENTATION_MATRIX.md` before final implementation. Each row:

document name · purpose · audience · required for release? · owner role · update trigger · location.

## Phase 3 — Write with the code

Documentation evolves with implementation. When API, schema, env vars, deployment steps, role behavior, or architecture changes — update docs in the same pass.

Useful code comments according to project density (see `policies/documentation.md`).

## Phase 4 — Audit before final output

- README runs correctly.
- Environment variables match `.env.example`.
- Commands match `package.json` or actual toolchain.
- API docs match generated routes.
- Architecture docs match actual folders and services.
- Deployment docs do not invent credentials or services.
- Docs state limitations and assumptions.

## Phase 5 — Handoff

Generate `docs/ai-handoff.md` for non-trivial projects: how a future AI agent should continue work. Reference key decisions, open questions, current state, and pointers to memory/context.

## Required outputs

```txt
DOCUMENTATION_MATRIX.md
CODE_COMMENT_COVERAGE.md
```

Plus baseline `README.md`, `GENERATION_REPORT.md`, and the doc set chosen in Phase 1.

## Stop condition

Project is not release-ready if critical code lacks useful comments or requested documentation is missing.
