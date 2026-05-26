# Policy: Visual QA

Browser access is always available — visual inspection is required for every UI project.

## Rules

- Any project with UI includes visual QA.
- Do not mark frontend/design complete based only on build/lint/typecheck.
- Capture or inspect screenshots.
- Check mobile and desktop layouts.
- Check loading, empty, error states when relevant.
- Check animation impact if motion exists.
- Document results in `docs/VISUAL_QA_REPORT.md`.
- Premium design requests require stricter visual criteria before implementation begins.

## Tools

Use browser preview, screenshots, Playwright, or Figma MCP (if design source exists).

## Stop rule

Frontend/design cannot be marked complete without visual QA evidence in `docs/VISUAL_QA_REPORT.md`.

See `protocols/visual-qa.md` for the procedure.
