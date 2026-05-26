# Protocol: Final Report

The final report is the proof of work. Two files: `GENERATION_REPORT.md` and `RELEASE_READINESS_REPORT.md`. Use the templates in `templates/`.

## `GENERATION_REPORT.md` must contain

- what was generated (file tree summary)
- decisions made and why
- validation matrix (from `protocols/release-readiness.md`)
- vendor artifacts used (with classifications)
- discovery summary
- security summary
- visual QA summary (if UI)
- documentation summary
- known limitations
- missing API keys / access / assets
- next steps for the user

## `RELEASE_READINESS_REPORT.md` must contain

- per-workstream status: required-and-implemented / required-but-blocked / not-required / deferred
- gate-by-gate result (see `protocols/release-readiness.md`)
- evidence pointer per gate (file path, command output, screenshot)
- final verdict: release-ready / conditionally release-ready / blocked
- if blocked: exact blocker list and what the user must provide

## Block rule

If any required gate fails or any required artifact is missing, the project is **blocked from release**. Mark it so in the report and explain exactly why.

## No fake success

Never claim release readiness for a workstream that was not evaluated. Mark "not evaluated" honestly.
