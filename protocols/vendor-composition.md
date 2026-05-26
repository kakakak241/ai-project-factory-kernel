# Protocol: Copy / Adapt / Reject

For every discovered AGENT, Skill, Rule, MCP config, or reusable workflow, run this decision process.

## Step 1 — Identify source

URL or repository · Author/organization · File path · License · Last updated · Scope · Intended stack/tool.

## Step 2 — Score (1–5 per dimension)

| Dimension | Question |
|---|---|
| License clarity | Can it be reused safely? |
| Project fit | Does it fit this project? |
| Quality | Is it specific, actionable, modern? |
| Maintenance | Is it active or from an authoritative source? |
| Conflict risk | Does it conflict with other rules? |
| Security | Does it avoid unsafe practices? |
| Complexity | Does it add only needed complexity? |

## Step 3 — Decide

| Condition | Action |
|---|---|
| High quality, licensed, generic | **copy** |
| High quality, licensed, needs project adjustment | **vendor + overlay** |
| Useful idea, text/code shouldn't be copied | **reference-only** |
| License unclear | **reference-only or reject** |
| Outdated / unsafe / conflicting | **reject** |
| Too broad / bloated | **adapt or reject** |

## Step 4 — Preserve provenance

Record every copied/adapted artifact in:

```txt
VENDOR_MANIFEST.md
LICENSE_NOTICES.md
ADAPTATION_DIFF.md
SOURCES.md
```

## Step 5 — Compose environment

Final compiled environment contains only what is used:

```txt
compiled-ai-environment/
  AGENTS.md
  skills/
  rules/
  mcp/
```

Remove unused entries.

## Step 6 — Audit result

`AI_ENVIRONMENT_USAGE_MAP.md` must prove every agent/skill/rule/MCP has a real job. If a component does not affect implementation, QA, design, security, deployment, or maintenance — delete it.
