import './BingoBoard.css';

const LETTERS = ['B', 'I', 'N', 'G', 'O'];

interface BingoBoardProps {
  called: Set<number>;
  latest: number | null;
  toggle: (number: number) => void;
}

export function BingoBoard({ called, latest, toggle }: BingoBoardProps) {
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
            {Array.from({ length: 15 }, (_, column) => {
              const number = row * 15 + column + 1;
              const active = called.has(number);

              return (
                <button
                  key={number}
                  type="button"
                  className={`number-tile${active ? ' is-called' : ''}${latest === number ? ' is-latest' : ''}`}
                  aria-label={`${letter} ${number}, ${active ? 'called' : 'not called'}`}
                  aria-pressed={active}
                  onClick={() => toggle(number)}
                >
                  {number}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
