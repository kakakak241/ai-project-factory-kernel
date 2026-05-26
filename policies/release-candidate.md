# Policy: Release Candidate Quality Bar

Every generated project must aim for release-candidate quality. See `policies/no-mvp.md` for the definition.

## Required evidence per project

- product requirements
- architecture decisions
- implementation files
- AI development environment
- security/privacy
- test/validation path
- deployment path
- release readiness report

A minimal project is acceptable only when minimality is the correct production architecture.

## Engineering quality

- deterministic run instructions
- no unresolved imports
- no fake placeholders unless listed in `RELEASE_READINESS_REPORT.md`
- environment variables documented
- clean code organization
- validation and error states
- safe defaults
- no unnecessary dependencies

## Product quality

- user flows complete
- content coherent
- CTAs match business goal
- edge cases considered
- assumptions documented

## Design quality

- consistent visual system
- responsive layout
- accessible interactions
- no generic template feel (unless user requested simple output)
- motion supports usability

## Security quality

- no secrets committed
- authentication and permissions handled when needed
- inputs validated
- external integrations documented
- data/privacy decisions documented

## Delivery quality

- tests/checks exist
- deployment instructions exist
- missing external assets/keys identified
- final report explains release readiness

See `protocols/release-readiness.md` for gates and the validation procedure.
