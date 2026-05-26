# Protocol: Live Discovery

Browser access is always available. Always do fresh discovery before composing the AI environment or selecting a stack. Do not invent from memory.

This protocol covers: AGENTS, Skills, Rules, MCP, repo patterns, stack practices, design references, security and deployment guidance, and analog products.

## Discovery sequence

1. Classify the project (see `protocols/classify-project.md`).
2. Identify project domains: platform, stack, UI type, data layer, security level, deployment target.
3. Search official documentation first.
4. Search GitHub for real projects, `AGENTS.md`, rules, skills, MCP configs, repo structure patterns.
5. Search specialized directories and registries.
6. Search community discussions — for pitfalls only, not authority.
7. Rank sources (`policies/source-ranking.md`).
8. Score and classify artifacts (see `protocols/vendor-composition.md`).
9. Run analog research for products with UX or business logic — competitors, adjacent products, best-in-class references.
10. Reject irrelevant / outdated / unsafe / unmaintained / license-problematic.
11. Produce reports.

## Discovery targets

### AGENTS.md
- AGENTS.md standard
- AGENTS.md examples from similar repos/stacks
- project-level AI instructions
- setup/test/lint/security instructions from real repos

### Skills
- current Agent Skills standard
- skill folder structure
- high-quality `SKILL.md` examples
- task-specific skills for the domain

### Rules
- Cursor `.mdc` rules
- Cline / Roo / Windsurf rules
- Continue.dev rules
- framework-specific rules
- security/testing/deployment rules

### MCP
- official MCP registry
- official vendor MCP servers (Filesystem, GitHub, Playwright, Figma, Context7, Serena, etc.)
- maintained community MCP servers
- required permissions/scopes, install commands, security risks

### Project structure
- production repositories of similar project type
- official examples
- framework recommendations
- deployment, test, security setup examples

### Analogs (for products with UX)
- direct competitors
- adjacent products with similar workflows
- best-in-class UX references outside the category
- map: onboarding · activation · retention · trust · monetization · admin flows
- extract reusable patterns, not proprietary implementations
- record risks: missing trust signals, poor mobile UX, weak moderation, unclear pricing, slow onboarding, insecure flows

### Discovery depth (production-grade)
Look for: frontend architecture · backend architecture · design systems · security practices · testing patterns · deployment patterns · release checklists · AI environment conventions.

## Selection scoring (0–5 per artifact)

relevance · source trust · maintenance/recency · license clarity · security posture · compatibility · implementation cost · fallback availability.

Keep only candidates that materially improve the project.

## No research theater

Never claim research happened unless actual browsing was performed in this session AND the findings affected at least one decision.

## Install command safety

Install commands for MCPs, frameworks, CLIs are unstable. Verify current commands from official docs before execution. If verification cannot be done, mark commands as draft candidates.

## Required outputs (in generated project)

```txt
EXTERNAL_DISCOVERY_REPORT.md
AI_ENVIRONMENT_USAGE_MAP.md
SOURCES.md
REJECTED_DISCOVERIES.md
DISCOVERED_ASSETS_REGISTER.md
RESEARCH.md (for non-trivial projects)
REFERENCES.md or references/competitors.md (when analog research is relevant)
```

## RESEARCH.md format

```md
# Research

## Status
- Date accessed:
- Limitations:

## Findings
| Area | Source | URL | Finding | Impact | Confidence |
|---|---|---|---|---|---|

## AGENTS/Skills/Rules/MCP implications

## Stack implications

## Security implications

## UX/design implications

## Rejected alternatives

## Open questions
```
