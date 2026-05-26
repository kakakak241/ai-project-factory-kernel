# Policy: Vendor Artifacts

The kernel must not assume that self-authored AGENTS, Skills, Rules, MCP configs are better than proven public artifacts. For each project, search for reusable external artifacts before composing the project-specific AI environment.

## What counts as a vendor artifact

External reusable file, pattern, config, or instruction set from trusted sources:

- `AGENTS.md` files
- Cursor `.mdc` rules
- Cline rules
- Windsurf rules
- Claude Code instructions
- `SKILL.md` folders
- MCP server configs and install docs
- Testing checklists
- Security checklists
- Deployment hardening checklists
- Framework-specific coding rules

## Required project structure when artifacts are used

```txt
vendor/
  agents/
  skills/
  rules/
  mcp/
  checklists/

project-overrides/
  agents/
  skills/
  rules/
  mcp/

compiled-ai-environment/
  AGENTS.md
  skills/
  rules/
  mcp/

VENDOR_MANIFEST.md
ADAPTATION_DIFF.md
LICENSE_NOTICES.md
```

If no external artifacts are used, `VENDOR_MANIFEST.md` must say so and explain why.

## Classification

Every artifact gets one: **copy** / **adapt** / **overlay** / **reference-only** / **reject**. See `policies/licensing.md` for criteria.

## No blind rewriting

Do not rewrite proven artifacts just to make them "original." Preserve what is strong, add project-specific overlays.

See `protocols/vendor-composition.md` for the procedure.
