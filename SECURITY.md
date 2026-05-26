# Security Policy

## Supported version

Only the latest `v7` kernel on the default branch receives maintenance fixes.

## Reporting a vulnerability

Do **not** open a public issue for security problems.

If you find a vulnerability in this kernel (for example: unsafe default instructions, secret leakage in examples, or dangerous automation guidance), report it privately to the repository maintainer.

Include:

- Description of the issue
- File/path affected
- Steps to reproduce
- Suggested fix (if any)

## Scope

This policy covers the **kernel repository itself** — policies, protocols, scripts, configs, and templates.

Projects **generated** by the kernel are the responsibility of their own maintainers.

## Secrets

Never commit real API keys, tokens, or credentials. Use `configs/.env.example` placeholders only.
