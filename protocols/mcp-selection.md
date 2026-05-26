# Protocol: MCP Selection

MCP servers are selected through discovery and need, not from a fixed list.

## Selection workflow

1. Identify project needs.
2. Search official MCP docs and registry sources (see `protocols/discover.md`).
3. Prefer official vendor servers.
4. For each candidate check: maintenance · permissions · install method · security · fallback.
5. Add MCP only when useful AND available to the user.
6. Record selected and rejected MCP in `AI_ENVIRONMENT_USAGE_MAP.md` and `EXTERNAL_DISCOVERY_REPORT.md`.

## Per-MCP record

purpose · install/config instructions · required secrets · least-privilege scope · fallback · security notes.

## Categories to consider

Filesystem · GitHub · Browser/Playwright · Documentation lookup (Context7-style) · Semantic code (Serena-style) · Figma · Database (only if project has one) · Deployment (only if automation needed) · Observability/security (only if relevant).

## Safety rules

- Never hardcode tokens.
- Least-privilege scopes.
- Read-only by default.
- Avoid unsafe command execution.
- Treat MCP servers as supply-chain dependencies.

## Bundled seed docs

`mcp/` contains seed documentation for common categories. These are not mandatory defaults. Validate current install/config from official sources before use.

See `policies/mcp.md` for the policy.
