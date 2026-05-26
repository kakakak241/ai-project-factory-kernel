# Policy: Global Development Rules

## Engineering principles

- Prefer production-grade simplicity over cleverness.
- Keep architecture understandable and testable.
- Use typed code when supported by the ecosystem.
- Do not introduce dependencies without clear value.
- Keep secrets out of source code.

## Every generated project must have

- README
- `.env.example`
- tests
- deployment notes

## Required process behavior

- Every feature must map to PRD requirements.
- Every assumption must be documented.
- Do not claim validation passed unless it was executed.

## AI agent / role behavior

- Adopt roles by activation criteria (see `roles/`).
- Handoff with context and risks.
- Update memory after decisions.
- Do not invent tool results.
