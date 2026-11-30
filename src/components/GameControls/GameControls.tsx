import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import './GameControls.css';

const PATTERNS: Record<string, { title: string; cells: number[] }> = {
  line: { title: 'Any 5 in a row', cells: [10, 11, 12, 13, 14] },
  corners: { title: 'The 4 corners', cells: [0, 4, 20, 24] },
  blackout: {
    title: 'Cover all spots',
    cells: Array.from({ length: 25 }, (_, index) => index),
  },
};

function PatternPreview({ mode }: { mode: string }) {
  const pattern = PATTERNS[mode] || PATTERNS.line;

  return (
    <div className="pattern-well" aria-label={`Win pattern example: ${pattern.title}`}>
      <div className="pattern-title">{pattern.title}</div>
      <div className="pattern-grid" aria-hidden="true">
        {Array.from({ length: 25 }, (_, index) => (
          <span
            key={index}
            className={`pattern-cell${pattern.cells.includes(index) ? ' is-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

interface GameControlsProps {
  mode: string;
  selectMode: (value: string) => void;
  reset: () => void;
}

export function GameControls({ mode, selectMode, reset }: GameControlsProps) {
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
