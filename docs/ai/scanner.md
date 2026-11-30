# Mobile card scanner spoke

Back to [hub](README.md).

## File map

- [CardScanner.tsx](../../src/components/CardScanner/CardScanner.tsx): MUI `Dialog` with a camera-capable file input (`accept="image/*"`, `capture="environment"`), runs Tesseract OCR, parses a 5×5 grid.
- [scan.tsx](../../src/scan.tsx): Mobile scan entry point; evaluates the detected card against the QR snapshot.
- [CardScanner.css](../../src/components/CardScanner/CardScanner.css): dialog styles.
- [CardScanner.test.tsx](../../src/components/CardScanner/CardScanner.test.tsx): checks the dialog renders when open.
- Opened from [JoinInfo.tsx](../../src/components/JoinInfo/JoinInfo.tsx) through the `openScanner` prop; wired in [App.tsx](../../src/components/App/App.tsx).

## Behavior

1. User picks an image. Tesseract (`eng`) recognizes it, reporting progress via `setStatus`.
2. `parseGridFromText` pulls every digit run from the OCR lines. It returns `null` if fewer than 24 numbers are found, otherwise a 5×5 grid.
3. On success it calls `onScanComplete(grid)` and `onClose()`. On failure it shows a retry message.

## Gotchas

- OCR is the slowest path. Tests do not run Tesseract; only the dialog render is tested.
- Grid parsing assumes the card's numbers are read in order; a misread digit shifts the grid.
- `App.tsx` currently handles the result with `console.log` and `alert` (see [ui.md](ui.md) known gaps).

Related: [ui.md](ui.md), [testing-ci.md](testing-ci.md).
