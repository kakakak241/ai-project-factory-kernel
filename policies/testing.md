# Policy: Testing

Testing is mandatory for every generated project.

## Required test layers (when applicable)

- Unit tests for pure logic.
- Integration tests for APIs, database, auth, payments, AI provider wrappers.
- E2E tests for critical user flows.
- Playwright tests for UI and browser flows.
- Security checks for dependencies, secrets, input validation, auth boundaries.
- Accessibility checks for WCAG AA basics.
- Performance checks for route budgets, bundle size, Web Vitals, animation budgets.
- Smoke tests for deployment and health endpoints.

## Required scripts in every project

```bash
npm run test
npm run test:e2e
npm run lint
npm run typecheck
npm run build
npm run security
```

## Minimum coverage expectations

- Critical business logic: high coverage.
- Auth/payment/security boundaries: explicit tests.
- UI: at least smoke + core flow.
- API: success, validation failure, authorization failure, rate-limit behavior.

## Rules

- Provide a testing strategy for every generated project.
- Include smoke tests for the primary flow.
- Mark tests as not executed if the environment cannot run them.
- Fix failing generated tests or document failures in the report.

## Reporting

Record executed checks, skipped checks, failures, and next actions in `GENERATION_REPORT.md`.
