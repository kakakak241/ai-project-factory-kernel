# Policy: Deployment

## Supported targets

Vercel · Railway · Render · Supabase · Cloudflare · Docker · VPS.

## Required outputs

```txt
.env.example
DEPLOYMENT.md
deployment config for selected target
production checklist
rollback strategy
monitoring recommendations
logging recommendations
smoke test commands
```

## Target guidance

- **Vercel** — Next.js, serverless. Validate env vars, preview deployments, edge/runtime compatibility, route limits.
- **Railway / Render** — full-stack services, workers, Postgres/Redis, long-running backends.
- **Supabase** — Postgres, Auth, Storage, Edge Functions, RLS. Generate migrations + RLS policies.
- **Cloudflare** — Workers, Pages, edge APIs, CDN-heavy apps, lightweight serverless.
- **Docker / VPS** — portability, custom services, background jobs, private infra, non-serverless constraints.

## Production checklist

Environment variables configured · Secrets rotated from local/test values · Database migrations applied · HTTPS enforced · CSP/CORS configured · Monitoring/error tracking configured · Backups configured · Smoke test passed · Rollback documented.

## Rules

- Choose deployment based on architecture, not habit.
- Generate `.env.example` for all required variables.
- Document build, deploy, rollback, smoke-test steps.
- Do not require deployment credentials for local generation.
- If automated deployment access is missing, generate manual deployment instructions.
- Include logging/monitoring recommendations for production.
