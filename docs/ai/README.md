# Agent hub: Kroutt Bingo UI

Host dashboard for Kroutt Bingo Night: a React 19 + TypeScript + Vite app with MUI, deployed to GitHub Pages at kroutt.com.

Commands (run from repo root): `npm ci`, `npm run dev` (http://127.0.0.1:3000), `npm test`, `npm run lint` (eslint + stylelint), `npm run build`.

Rules: [rules.md](rules.md). Read only the spoke that matches your task.

## Task router

| Your task touches | Read | Code lives in |
|---|---|---|
| Layout, board, called numbers, win pattern, reset, theme | [ui.md](ui.md) | [src/components/](../../src/components/) |
| Mobile card scan / OCR | [scanner.md](scanner.md) | [CardScanner.tsx](../../src/components/CardScanner/CardScanner.tsx) |
| Tests, lint, build, CI, Pages deploy, screenshots | [testing-ci.md](testing-ci.md) | [vite.config.ts](../../vite.config.ts), [.github/workflows/](../../.github/workflows/) |
| Agent skills wiring | [testing-ci.md](testing-ci.md#agent-skills) | [.agents/skills/](../../.agents/skills/) |
