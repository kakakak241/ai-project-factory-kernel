# Policy: Internet-First Discovery

Live browser-based discovery is always available and always required for non-trivial projects.

## Rules

- Do not generate project-specific agents, skills, rules, or MCP from memory first.
- Search and rank external sources at the start of every project.
- Prefer official docs and standards (see `policies/source-ranking.md`).
- Use GitHub examples to infer patterns — do not copy code without license check.
- Do not add an MCP server unless the project needs it and the user can run it.
- Do not add a skill unless it has a task and activation condition.
- Do not add a rule unless it is enforceable.
- Record selected and rejected sources.
- Produce `AI_ENVIRONMENT_USAGE_MAP.md`.

## No research theater

Never claim research happened unless actual browsing/search was performed in the current session and the findings affected at least one decision.

## Install command safety

Install commands for MCPs, frameworks, CLIs are unstable. Before execution, verify current commands from official docs.

See `protocols/discover.md` for the procedure.
