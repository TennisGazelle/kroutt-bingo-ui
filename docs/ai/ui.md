# UI spoke

Back to [hub](README.md). Verified against the working tree on branch `docs/agent-docs`, which includes an uncommitted component refactor.

## File map

| File | Role | Change it when |
|---|---|---|
| [App.tsx](../../src/components/App/App.tsx) | Owns all game state (called numbers, last call, win pattern, scanner open), MUI theme, layout | Adding state, changing the theme, or changing what the reset/scan handlers do |
| [BingoBoard.tsx](../../src/components/BingoBoard/BingoBoard.tsx) | 75-number grid (5 rows × 15), toggles numbers via `toggle` prop | Changing the grid or number tile labels (tests match `"B 1, not called"` style labels) |
| [LastCalled.tsx](../../src/components/LastCalled/LastCalled.tsx) | Shows the latest call as letter + number | Changing the last-call display |
| [GameControls.tsx](../../src/components/GameControls/GameControls.tsx) | Win-pattern select, pattern preview, reset button; holds the `PATTERNS` table | Adding a win pattern: add it to `PATTERNS` and to the `MenuItem` list |
| [JoinInfo.tsx](../../src/components/JoinInfo/JoinInfo.tsx) | Join copy, live QR code, "Mobile Scan (Beta)" button | Changing join text or the scan entry point |
| [game.ts](../../src/game.ts) | Shared snapshot serialization, persistence, and win evaluation | Changing QR state or win checking |
| [global.css](../../src/styles/global.css) | CSS variables (`--base`, `--pink`, shadows) and body defaults | Changing palette or shared surface shadows |
| [index.tsx](../../src/index.tsx) | Entry: mounts `App` in StrictMode, imports global CSS | Rarely |

## Style notes

- Win patterns are indices 0–24 into the 5×5 card, row-major. `line` = the middle row (`[10..14]`), `corners` = `[0,4,20,24]`, `blackout` = all.
- Toggling a number adds it to `calledNumbers` and makes it the latest call. Un-marking the latest number clears `lastNumber` (see `handleToggleNumber` in App.tsx).
- Reset asks `window.confirm` first.
- Visual tokens come from CSS variables in global.css, not hard-coded colors in components. The MUI theme palette in App.tsx uses the same hex values.
- Component CSS is imported by the component itself (for example `import './App.css'`).

## Known gaps

- `handleScanComplete` in App.tsx only `console.log`s the grid and calls `alert`. Scanner output is not yet wired into the board.
- The "LETTERS" array and `bingoLetter` helper appear in both BingoBoard.tsx and LastCalled.tsx. Move them to one module if you touch either file.
