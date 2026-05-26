# GitHub MCP

## Purpose

Use GitHub MCP for repository search, file reading, issues, pull requests, actions and code-security context when the user grants access.

## Permission policy

- Prefer read-only mode for research.
- Request write permissions only for repo creation, PRs, issues or workflow changes.
- Scope tokens to the minimum required repositories and permissions.
- Never store tokens in source files.

## Current setup guidance to verify

GitHub's official MCP server supports remote server usage in compatible hosts and local server usage through Docker or a built binary. Configuration syntax varies by host.

Before executing, verify current instructions from GitHub's official MCP server repository/docs.

## Local Docker config pattern

```json
{
  "mcpServers": {
    "github": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
        "-e", "GITHUB_TOOLSETS=default,code_security",
        "ghcr.io/github/github-mcp-server"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

## Fallback

If GitHub MCP is unavailable, use browser/manual GitHub search, local clones or user-provided repositories.
