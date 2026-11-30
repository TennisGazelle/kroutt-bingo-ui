import React, { useState } from 'react';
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
  const [calledNumbers, setCalledNumbers] = useState<Set<number>>(new Set());
  const [lastNumber, setLastNumber] = useState<number | null>(null);
  const [gameMode, setGameMode] = useState('line');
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
