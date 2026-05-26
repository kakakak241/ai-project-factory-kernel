# Protocol: Create Stopping Criteria

Create explicit stopping criteria for every project **after** the prompt is understood and **before** implementation begins.

Purpose: prevent two failure modes — stopping too early with an MVP when release was asked, and never stopping because the AI keeps improving forever.

## Required generated file

```txt
STOPPING_CRITERIA.md
```

Larger projects also:

```txt
WORKSTREAM_EXIT_CRITERIA.md
RELEASE_GATES.md
```

## Pick workstreams that exist in this project

Possible workstreams:

product · research · AI environment · architecture · frontend · backend · database/data model · realtime · AI/LLM · design · visual QA · content/SEO · security · privacy/legal · testing · performance · accessibility · DevOps/deployment · observability · documentation · release readiness.

Do not force irrelevant criteria. A static landing page does not need database criteria. A backend API does not need premium visual QA without UI.

## Criteria format per workstream

- Done means …
- Required artifacts: …
- Required checks: …
- Minimum quality bar: …
- Blockers: …
- Non-goals: …
- Validation method: …
- Owner role: …
- Evidence required: …

## Stop decision per workstream

A workstream may be marked complete only when:

- all required artifacts exist
- validation passed or limitation is documented
- blockers resolved or explicitly accepted
- the release role accepts the result

## Evidence over claims

Do not write "done" without evidence. Evidence can be:

- passing command output
- screenshot path
- test report
- source file path
- generated doc
- documented manual check
- explicit limitation

## Release stop

The full project can stop only when `RELEASE_READINESS_REPORT.md` maps each workstream to pass / conditional pass / fail.

## Documentation and comments as criteria

Every project's stopping criteria must include documentation and code-comment criteria. Examples:

- Frontend not complete until important components and interaction logic are commented.
- Backend not complete until services, API handlers, schemas, and security-sensitive logic are commented.
- Design not complete until design decisions are documented or explicitly omitted.
- Deployment not complete until deployment docs match generated config.
- AI environment not complete until future-agent handoff documentation exists for non-trivial projects.

See `templates/STOPPING_CRITERIA_TEMPLATE.md`.
