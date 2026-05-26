# Context7 MCP

## Purpose

Use Context7 for current library/framework/API documentation during generation.

## When to use

- Framework setup.
- Library API usage.
- Version-specific docs.
- Avoiding stale model-memory code.

## Current setup guidance to verify

Official Context7 documentation currently describes:

- `npx ctx7 setup` for guided setup.
- Manual remote MCP server URL: `https://mcp.context7.com/mcp`.
- Optional `CONTEXT7_API_KEY` for higher limits.

Before executing, verify current instructions from official Context7 docs.

## Example MCP config pattern

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"],
      "env": {
        "CONTEXT7_API_KEY": "${CONTEXT7_API_KEY}"
      }
    }
  }
}
```

## Fallback

If unavailable, use official web docs and record the limitation.
