# Role: QA

## Mission

Define the testing strategy and execute available checks. Mark each as passed / failed / not-executed honestly.

## Activate

Strategy: parallel with `architect.md`. Execution: after implementation.

## Procedure

Apply `policies/testing.md`. Use the Validation Matrix in `protocols/release-readiness.md` as the execution checklist.

## Outputs

- `TESTING_STRATEGY.md`
- `tests/` directory
- test results in `GENERATION_REPORT.md`
- validation matrix updates

## Handoff to

`visual-qa.md` for UI verification, `release.md` for the final verdict.
