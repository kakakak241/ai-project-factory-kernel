# Policy: Documentation and Code Commenting

Generated projects must be maintainable by humans and future AI agents. Documentation and comments are mandatory controls.

## Ask before extended documentation

Before locking implementation scope, ask:

1. Do you need developer documentation?
2. Do you need user/admin documentation?
3. Do you need API documentation?
4. Do you need architecture documentation?
5. Do you need deployment/runbook documentation?
6. Do you need onboarding docs for future AI agents or human developers?
7. Should documentation be concise or detailed?
8. Should code be heavily commented for learning/maintenance?

Skip the questionnaire only when the task is trivial or the user has already specified scope.

## Safe defaults if user doesn't know

- simple landing/site → concise docs
- fullstack app → developer + architecture + deployment docs
- API/backend → API + architecture + security docs
- security/payment/auth/realtime/AI app → detailed docs
- release-candidate product → detailed docs unless user opts out

## Mandatory baseline docs

```txt
README.md
GENERATION_REPORT.md
PROJECT_BLUEPRINT.md or ARCHITECTURE.md (non-trivial projects)
SETUP.md or run instructions inside README.md
```

## Optional docs (only if they fit the project)

```txt
docs/architecture.md
docs/api.md
docs/data-models.md
docs/deployment.md
docs/operations-runbook.md
docs/admin-guide.md
docs/user-guide.md
docs/ai-handoff.md
docs/troubleshooting.md
docs/security.md
```

No dead documentation. Every doc must have a stated audience and maintenance rule.

## Required: documentation matrix

```txt
DOCUMENTATION_MATRIX.md
```

Lists: docs generated · docs intentionally omitted · reason · audience · update trigger · owner/agent responsible.

## Code commenting

Generated code must include:

- short file-level intent comment for non-trivial files
- comments for public APIs, handlers, services, components, schemas, critical workflows
- comments for security-sensitive logic
- comments for business rules and domain-specific decisions
- comments for integration boundaries, external APIs, webhooks, MCP usage, deployment-specific logic
- comments for non-obvious algorithms, performance optimizations, state synchronization
- TODO/FIXME only when paired with owner, reason, follow-up task

Do not add noise that restates syntax (`// increment i` for `i++`). Exception: user explicitly requested educational line-by-line code.

When code changes, comments are updated in the same pass.

## Dense comment cases

Use higher-density comments when:

- project will be handed to non-expert developers
- complex fullstack / realtime / AI / security-sensitive
- user requested learning-friendly code
- generated code includes custom protocols, distributed systems, payments, auth, cryptography, WebRTC, queues, background jobs

## Required: code comment coverage

```txt
CODE_COMMENT_COVERAGE.md
```

Explains: which code areas have comments · which files intentionally minimal · which security/business logic has inline explanation · whether user requested dense comments · remaining documentation debt.

## Stop condition

Project is **not complete** if critical code is uncommented or required documentation is missing. Build success alone is insufficient.

Documentation is part of release-readiness gates and stopping criteria.
