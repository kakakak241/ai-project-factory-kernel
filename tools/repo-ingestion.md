# Repo Ingestion

Repo ingestion helps the AI learn from real repositories without copying them.

## Tools

- Repomix: package repository content into AI-readable context.
- Gitingest: convert GitHub repositories into digestible text summaries.
- Code2Prompt: prepare code context for prompts.
- RepoToText: convert repository files to text for analysis.
- Sourcegraph-style search: inspect large codebases by symbols/patterns.
- Continue.dev context workflows: source-controlled AI checks and codebase context.

## When to use

Use repo ingestion when:

- selecting architecture
- studying production folder structures
- extracting AGENTS.md/rules/skills patterns
- comparing implementations
- learning UI patterns
- preparing refactors

## License-safe workflow

1. Identify repository and license.
2. Extract high-level patterns, not proprietary code.
3. Summarize architecture and decisions.
4. Record source URL and license.
5. Avoid copying unique implementation details.
6. Use generated code that is original and fits the project.

## Extraction checklist

- folder structure
- dependency choices
- routing/API patterns
- state management
- testing strategy
- deployment setup
- security controls
- AGENTS/rules/skills conventions
- UI/design patterns
- anti-patterns

## Output in generated projects

Add findings to:

- `RESEARCH.md`
- `REFERENCES.md`
- `references/github-repos.md`
- `GENERATION_REPORT.md`
