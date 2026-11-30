import './LastCalled.css';

const LETTERS = ['B', 'I', 'N', 'G', 'O'];
const bingoLetter = (number: number) => LETTERS[Math.floor((number - 1) / 15)];

interface LastCalledProps {
  number: number | null;
}

export function LastCalled({ number }: LastCalledProps) {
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
