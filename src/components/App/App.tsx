import React, { useState } from 'react';
import { serializeState, getStoredState, storeState, type GameMode } from '../../game';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BingoBoard } from '../BingoBoard/BingoBoard';
import { CardScanner } from '../CardScanner/CardScanner';
import { GameControls } from '../GameControls/GameControls';
import { JoinInfo } from '../JoinInfo/JoinInfo';
import { LastCalled } from '../LastCalled/LastCalled';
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

export default function App() {
  const storedState = getStoredState();
  const [calledNumbers, setCalledNumbers] = useState<Set<number>>(new Set(storedState.selected));
  const [lastNumber, setLastNumber] = useState<number | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>(storedState.mode);
  const [scannerOpen, setScannerOpen] = useState(false);

  const handleScanComplete = (grid: number[][]) => {
    console.log('Scanned Grid:', grid);
    alert('Card Scanned! Check console for grid data.');
  };

  // Preserve the original toggle semantics, including clearing an unmarked latest call.
  const handleToggleNumber = (number: number) => {
    const next = new Set(calledNumbers);
    if (next.has(number)) {
      next.delete(number);
      if (lastNumber === number) {
        setLastNumber(null);
      }
    } else {
      next.add(number);
      setLastNumber(number);
    }
    setCalledNumbers(next);
    storeState({ selected: [...next].sort((a, b) => a - b), mode: gameMode });
  };

  const handleModeChange = (mode: string) => {
    const nextMode = mode as GameMode;
    setGameMode(nextMode);
    storeState({ selected: [...calledNumbers].sort((a, b) => a - b), mode: nextMode });
  };

  const handleReset = () => {
    if (window.confirm('Clear the board?')) {
      setCalledNumbers(new Set());
      setLastNumber(null);
      storeState({ selected: [], mode: gameMode });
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
            <JoinInfo
              openScanner={() => setScannerOpen(true)}
              qrValue={`${window.location.origin}/scan/?${serializeState({ selected: [...calledNumbers].sort((a, b) => a - b), mode: gameMode })}`}
            />
            <GameControls mode={gameMode} selectMode={handleModeChange} reset={handleReset} />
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
