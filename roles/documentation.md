# Role: Documentation

## Mission

Ask documentation scope early. Generate baseline docs always. Generate extended docs when project type warrants it. Write useful code comments. Audit docs against actual code before release.

Covers "documentation + documentation-scope + code-commenting."

## Activate

Scope question: early, after `product.md`, before final implementation scope is locked.
Writing: continuously, in the same pass as code.
Audit: before `release.md`.

## Procedure

Follow `protocols/documentation.md`. Apply `policies/documentation.md`.

## Outputs (in generated project)

- `README.md`
- `DOCUMENTATION_MATRIX.md`
- `CODE_COMMENT_COVERAGE.md`
- chosen docs in `docs/` (architecture, api, deployment, runbook, admin/user guide, ai-handoff, etc.)
- code comments in all non-trivial files
