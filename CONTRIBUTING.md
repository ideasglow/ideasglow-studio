# Contributing to IdeasGlow Studio

Thank you for your interest in contributing to **IdeasGlow Studio**.

## How to contribute
- **Bug reports**: Open an issue with your OS, browser version, and clear reproduction steps.
- **UI & workflow improvements**: Keep changes modular, typed in TypeScript, and free of external tracking or hardcoded credentials.
- **Documentation & translations**: Improvements to `README.md`, `README.zh-CN.md`, and `docs/` are always welcome.

## Before opening a pull request
1. Run `npm run typecheck` (or `bun run typecheck`).
2. Run `npm run audit:public` to verify no secrets, environment files, or external network paths were introduced.
3. Run `npm run build` to ensure the production bundle compiles cleanly.
