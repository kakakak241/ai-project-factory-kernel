# Protocol: Stack Selection

## Selection factors

Product mode and platform · user preference and team familiarity · deployment target · data model complexity · auth/payment/upload/AI/realtime/admin needs · security risk · expected scale · ecosystem maturity · testing and deployment support.

## Default stacks

### Web / SaaS / marketplace
Next.js App Router · TypeScript · Tailwind · shadcn/ui · Zod · Supabase Postgres/Auth/Storage (or Postgres + Auth.js) · Stripe · Playwright · Vitest · ESLint · Prettier · Vercel or Docker/Railway.

### Telegram Mini App
Next.js or Vite React · TypeScript · Telegram Mini Apps SDK · Zod · server-side initData validation · Supabase/Postgres · Stripe or Telegram Payments (geography-dependent) · Vercel/Railway/Docker.

### High-end website
Next.js or Vite React · TypeScript · Tailwind · Three.js · React Three Fiber · Drei · GSAP · Framer Motion · Lenis · progressive enhancement + mobile fallback · Vercel with strict performance budget.

### API / backend
Fastify / NestJS / Express, or Python FastAPI · OpenAPI · Zod/Pydantic validation · Postgres + Redis when needed · Docker · CI checks.

## Output

Write chosen stack, alternatives, tradeoffs, confidence to `STACK.md` and `GENERATION_REPORT.md`.
