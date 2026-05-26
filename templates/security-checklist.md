# Security Checklist

- [ ] `.env.example` contains no real secrets.
- [ ] Secrets are stored server-side only.
- [ ] Input validation exists for all APIs.
- [ ] Authorization checks exist for private resources.
- [ ] Public endpoints have abuse/rate-limit plan.
- [ ] CSP/CORS/session/cookie policy documented.
- [ ] Dependency scan command documented.
- [ ] File uploads restricted if present.
- [ ] Payment flows modeled if present.
- [ ] Telegram initData validation implemented if applicable.
- [ ] Admin actions are protected if admin exists.
- [ ] Logs do not expose secrets or PII unnecessarily.
- [ ] Threat model updated.
