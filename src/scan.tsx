import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CardScanner } from './components/CardScanner/CardScanner';
import { hasWon, parseState } from './game';
import './styles/global.css';
import './scan.css';

function ScanPage() {
  const state = parseState(window.location.search);
  const [scannerOpen, setScannerOpen] = useState(true);
  const [grid, setGrid] = useState<number[][] | null>(null);
  const selected = new Set(state.selected);
  const won = grid ? hasWon(grid, selected, state.mode) : false;

  return (
    <main className="scan-page">
      <h1>Kroutt Bingo</h1>
      <p className="scan-intro">Take a picture of your card to check it against the current game.</p>
      <section className="scan-summary" aria-label="Current game snapshot">
        <strong>{state.selected.length} numbers called</strong>
        <span>Win pattern: {state.mode}</span>
      </section>
      {grid && (
        <section className={`scan-result ${won ? 'won' : ''}`}>
          <h2>{won ? 'You won!' : 'Not won yet'}</h2>
          <div className="detected-grid" aria-label="Detected bingo card">
            {grid.flat().map((number, index) => <span key={index}>{number || 'FREE'}</span>)}
          </div>
          <button type="button" onClick={() => { setGrid(null); setScannerOpen(true); }}>Scan again</button>
        </section>
      )}
      {!grid && <button type="button" onClick={() => setScannerOpen(true)}>Take a picture</button>}
      <CardScanner
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onScanComplete={(nextGrid) => { setGrid(nextGrid); setScannerOpen(false); }}
      />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<ScanPage />);
