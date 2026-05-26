# Release Gates

Release gates are project-specific. Define them before implementation.

## Gate 1 — Requirements locked

- [ ] Clarifying questions answered or assumptions documented.
- [ ] PRD created.
- [ ] Non-goals documented.

## Gate 2 — AI environment composed

- [ ] Internet-first discovery complete.
- [ ] Vendor artifacts copied/adapted/rejected.
- [ ] Project-specific agents, skills, rules and MCP selected.
- [ ] AI environment usage map complete.

## Gate 3 — Architecture approved

- [ ] Architecture diagram or explanation exists.
- [ ] Stack decision exists.
- [ ] Data/API contracts exist if needed.

## Gate 4 — Implementation validated

- [ ] Build passes.
- [ ] Core flows work.
- [ ] Tests run or limitations documented.

## Gate 5 — Visual quality validated

Only if UI exists.

- [ ] Screenshots reviewed with AI eyes.
- [ ] Mobile and desktop pass.
- [ ] Visual QA report exists.

## Gate 6 — Security validated

- [ ] Threat model exists.
- [ ] Secrets policy followed.
- [ ] Security checklist complete.

## Gate 7 — Deployment readiness

- [ ] `.env.example` exists.
- [ ] deployment docs exist.
- [ ] production limitations documented.

## Gate 8 — Release decision

- [ ] `RELEASE_READINESS_REPORT.md` complete.
- [ ] Known limitations listed.
- [ ] Next steps listed.

## Documentation/commenting release gate

- [ ] Documentation scope was asked or safely defaulted.
- [ ] `DOCUMENTATION_MATRIX.md` exists.
- [ ] `CODE_COMMENT_COVERAGE.md` exists.
- [ ] README commands match the generated project.
- [ ] Critical code paths have useful comments.
- [ ] Security-sensitive code is commented.
- [ ] API/deployment/admin docs exist if required.
- [ ] Docs do not claim unverified production guarantees.
