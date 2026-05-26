# Policy: Backend

- Validate every input at API/server boundaries.
- Authorize every sensitive operation.
- Use parameterized queries or safe ORM access — no string-built SQL.
- Keep integrations behind typed service boundaries.
- Server-only env vars for sensitive keys.
- Rate limiting on public endpoints.
- See `policies/security.md` for full baseline controls.
