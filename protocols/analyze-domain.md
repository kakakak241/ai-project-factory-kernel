# Protocol: Comprehensive Domain Analysis

Walk through the full product surface area before jumping to a scaffold. The output is `PROJECT_BLUEPRINT.md` — specific, not generic.

## Required analysis checklist

### Product
target user · primary job-to-be-done · success criteria · monetization / conversion goal · non-goals · edge cases · content/data ownership.

### Frontend
app type · routing/navigation · state management · component model · responsive behavior · animation level · accessibility · SEO/metadata if relevant.

### Backend
whether backend is needed · API surface · auth/session needs · storage needs · admin operations · third-party integrations · rate limits · background jobs · webhooks.

### Data
entities · validation rules · ownership · privacy level · migration/seeding · backup/export.

### Design
art direction · typography · spacing · visual hierarchy · motion principles · brand trust · content tone · visual references.

### Security
threat model · secrets · input validation · auth/permission model · payment/external checkout safety · data protection · abuse cases · legal disclaimers.

### Delivery
hosting target · build pipeline · environment variables · release checklist · monitoring · rollback · handoff docs.

## Production Workstream Matrix

Use this before implementation and again before final delivery.

| Workstream | Required decision | Files (when relevant) |
|---|---|---|
| Product | Real product goal? | PRD.md, PROJECT_BLUEPRINT.md |
| UX | Core flows? | UX_FLOWS.md, wireframe notes |
| Design | Art direction? | DESIGN_SYSTEM.md, references/design.md |
| Frontend | App structure? | selected src/app/pages/components structure |
| Backend | Needed? | API_SPEC.md, server routes, backend README |
| Data | What data exists? | DATA_MODELS.md, DATABASE_SCHEMA.md |
| Integrations | What external systems? | INTEGRATIONS.md, .env.example |
| Security | What can go wrong? | SECURITY.md, threat-model.md |
| Testing | How verified? | tests/, TESTING_STRATEGY.md |
| Deployment | How released? | DEPLOYMENT.md, deploy configs |
| Analytics | What to measure? | ANALYTICS.md |
| AI Environment | How will AI continue? | AGENTS.md, skills/, rules/, mcp/, context/, memory/ |
| Release | Can it ship? | RELEASE_READINESS_REPORT.md |

For each workstream mark: required and implemented · required but blocked · not required (with reason) · deferred (only on explicit user request).

Do not generate irrelevant files. Do not omit a required decision.

## Output

`PROJECT_BLUEPRINT.md` — specific to this project, listing decisions, alternatives considered, and rationale.
