# Serena MCP

## Purpose

Use Serena for semantic code navigation, symbol-level editing and codebase-aware refactoring.

## When to use

- Medium/large codebases.
- Refactoring.
- Understanding symbols.
- Avoiding excessive file reads/grep loops.

## Current setup guidance to verify

Official Serena documentation currently describes:

- Installing with `uv tool install -p 3.13 serena-agent@latest --prerelease=allow`.
- Initializing with `serena init`.
- Claude Code launch command examples such as `serena start-mcp-server --context claude-code --project "$(pwd)"`.
- VS Code workspace launch examples such as `serena start-mcp-server --context=vscode --project ${workspaceFolder}`.

Before executing, verify current instructions from official Serena docs.

## Example MCP config pattern

```json
{
  "mcpServers": {
    "serena": {
      "command": "serena",
      "args": ["start-mcp-server", "--context=vscode", "--project", "${WORKSPACE_PATH}"]
    }
  }
}
```

## Fallback

If unavailable, use local code search/read/edit tools and keep `context/project-context.md` updated manually.
