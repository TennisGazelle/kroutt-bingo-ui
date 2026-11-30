# Project rules

Back to [hub](README.md).

- **DRY:** one source of truth per fact. Shared constants (for example the `B I N G O` letters) belong in one module, not copied into components. Docs link to code instead of copying it.
- **Architecture as used here:** function components with props; state lives in [App.tsx](../../src/components/App/App.tsx) and is passed down. Theme is created once in `App.tsx`. Styles are per-component CSS files plus [global.css](../../src/styles/global.css) CSS variables.
- **Style:** match the surrounding code. Keep one JSX tag per line (enforced by the local eslint rule in [eslint.config.js](../../eslint.config.js)). Components are named exports.
- **Tests:** colocated `*.test.tsx` next to each component. Add or update a test with each behavior change.
- **No assumptions:** verify facts against code or official docs before stating them. When a decision is ambiguous, ask the user instead of guessing.
- **Model policy:** plan and review on a high-capability model; execute an approved plan on a lower-capacity model at moderate reasoning effort.
- **No git changes without approval:** do not commit, create or switch branches, rebase, merge, stash, or change submodules unless the user explicitly asks in that message. Leave changes uncommitted in the working tree and summarize them at the end of the turn. The user reviews and approves every commit.
- **Docs in the same change:** update the spoke that describes code you change, in the same PR.
