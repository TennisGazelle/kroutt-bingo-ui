import React, { useState } from 'react';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CardScanner } from './CardScanner';
import './App.css';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#f52b97' },
    secondary: { main: '#ba70e8' },
    background: { default: '#30253f', paper: '#30253f' },
    text: { primary: '#f3e8fa', secondary: '#bda9ce' },
  },
  typography: {
    fontFamily: '"Nunito", "Trebuchet MS", "Segoe UI", sans-serif',
  },
  shape: { borderRadius: 16 },
});

const LETTERS = ['B', 'I', 'N', 'G', 'O'];
const bingoLetter = (number: number) => LETTERS[Math.floor((number - 1) / 15)];
const PATTERNS: Record<string, { title: string; cells: number[] }> = {
  line: { title: 'Any 5 in a row', cells: [10, 11, 12, 13, 14] },
  corners: { title: 'The 4 corners', cells: [0, 4, 20, 24] },
  blackout: {
    title: 'Cover all spots',
    cells: Array.from({ length: 25 }, (_, i) => i),
  },
};

function BingoBoard({
  called,
  latest,
  toggle,
}: {
  called: Set<number>;
  latest: number | null;
  toggle: (n: number) => void;
}) {
  return (
    <section className="surface board-panel" aria-labelledby="board-heading">
      <div className="board-heading section-heading">
        <h2 id="board-heading">Master board</h2>
        <span aria-live="polite">{called.size} / 75 called</span>
      </div>
      <div className="board-rows">
        {LETTERS.map((letter, row) => (
          <div className="board-row" key={letter}>
            <div className="letter-tile" aria-hidden="true">
              {letter}
            </div>
            {Array.from({ length: 15 }, (_, col) => {
              const num = row * 15 + col + 1;
              const active = called.has(num);
              return (
                <button
                  key={num}
                  type="button"
                  className={`number-tile${active ? ' is-called' : ''}${latest === num ? ' is-latest' : ''}`}
                  aria-label={`${letter} ${num}, ${active ? 'called' : 'not called'}`}
                  aria-pressed={active}
                  onClick={() => toggle(num)}
                >
                  {num}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function LastCalled({ number }: { number: number | null }) {
  return (
    <section className="surface detail-panel last-panel" aria-labelledby="last-heading">
      <h2 className="section-heading" id="last-heading">
        Last called
      </h2>
      <div className="last-well" aria-live="polite" aria-atomic="true">
        {number === null ? (
          <span className="last-placeholder">— —</span>
        ) : (
          <span className="last-reading">
            <span className="last-letter">{bingoLetter(number)}</span>
            <span className="last-number">{number}</span>
          </span>
        )}
      </div>
    </section>
  );
}

function JoinInfo({ openScanner }: { openScanner: () => void }) {
  return (
    <section className="surface detail-panel join-panel" aria-labelledby="join-heading">
      <div className="join-copy">
        <h2 id="join-heading">Kroutt Bingo Night</h2>
        <p>Players: Watch your cards!</p>
        <p className="join-hint">Mark numbers as they appear on the big screen.</p>
      </div>
      <div className="join-well" aria-label="QR code and join link placeholder">
        <span className="qr-mark" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          QR Code /
          <br />
          Join Link Space
        </span>
      </div>
      <Button className="scan-button" variant="text" onClick={openScanner}>
        📷 Mobile Scan (Beta)
      </Button>
    </section>
  );
}

function PatternPreview({ mode }: { mode: string }) {
  const pattern = PATTERNS[mode] || PATTERNS.line;
  return (
    <div className="pattern-well" aria-label={`Win pattern example: ${pattern.title}`}>
      <div className="pattern-title">{pattern.title}</div>
      <div className="pattern-grid" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => (
          <span
            key={i}
            className={`pattern-cell${pattern.cells.includes(i) ? ' is-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

function GameControls({
  mode,
  selectMode,
  reset,
}: {
  mode: string;
  selectMode: (value: string) => void;
  reset: () => void;
}) {
  return (
    <section className="surface detail-panel controls-panel" aria-labelledby="control-heading">
      <h2 className="section-heading" id="control-heading">
        Game control
      </h2>
      <FormControl fullWidth size="small" className="pattern-select">
        <InputLabel id="win-pattern-label">Win Pattern</InputLabel>
        <Select
          labelId="win-pattern-label"
          label="Win Pattern"
          value={mode}
          onChange={(event) => selectMode(event.target.value)}
        >
          <MenuItem value="line">Single Line</MenuItem>
          <MenuItem value="corners">Four Corners</MenuItem>
          <MenuItem value="blackout">Blackout (Full Card)</MenuItem>
        </Select>
      </FormControl>
      <PatternPreview mode={mode} />
      <Button className="reset-button" variant="outlined" color="error" fullWidth onClick={reset}>
        Reset board
      </Button>
    </section>
  );
}

function App() {
  const [calledNumbers, setCalledNumbers] = useState<Set<number>>(new Set());
  const [lastNumber, setLastNumber] = useState<number | null>(null);
  const [gameMode, setGameMode] = useState<string>('line');
  const [scannerOpen, setScannerOpen] = useState(false);

  const handleScanComplete = (grid: number[][]) => {
    console.log('Scanned Grid:', grid);
    alert('Card Scanned! Check console for grid data.');
  };

  // Preserve the original toggle semantics, including clearing an unmarked latest call.
  const handleToggleNumber = (num: number) => {
    const next = new Set(calledNumbers);
    if (next.has(num)) {
      next.delete(num);
      if (lastNumber === num) {
        setLastNumber(null);
      }
    } else {
      next.add(num);
      setLastNumber(num);
    }
    setCalledNumbers(next);
  };

  const handleReset = () => {
    if (window.confirm('Clear the board?')) {
      setCalledNumbers(new Set());
      setLastNumber(null);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="bingo-app">
        <main className="dashboard">
          <header className="app-header">
            <div className="brand">
              <h1>Kroutt</h1>
              <span className="brand-subtitle">bingo night</span>
            </div>
            <span className="game-status">
              <span className="status-dot" />
              Game in progress
            </span>
          </header>
          <BingoBoard called={calledNumbers} latest={lastNumber} toggle={handleToggleNumber} />
          <div className="detail-grid">
            <LastCalled number={lastNumber} />
            <JoinInfo openScanner={() => setScannerOpen(true)} />
            <GameControls mode={gameMode} selectMode={setGameMode} reset={handleReset} />
          </div>
        </main>
      </div>
      <CardScanner
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onScanComplete={handleScanComplete}
      />
    </ThemeProvider>
  );
}

export default App;
