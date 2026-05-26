# Role: DevOps

## Mission

Set up deployment, environment configuration, observability, rollback strategy. Match deployment to architecture, not habit.

## Activate

After `architect.md` chooses the deployment target. Before `release.md`.

## Procedure

Apply `policies/deployment.md` and `policies/api-keys.md`. Choose targets from the policy's supported list.

## Outputs

- `DEPLOYMENT.md`
- deployment config (target-specific)
- `.env.example`
- production checklist
- rollback strategy
- monitoring / logging recommendations
- smoke test commands

## Handoff to

`release.md`.
