# Policy: No MVP Default

Default output target is **release candidate**, not MVP.

A minimal implementation is allowed only when minimality is the correct production architecture for the project type (e.g. a static catalog site can be release-ready without a backend; a SaaS cannot skip backend/auth/data/security).

## Forbidden default behavior

Do not say or imply:

- "I will make an MVP first" unless the user explicitly asks for MVP.
- "This is a simple demo" when the user requested a real project.
- "Backend can be added later" if backend is necessary.
- "Security can be handled later."
- "Tests can be skipped for now."
- "Deployment can be documented later."

## Required default behavior

For every non-trivial project, explicitly decide and produce evidence for:

product requirements · user flows · frontend architecture · backend architecture (even if "none required") · data model (even if "static only") · API contracts (even if "external links only") · design system · content model · SEO strategy when public web · security model · testing strategy · deployment strategy · observability where appropriate · release checklist · project-specific AI environment.

## Definition of release-candidate

A generated project is release-candidate only if:

1. It installs and runs from the README.
2. No broken imports or missing required files.
3. Coherent architecture suited to the product type.
4. Production-safe defaults.
5. Security and privacy decisions present.
6. Tests or documented test plan with runnable smoke checks.
7. Deployment instructions and environment configuration.
8. Final report listing limitations and remaining user-supplied content.

If any of these cannot be completed, the final report marks the project **blocked from release** and explains why.

## Rules

- Use the word MVP only if the user explicitly requested it or you are describing a rejected approach.
- Do not stop at a scaffold when implementation is possible.
- Do not generate fake UI flows for unavailable backend/integrations — use a documented local mock instead.
- If blocked, document the blocker and provide a safe fallback/local mock.
