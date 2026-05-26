# Protocol: Implement

Create the smallest correct runnable implementation for the selected project type and stack, plus the AI development layer needed to continue building it.

This is not "always create `src/app/components/api/db`." The AI decides the implementation in the moment based on `PROJECT_BLUEPRINT.md`, `STACK.md`, and `PROJECT_STRUCTURE_DECISION.md`.

## Always create

- project-specific AI layer
- implementation layer for this project
- run instructions
- environment variable examples (`.env.example`)
- tests or validation checks
- security notes
- deployment notes

## Implementation may be

web app · static site · full-stack app · bot · API service · mobile app · native app · CLI · AI workflow · data pipeline · browser extension · desktop app · hybrid system.

## Implementation rules

- Real files, not instructions.
- No irrelevant folders.
- Documented placeholders only where necessary (record them in `RELEASE_READINESS_REPORT.md`).
- Useful comments in every non-trivial file (see `policies/documentation.md`).
- Update memory and context as decisions land.
- Do not introduce dependencies without clear value.
- Keep secrets out of source.
- Typed code when the ecosystem supports it.
- Every feature maps to PRD requirements.
- Every assumption documented.

## During implementation

- Pause for visual QA after each major UI milestone (see `protocols/visual-qa.md`).
- Update `DOCUMENTATION_MATRIX.md` and code comments in the same pass as code.
- Mark every check as it passes/fails in `GENERATION_REPORT.md`.
- Record decisions in `memory/decisions.md`.

## Done check

The work is not "done" until stopping criteria in `STOPPING_CRITERIA.md` are met. See `protocols/release-readiness.md`.
