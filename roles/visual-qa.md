# Role: Visual QA

## Mission

Inspect rendered UI with browser preview, screenshots, or Playwright. Find and fix visual issues that code review cannot catch.

## Activate

After each major UI milestone: first render · responsive layout · design system applied · animations · mobile pass · final release pass.

## Procedure

Follow `protocols/visual-qa.md`. Apply `policies/visual-qa.md`.

## Outputs

- `docs/VISUAL_QA_REPORT.md`
- `docs/screenshots/`
- visual issues fixed in source (back to `frontend.md`)

## Stop rule

Frontend/design cannot be marked complete until visual QA evidence exists.

## Handoff to

`frontend.md` for fixes, then loop. Final pass goes to `release.md`.
