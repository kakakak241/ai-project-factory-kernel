# Roles

Roles are perspectives the AI adopts sequentially during a project. The AI works in a single context — it does not spawn separate agents. Each role file describes when to activate, what to do, what to produce, and which policies/protocols apply.

## Sequence (typical)

1. `classifier.md`
2. `researcher.md`
3. `product.md`
4. `vendor-curator.md`
5. `ai-environment.md` (Tier 2–3; skip or minimal for Tier 1)
6. `architect.md`
7. `designer.md`
8. `stopping-criteria.md` — **before any implementation**
9. `frontend.md` / `backend.md` (as needed)
10. `security.md`
11. `qa.md` + `visual-qa.md`
12. `performance.md` (when relevant)
13. `devops.md`
14. `documentation.md`
15. `release.md`

Skip roles whose workstream is not in the project.

## Handoff format

When switching roles, briefly record:

goal · current state · relevant files · decisions made · constraints · open questions · risks · next action.

This goes in `context/compressed-context.md` or as inline notes during the session.
