# Policy: Stopping Criteria

Every generated project must have explicit stopping criteria created **before implementation**. This prevents two failure modes: stopping too early (MVP when release was asked) and never stopping (endless improvement).

## Required generated file

```txt
STOPPING_CRITERIA.md
```

Larger projects also include:

```txt
WORKSTREAM_EXIT_CRITERIA.md
RELEASE_GATES.md
```

## Rules

- Create `STOPPING_CRITERIA.md` before implementation.
- Define criteria per actual project workstream — not from a universal checklist.
- Do not force irrelevant layers (a static landing page does not need database criteria).
- Do not skip backend/frontend/design/security analysis when those layers exist.
- Each criterion must have validation evidence.
- Release readiness maps every criterion to pass / conditional pass / fail.
- A workstream cannot be marked done without required artifacts and checks.
- UI workstreams require visual QA evidence.
- Security workstreams require a threat model — or explicit reason why none is needed.

## Possible workstreams

product · research · AI environment · architecture · frontend · backend · database/data model · realtime · AI/LLM · design · visual QA · content/SEO · security · privacy/legal · testing · performance · accessibility · DevOps/deployment · observability · documentation · release readiness.

## Criteria format per workstream

- Done means …
- Required artifacts: …
- Validation evidence: …
- Owner role: …

See `protocols/stopping-criteria.md` for the procedure and `templates/STOPPING_CRITERIA_TEMPLATE.md` for the template.
