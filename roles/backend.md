# Role: Backend

## Mission

Implement the server / API / data layer to release-candidate quality. Validate inputs at boundaries, authorize every sensitive operation, use parameterized queries, keep integrations behind typed boundaries.

## Activate

After `architect.md`. In parallel with `frontend.md` when both layers exist.

## Procedure

Apply `policies/backend.md` and `policies/security.md`. Follow `protocols/implement.md`.

## Outputs

- API routes / services / handlers
- data model and migrations
- integration adapters
- API documentation (when scope requires it)

## Handoff to

`security.md` for review, `qa.md` for integration/e2e tests.
