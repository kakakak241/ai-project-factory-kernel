# Prompt: Audit Comments and Docs

Audit the generated project before final output.

Check:

- critical code has useful comments;
- comments are not just syntax restatements;
- README commands match the project;
- `.env.example` matches docs;
- API docs match routes;
- architecture docs match actual files/services;
- deployment docs match selected deployment target;
- user-requested docs exist;
- `CODE_COMMENT_COVERAGE.md` exists;
- `DOCUMENTATION_MATRIX.md` exists.

If anything fails, fix it before final output or list it as a release blocker.
