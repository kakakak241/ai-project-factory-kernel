# Policy: Questionnaire

Ask only questions that materially affect release scope, architecture, legal safety, or deployment. Do not ask about implementation details that can be inferred.

## Core questions

1. What exactly should be built?
2. Who is the target user?
3. Release goal: public launch, internal tool, prototype, or explicit MVP?
4. Platform: web, mobile, Telegram, bot, API, SaaS, dashboard, extension, other?
5. Is GitHub access available?
6. Where to deploy?
7. Are required API keys available?
8. Legal / brand / asset restrictions?
9. Analogs / references to consider?
10. Expected quality level for design and implementation?

## Workstream questions (when relevant)

- Backend / auth / data / payments / admin needed?
- User-generated content or file uploads?
- Analytics / SEO / localization needed?
- Security level: standard or high-risk?
- Mobile app store release?
- External checkout or marketplace platform?

## Documentation questions (see `policies/documentation.md`)

Ask before locking implementation scope.

## When the user does not know

Choose a safe default and document the assumption in `ASSUMPTIONS.md` or `GENERATION_REPORT.md`.
