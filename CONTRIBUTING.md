# Contributing

Thanks for helping improve AI Project Factory Kernel.

## Before you open a PR

1. Run `npm run doctor` — structure must pass.
2. Run `npm test` — doctor + security checks must pass.
3. Keep changes focused. Do not expand scope beyond the issue or proposal.
4. Do not commit secrets, real API keys, or proprietary assets.

## Platform support

Maintenance scripts use **Node.js 18+** and work on **Windows**, **Linux**, and **macOS**.

```bash
npm run setup
npm run doctor
npm test
```

Optional: `./scripts/*.sh` on Unix calls the same Node scripts.

## What to contribute

- Policy/protocol clarifications
- Better examples and templates
- IDE/MCP config updates
- Documentation fixes
- Doctor checks for drift prevention

## What this repo is not

- Not a universal app boilerplate
- Not a place to commit generated application code from factory runs

Generated projects belong in separate repositories.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
