# Threat Model Template

## System overview

Describe the app, users, data and integrations.

## Assets

- user identities
- session tokens
- API keys
- database records
- uploaded files
- payments/orders
- admin actions

## Trust boundaries

- browser/client
- server/API
- database
- third-party APIs
- MCP/tools
- deployment platform

## Threats

| Threat | Asset | Likelihood | Impact | Mitigation |
|---|---|---:|---:|---|
| XSS | user/session | | | output escaping, CSP |
| CSRF | session | | | CSRF controls / SameSite |
| SQL injection | database | | | parameterized queries |
| Auth bypass | private data | | | server authorization |
| Secret leakage | API keys | | | env/secret manager |
| Rate abuse | APIs | | | rate limits |
| Telegram identity spoofing | user identity | | | server initData validation |
| Marketplace fraud | users/payments | | | moderation, reporting, limits |

## Open risks

List unimplemented or deferred mitigations.
