export type GameMode = 'line' | 'corners' | 'blackout';

export const GAME_MODES: GameMode[] = ['line', 'corners', 'blackout'];
export const STORAGE_KEY = 'kroutt-bingo-state';

export interface GameState { selected: number[]; mode: GameMode; }

const patternCells: Record<GameMode, number[]> = {
  line: [10, 11, 12, 13, 14],
  corners: [0, 4, 20, 24],
  blackout: Array.from({ length: 25 }, (_, index) => index),
};

function encodeSelected(selected: number[]): string {
  const mask = selected.reduce((value, number) => value | (1n << BigInt(number - 1)), 0n);
  return mask.toString(36);
}

function decodeSelected(value: string): number[] {
  try {
    const mask = [...value.toLowerCase()].reduce((total, digit) => {
      const number = parseInt(digit, 36);
      if (number > 35) throw new Error('Invalid mask');
      return total * 36n + BigInt(number);
    }, 0n);
    return Array.from({ length: 75 }, (_, index) => index + 1)
      .filter((number) => (mask & (1n << BigInt(number - 1))) !== 0n);
  } catch {
    return [];
  }
}

export function serializeState(state: GameState): string {
  const params = new URLSearchParams();
  if (state.selected.length) params.set('selected', encodeSelected(state.selected));
  params.set('mode', state.mode);
  return params.toString();
}

export function parseState(search: string): GameState {
  const params = new URLSearchParams(search);
  const encoded = params.get('selected') || '';
  const selected = encoded.includes(',')
    ? [...new Set(encoded.split(',').map(Number).filter((number) => Number.isInteger(number) && number >= 1 && number <= 75))].sort((a, b) => a - b)
    : decodeSelected(encoded);
  const requestedMode = params.get('mode') as GameMode;
  return { selected, mode: GAME_MODES.includes(requestedMode) ? requestedMode : 'line' };
}

export function hasWon(grid: number[][], selected: Set<number>, mode: GameMode): boolean {
  return patternCells[mode].every((cell) => {
    const row = Math.floor(cell / 5);
    const column = cell % 5;
    return cell === 12 || selected.has(grid[row]?.[column]);
  });
}

export function getStoredState(): GameState {
  try { return parseState(sessionStorage.getItem(STORAGE_KEY) || ''); }
  catch { return { selected: [], mode: 'line' }; }
}

export function storeState(state: GameState): void {
  sessionStorage.setItem(STORAGE_KEY, serializeState(state));
}
