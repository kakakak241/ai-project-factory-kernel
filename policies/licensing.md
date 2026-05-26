# Policy: Licensing, Provenance and Copy/Adapt/Reject

All external artifacts are third-party material. Verify before using.

## Before copying any external content

Verify: license exists · license permits intended use · attribution requirements understood · source recorded · modifications documented · no secrets or private data included · no proprietary product cloning.

If license is missing — **do not copy**. Allowed: summarize ideas, reference-only, original implementation inspired by general patterns, cite in `SOURCES.md` as reference-only.

## Required generated files

```txt
VENDOR_MANIFEST.md
LICENSE_NOTICES.md
ADAPTATION_DIFF.md
SOURCES.md
REJECTED_DISCOVERIES.md
DISCOVERED_ASSETS_REGISTER.md
```

## Attribution minimum per artifact

name · source URL · author/org · license · file path in generated project · classification (copied/adapted/reference-only/rejected) · reason · changes made.

## Copy / Adapt / Overlay / Reference-only / Reject

Every external artifact gets one classification.

- **copy** — preserve as-is. Use when: clearly licensed, generic, high quality, actively maintained, compatible, not project-specific, no conflicting instructions. Examples: framework rules, TypeScript strict rules, Playwright rules, official MCP examples, generic security checklists, reusable SKILL templates.
- **adapt** — use as base, document modifications. Use when good but must adjust for: project architecture, security model, deployment target, UI direction, privacy, localization, performance budget.
- **overlay** — keep original in `vendor/`, add project-specific override on top.
- **reference-only** — extract patterns, do not copy text/code.
- **reject** — do not use. Reject when: no usable license, contains secrets, requires excessive permissions, conflicts with architecture, outdated, too product-specific, copies proprietary UI/business logic, promotes insecure practices, adds unnecessary complexity.

## Rules

- Do not rewrite proven artifacts just to make them "original."
- Project-specific rules override vendor rules when they conflict.
- Security/legal constraints override all convenience rules.
- Keep vendor files separate from project overrides.
- Remove unused agents, skills, rules, MCP.
- Treat all MCP packages as supply-chain dependencies.

## Never copy

tokens · API keys · private endpoints · internal company rules · private infrastructure configs · real credentials from examples · proprietary code, prompts, images, 3D models, music, video, icons, design systems.

Use placeholders only when rights are unclear.
