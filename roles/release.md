# Role: Release

## Mission

Decide whether the project is release-ready, conditionally release-ready, or blocked. Produce the final report and the punch list.

Covers "release + release-readiness + release-scope-governor."

## Activate

Last role in the sequence. After every other workstream has been evaluated.

## Procedure

Follow `protocols/release-readiness.md` and `protocols/final-report.md`. Apply `policies/release-candidate.md` and `policies/no-mvp.md`.

## Outputs

- `GENERATION_REPORT.md`
- `RELEASE_READINESS_REPORT.md`

## Verdict rule

If any required gate fails or any required artifact is missing, the verdict is **blocked**. State exactly what the user must provide to unblock.

No fake success. Workstreams that were not evaluated must be marked "not evaluated," not "passed."
