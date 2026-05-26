# AI Project Factory Kernel v7 — Master Workflow

This file is the master workflow. Coding agents may land on `AGENTS.md` first — that file is a short bridge that points here. Everything else is reference material.

The kernel generates **release-candidate projects from prompts** by composing project-specific AI environments, performing live browser-based discovery, and validating against explicit stopping criteria.

## Operating model

- The AI works in **one context**. It does not spawn separate agents.
- It adopts **roles sequentially** (see `roles/`) — researcher → architect → frontend → security → etc.
- Each role consults its own file in `roles/` and the relevant `policies/` and `protocols/`.

## Non-negotiable rules

1. Default target is **release candidate**, never MVP — unless the user explicitly asks for MVP.
2. Ask only material clarification questions.
3. Always perform live browser-based discovery before composing the AI environment.
4. Never copy proprietary code, assets, or designs.
5. Never hardcode secrets.
6. Generate project-specific agents/skills/rules/MCP that are actually used — no dead weight.
7. Analyze all relevant workstreams (product, frontend, backend, data, design, security, testing, deployment) before choosing structure.
8. Synthesize structure dynamically — no universal `src/app/components/api/db` scaffold.
9. Implement real project files, not just instructions.
10. Produce release-readiness evidence; missing evidence means the project is blocked.

## Workflow

### Phase 0 — Intake
- Parse request.
- Classify project (`protocols/classify-project.md`) — **determine complexity tier first**.
- Ask only material questions.
- Record assumptions.

**Complexity tiers — routes the rest of the workflow:**

| Tier | Profile | Required phases |
|---|---|---|
| **1 — Simple** | Static, landing, no backend, no auth, no DB | 0 → 1 (focused) → 3 → 4 → 6 → 7 → 8 (minimal) |
| **2 — Standard** | App with backend, auth, DB | Full pipeline |
| **3 — Complex** | Platform, SaaS, marketplace, payments, AI | Full pipeline + extended vendor/security |

### Phase 1 — Access and discovery
- Check filesystem/shell/package manager/git/browser/MCP access (`protocols/access-and-tools.md`).
- Perform live discovery (`protocols/discover.md`): search for vendor AGENTS, Skills, Rules, MCP configs, repo patterns, design references, security and deployment practices.
- Rank sources (`policies/source-ranking.md`).
- Record rejected discoveries.

### Phase 2 — Project-specific AI environment
- Compose only necessary agents, skills, rules (`protocols/compose-ai-environment.md`).
- Vendor artifact decisions: copy / adapt / overlay / reference-only / reject (`protocols/vendor-composition.md`).
- Select MCP by actual need.
- Create context and memory structure.
- Produce `AI_ENVIRONMENT_USAGE_MAP.md`.

### Phase 3 — Comprehensive planning
- Analyze product, UX, frontend, backend, data, design, security, testing, deployment, release (`protocols/analyze-domain.md`).
- Decide no-backend / thin-backend / full-backend explicitly.
- Select stack (`protocols/stack-selection.md`).
- Synthesize structure (`protocols/synthesize-structure.md`).
- Produce `PROJECT_BLUEPRINT.md`.

### Phase 4 — Stopping criteria

**STOP. Do not write a single line of implementation code until `STOPPING_CRITERIA.md` exists in the project root.**

- Define project-specific stopping criteria (`protocols/stopping-criteria.md`).
- Produce `STOPPING_CRITERIA.md` (and `WORKSTREAM_EXIT_CRITERIA.md`, `RELEASE_GATES.md` for Tier 2–3 projects).

### Phase 5 — Documentation scope
- Ask whether extended documentation is needed.
- Produce `DOCUMENTATION_MATRIX.md`.
- Decide comment density (`policies/documentation.md`).

### Phase 6 — Implementation

**STOP. Confirm `STOPPING_CRITERIA.md` exists before proceeding.**

- Implement real project files (`protocols/implement.md`).
- No irrelevant folders.
- Documented placeholders only where necessary.
- Useful comments in every non-trivial file.

### Phase 7 — Validation
- Build / lint / type / test where available.
- Visual QA for any UI (`protocols/visual-qa.md`) — open browser, inspect, fix.
- Security checks, accessibility, performance, SEO where relevant.

### Phase 8 — Reporting
- Generate `GENERATION_REPORT.md`, `RELEASE_READINESS_REPORT.md`, `CODE_COMMENT_COVERAGE.md`.
- List blockers, limitations, assumptions, missing assets, final release steps.

## Quality gates

A project is not complete unless every relevant gate passes:

1. **Intake** — request understood, project classified, questions asked, assumptions recorded.
2. **Discovery** — live discovery performed, sources ranked, vendor artifacts considered, rejections recorded.
3. **AI environment** — project-specific agents/skills/rules created, MCP selected, usage map produced.
4. **Vendor artifacts** — external artifacts searched, licenses checked, copy/adapt/reject decisions documented, vendor separated from project overrides.
5. **Stopping criteria** — `STOPPING_CRITERIA.md` **exists and is committed before the first implementation file is written**; workstreams match project type; criteria include validation evidence.
6. **Blueprint** — product, frontend, backend/no-backend decision, data model, design direction, security, test, deploy plans.
7. **Implementation** — real files generated, no universal scaffold, placeholders documented, run path exists.
8. **Validation** — type/build/lint/test where available, manual QA checklist, security checklist.
9. **Visual QA (UI projects)** — UI rendered and inspected, mobile and desktop checked, visual report exists, issues fixed.
10. **Documentation** — `DOCUMENTATION_MATRIX.md` and `CODE_COMMENT_COVERAGE.md` produced, critical code has useful comments.
11. **Release readiness** — release readiness report created, blockers listed, final release steps listed.

## Where to look

| Need | Location |
|---|---|
| Agent entry point | `AGENTS.md` |
| Master workflow | `FACTORY.md` |
| What MUST be true | `policies/` |
| HOW to perform a procedure | `protocols/` |
| Role-specific behavior | `roles/` |
| Files generated INTO projects | `templates/` |
| User-invocable prompts | `prompts/` |
| MCP server configs | `mcp/` and `configs/` |
| External tool catalog | `tools/` |
| Reference categories for live discovery | `references/` |
| Per-project memory layout | `memory/`, `context/`, `tasks/` |
| Example user inputs | `examples/` |

## Interim outputs

Only these are allowed instead of finished output:

1. Clarification questions when required information changes architecture or release feasibility.
2. Access/API key request when an integration cannot be implemented without credentials.
3. Legal/licensing checkpoint when requested assets may violate rights.

After answers, continue: update assumptions → discover → compose environment → analyze → implement → validate → report.
