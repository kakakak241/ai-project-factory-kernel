# Example: Telegram Mini App Marketplace Request

## User prompt

```text
Use AI Project Factory Kernel v7.

I want to build a Telegram Mini App marketplace for selling used items.
```

## Expected clarification questions

- Who is the target user?
- What is the first critical user flow?
- Is auth required?
- Are payments required?
- Is an admin panel required?
- What deployment target is preferred?
- What analogs should guide design?
- What security level applies?

## Expected generated outputs

- STOPPING_CRITERIA.md
- EXTERNAL_DISCOVERY_REPORT.md
- AI_ENVIRONMENT_USAGE_MAP.md
- PROJECT_BLUEPRINT.md
- PRD.md
- RESEARCH.md
- REFERENCES.md
- STACK.md
- ARCHITECTURE.md
- DATABASE_SCHEMA.md
- DESIGN_SYSTEM.md
- SECURITY.md
- TESTING_STRATEGY.md
- DEPLOYMENT.md
- Runnable app scaffold
- AI-native environment files
- GENERATION_REPORT.md

## Recommended stack

Next.js + TypeScript + Telegram SDK + Supabase + Stripe optional

## Required API keys

Telegram bot token, Supabase keys, Stripe/Telegram payment keys, deployment token optional

## Fallback options

- Missing GitHub access: generate local folder or ZIP.
- Missing payment keys: scaffold test-mode abstractions and mark payments disabled.
- Missing database credentials: use local dev database or mock repository layer.
- Missing design assets: generate product-specific design direction and placeholders.
