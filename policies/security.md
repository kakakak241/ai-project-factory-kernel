# Policy: Security

Security is mandatory for every generated project, including small ones.

## Required generated security files

```txt
SECURITY.md
docs/threat-model.md
docs/security-checklist.md
scripts/run-security-checks.sh
.env.example
```

## Baseline controls

- Secrets only in environment variables or managed secret stores. Never in source.
- `.env.example` documents variables, contains no real secrets.
- Input validation at every API/server boundary.
- Output escaping for user-generated content.
- Rate limiting / abuse prevention for public endpoints.
- Auth/session security when users exist.
- Authorization checks for every private resource.
- Dependency scanning command available.
- CSP, CORS, secure cookies, CSRF protection where applicable.
- SSRF prevention when fetching user-provided URLs.
- File upload restrictions when uploads exist.
- Parameterized queries / safe ORM access — no SQL injection.
- XSS prevention for user content.
- Least-privilege tokens, database keys, MCP scopes.
- Production-safe logging with no secret leakage.
- Trust boundaries documented in `docs/threat-model.md`.

## Telegram Mini App controls

- Validate `initData` server-side. Never trust client-provided Telegram identity.
- Keep bot token server-side only.
- Add replay/freshness protection where appropriate.
- Local dev mock must not bypass production validation.

## Marketplace controls

- Model fraud, spam/scam listings, fake users, moderation abuse.
- Seller/buyer authorization boundaries.
- Listing moderation plan.
- Payment/refund/dispute security if payments exist.
- Rate limits on listing creation and messaging.

## AI/LLM controls

- Protect provider API keys server-side.
- Consider prompt injection. Validate structured outputs.
- Usage limits and cost controls.
- No sensitive data to AI providers without consent and policy.

## MCP controls

- Verify source and permissions before adding.
- Prefer read-only during research.
- Avoid untrusted MCP servers.
- Scope tokens to minimum required.
- Record every MCP in `GENERATION_REPORT.md`.

## Final security report

The generation report must include: risk level · sensitive data handled · trust boundaries · secrets required · auth model · rate limits · dependency/security commands · unimplemented controls · security confidence score.
