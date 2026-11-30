# Testing, lint, build, CI spoke

Back to [hub](README.md).

## Local commands

- `npm test`: `vitest run`, jsdom environment, globals enabled, setup in [setupTests.ts](../../src/setupTests.ts) (jest-dom matchers). Config is in [vite.config.ts](../../vite.config.ts).
- `npm run lint`: `eslint .` (config in [eslint.config.js](../../eslint.config.js), includes a local JSX one-tag-per-line rule) then `stylelint "src/**/*.css"` (config in [stylelint.config.mjs](../../stylelint.config.mjs)).
- `npm run build`: `tsc --noEmit` then `vite build` into `dist/`.

Tests: one colocated `*.test.tsx` per component under [src/components/](../../src/components/), plus [App.test.tsx](../../src/components/App/App.test.tsx) for integration (toggling and latest-call behavior).

## CI

| Workflow | Trigger | Runs |
|---|---|---|
| [ci.yml](../../.github/workflows/ci.yml) | push and PR to `master` | `npm ci`, build, test (no lint) |
| [pages.yml](../../.github/workflows/pages.yml) | push to `master`, manual | test, build, deploy `dist/` to GitHub Pages |
| [midnight-candy-preview.yml](../../.github/workflows/midnight-candy-preview.yml) | push to `design/midnight-candy-dashboard` | test, build, start Vite, capture screenshot, commit it back |

Gap: lint is not run in any workflow.

## Screenshots

[capture-dashboard.cjs](../../scripts/capture-dashboard.cjs) drives the running app at `127.0.0.1:3000` with Playwright (needs `npm run dev` running) and writes `docs/screenshots/host-dashboard.png`. It clicks buttons by accessible name, so label changes in [BingoBoard.tsx](../../src/components/BingoBoard/BingoBoard.tsx) or [GameControls.tsx](../../src/components/GameControls/GameControls.tsx) break it.

## Agent skills

Skills are registered as a git submodule at `.agents/ai-skills` and linked into `.agents/skills/` and `.claude/skills`. To update: `git submodule update --remote .agents/ai-skills && ./.agents/ai-skills/scripts/install-into-repo.sh`.

## Deploy

Custom domain is `kroutt.com` ([public/CNAME](../../public/CNAME)). See the GitHub Pages section of [README.md](../../README.md).
