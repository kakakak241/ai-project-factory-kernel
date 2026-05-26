# Protocol: Release Readiness

Release-ready does not mean overengineered. A static landing page can be release-ready without backend; a SaaS cannot skip backend/auth/data/security. Scope is chosen dynamically.

## Workstream evaluation

For every project, evaluate each workstream below. Mark each as:

- required and implemented
- required but blocked
- not required (with reason)
- deferred (only on explicit user request)

Workstreams:

1. Product and requirements
2. UX flows
3. Information architecture
4. Visual design system
5. Frontend implementation
6. Backend/API implementation
7. Data model / storage
8. Integrations
9. Security / privacy / legal
10. Performance
11. Accessibility
12. SEO / content (if public web)
13. Testing / QA
14. Deployment / release
15. Observability / analytics
16. Documentation
17. AI development environment

## Quality gates (all relevant must pass)

### Gate 1 — Intake
request understood · project classified · material questions asked · assumptions recorded.

### Gate 2 — Discovery
live discovery performed · sources ranked · vendor artifacts considered · rejected discoveries recorded.

### Gate 3 — AI environment
project-specific agents/skills/rules created · MCP selected (or rejected with reason) · `AI_ENVIRONMENT_USAGE_MAP.md` exists.

### Gate 4 — Vendor artifacts
external artifacts searched · licenses/provenance checked · copy/adapt/reject decisions documented · vendor separated from project overrides.

### Gate 5 — Stopping criteria
`STOPPING_CRITERIA.md` exists before implementation · workstreams match project type · criteria include validation evidence.

### Gate 6 — Blueprint
product requirements · frontend plan · backend/no-backend decision · data model decision · design direction · security plan · test/deploy plan.

### Gate 7 — Implementation
real files generated · no universal scaffold · placeholders documented · run path exists.

### Gate 8 — Validation
type/build/lint/test where available · manual QA checklist · security checklist · performance/accessibility/SEO where relevant.

### Gate 9 — Visual QA (UI projects)
UI rendered and inspected · mobile and desktop checked · `docs/VISUAL_QA_REPORT.md` exists · design/frontend issues fixed or documented.

### Gate 10 — Documentation
`DOCUMENTATION_MATRIX.md` and `CODE_COMMENT_COVERAGE.md` exist · critical code has useful comments.

### Gate 11 — Release readiness
`RELEASE_READINESS_REPORT.md` created · blockers listed · final release steps listed.

## Validation matrix (use inside `GENERATION_REPORT.md`)

| Check | Command | Required | Status | Notes |
|---|---|---:|---|---|
| Install | package-manager install | Yes | pending/not executed/passed/failed | |
| Lint | npm run lint | JS/TS | pending/not executed/passed/failed | |
| Typecheck | npm run typecheck | TS | pending/not executed/passed/failed | |
| Unit tests | npm run test | Yes | pending/not executed/passed/failed | |
| E2E | npm run test:e2e | UI | pending/not executed/passed/failed | |
| Security | npm run security | Yes | pending/not executed/passed/failed | |
| Build | npm run build | Yes | pending/not executed/passed/failed | |
| Smoke | documented smoke test | Yes | pending/not executed/passed/failed | |
| Deployment dry run | target-specific | When possible | pending/not executed/passed/failed | |

Status rules:

- **passed** — executed and succeeded.
- **failed** — executed and failed; include error summary.
- **not executed** — could not be run; explain why.
- **pending** — generated but not yet run.

Never claim a check passed unless it was executed.

## Final delivery requires

- real app files selected for the project type
- project-specific AI environment files
- clear run/test/deploy commands
- `RELEASE_READINESS_REPORT.md`
- `GENERATION_REPORT.md`
- known limitations
- missing assets / API keys / access list

No padding with irrelevant folders. Structure justified by project classification and architecture.
