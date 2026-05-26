# Policy: MCP

MCP servers are selected through discovery and need-based evaluation, never copied from a static list.

## What MCP is for

MCP connects AI clients to external systems: files, repositories, browsers, databases, design tools, documentation, deployment systems.

## Selection workflow

1. Identify project needs.
2. Search official MCP docs and registry/directory sources.
3. Prefer official vendor servers when available.
4. Check maintenance, permissions, install method, security notes.
5. Add only MCP servers that are useful for this project AND available to the user.
6. Record selected and rejected MCP in `AI_ENVIRONMENT_USAGE_MAP.md` and `EXTERNAL_DISCOVERY_REPORT.md`.

## Categories to consider

Filesystem/project files · GitHub/repo access · Browser/Playwright visual testing · Documentation lookup (Context7-style) · Semantic codebase tools (Serena-style) · Figma/design · Database (only if project has DB) · Deployment (only if automation needed) · Observability/security (only if relevant).

## Safety rules

- Never hardcode tokens.
- Use least-privilege scopes.
- Prefer read-only unless write is required.
- Avoid unsafe command execution.
- Treat MCP servers as supply-chain dependencies.
- Verify source, permissions, install commands.

## Bundled MCP seed docs

`mcp/` contains seed documentation for common MCP categories. These are not mandatory defaults. Validate current install/config from official sources before use.
