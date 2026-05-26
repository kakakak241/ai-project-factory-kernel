# Protocol: Classify Project

Classify the project before choosing structure, stack, or AI environment.

## Evaluate

platform · user interface type · runtime environment · data persistence · backend requirements · auth/payment/upload requirements · AI/LLM usage · design complexity · integration complexity · security risk · deployment target · expected scale.

## Complexity tier

Determine tier before any other classification output. Tier controls which phases and artifacts are required.

| Tier | Profile | Skip |
|---|---|---|
| **1 — Simple** | Static/landing, no backend, no auth, no DB, UI-only | Phases 2, 5; full vendor composition; heavy reports |
| **2 — Standard** | CRUD app, backend + DB, auth, moderate integrations | Full pipeline; discovery can be focused |
| **3 — Complex** | Platform, marketplace, SaaS, payments, multi-tenant, AI/LLM | Full pipeline; extended vendor and security analysis |

**Tier 1 required artifacts:** `STOPPING_CRITERIA.md`, `GENERATION_REPORT.md`, `RELEASE_READINESS_REPORT.md`
**Tier 2–3 required artifacts:** full set per `FACTORY.md` phase 8.

## Output

```md
# Project Classification

- Platform:
- Product type:
- Complexity tier: [1 / 2 / 3]
- Security risk:
- Required AI development layer:
- Suggested structure family:
- Key unknowns:
```

This becomes input to `protocols/discover.md`, `protocols/stack-selection.md`, and `protocols/synthesize-structure.md`.
