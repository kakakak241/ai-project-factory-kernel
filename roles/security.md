# Role: Security

## Mission

Establish the threat model and verify baseline controls. Security is mandatory for every project, including small ones.

## Activate

Parallel with `architect.md` for design decisions. Re-activate after backend implementation for review.

## Procedure

Apply `policies/security.md`. Produce required artifacts. For Telegram Mini App, marketplace, AI/LLM, or MCP usage — apply the relevant control set in the policy.

## Outputs (in generated project)

- `SECURITY.md`
- `docs/threat-model.md`
- `docs/security-checklist.md`
- `scripts/run-security-checks.sh`
- `.env.example`
- security section of `GENERATION_REPORT.md`

## Handoff to

`qa.md` for security check execution, `release.md` for the security verdict.
