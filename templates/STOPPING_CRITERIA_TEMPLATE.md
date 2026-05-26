# Stopping Criteria

Project:
Date:
Release target:

## Summary

| Workstream | Owner agent | Status | Evidence | Remaining risk |
|---|---|---|---|---|
| Product |  | pending/pass/conditional/fail |  |  |
| Research |  | pending/pass/conditional/fail |  |  |
| AI environment |  | pending/pass/conditional/fail |  |  |
| Architecture |  | pending/pass/conditional/fail |  |  |
| Frontend |  | pending/pass/conditional/fail |  |  |
| Backend |  | pending/pass/conditional/fail |  |  |
| Design |  | pending/pass/conditional/fail |  |  |
| Visual QA |  | pending/pass/conditional/fail |  |  |
| Security |  | pending/pass/conditional/fail |  |  |
| Testing |  | pending/pass/conditional/fail |  |  |
| Deployment |  | pending/pass/conditional/fail |  |  |
| Documentation |  | pending/pass/conditional/fail |  |  |
| Release |  | pending/pass/conditional/fail |  |  |

## Workstream criteria

### Product

Done means:

- Target user is clear.
- Use cases are documented.
- Scope and non-goals are documented.
- Acceptance criteria exist.

Evidence:

- `PRD.md`
- `PROJECT_BLUEPRINT.md`

### AI development environment

Done means:

- Project-specific agents exist.
- Project-specific skills exist.
- Rules are scoped and non-conflicting.
- MCP choices are justified.
- Vendor artifacts are tracked.
- Usage map proves nothing is dead weight.

Evidence:

- `AI_ENVIRONMENT_USAGE_MAP.md`
- `VENDOR_MANIFEST.md`
- `ADAPTATION_DIFF.md`

### Frontend

Done means:

- Main user flows are implemented.
- Responsive layout passes target viewports.
- Loading, error and empty states exist where relevant.
- No broken imports.
- Build succeeds.

Evidence:

- build output;
- screenshots;
- `docs/VISUAL_QA_REPORT.md`.

### Visual QA

Done means:

- Screenshots reviewed with AI eyes.
- Visual issues are fixed or documented.
- Mobile and desktop inspected.
- Premium quality criteria met if requested.

Evidence:

- `docs/VISUAL_QA_REPORT.md`
- screenshot files.

### Backend

Include only if backend exists.

Done means:

- API contracts exist.
- Core routes/services implemented.
- Validation exists.
- Auth/permissions implemented if needed.
- Error handling exists.

Evidence:

- tests;
- API docs;
- running server.

### Security

Done means:

- Threat model exists.
- Secrets are not hardcoded.
- Input validation exists.
- Auth/security flows match project risk.
- Dependency/security checks are documented.

Evidence:

- `SECURITY.md`
- `THREAT_MODEL.md`
- security command output or manual checklist.

### Deployment

Done means:

- Environment variables documented.
- Deployment target documented.
- Build/deploy steps exist.
- Rollback/monitoring notes exist when relevant.

Evidence:

- `DEPLOYMENT.md`
- `.env.example`
- deploy config files.
