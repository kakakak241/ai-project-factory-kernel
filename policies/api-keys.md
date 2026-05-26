# Policy: API Keys

Detect required keys, explain why, ask for missing required keys, provide fallbacks for optional integrations.

## Rules

- Generate `.env.example` with placeholders and comments.
- Never request secrets unless needed for the current scope.
- Never paste real secrets into source, logs, commits, screenshots, reports, examples.
- Use server-only env vars for sensitive keys.
- Public-prefixed vars only for safe client-side configuration.
- Do not block generation when optional keys are missing.

## Common keys

| Key | Needed for | Required when | Fallback |
|---|---|---|---|
| `OPENAI_API_KEY` | OpenAI | AI uses OpenAI | mock provider / alternate LLM |
| `ANTHROPIC_API_KEY` | Anthropic | AI uses Anthropic | mock provider / alternate LLM |
| `GEMINI_API_KEY` | Gemini | AI uses Gemini | mock provider / alternate LLM |
| `SUPABASE_URL` | Supabase | Supabase selected | local Postgres / dev stubs |
| `SUPABASE_ANON_KEY` | Supabase client | Supabase frontend | local mock |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin/server | privileged server jobs | feature disabled |
| `STRIPE_SECRET_KEY` | Payments | Stripe payments | test stub / no-op checkout |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhooks | webhook flow | local webhook disabled |
| `TELEGRAM_BOT_TOKEN` | Telegram Mini App | Telegram app | initData validation local-only |
| `GITHUB_TOKEN` | Repo ops | GitHub create/PR | local ZIP/project |
| `VERCEL_TOKEN` | Deployment | automated Vercel deploy | manual deploy instructions |
| `RESEND_API_KEY` | Email | transactional email | console/dev mailer |
| `SENTRY_DSN` | Error tracking | production observability | console logging |
| `POSTHOG_KEY` | Analytics | product analytics | disabled analytics |

## `.env.example`

Commented placeholders only, never real values.
