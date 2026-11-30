import { describe, expect, test } from 'vitest';
import { hasWon, parseState, serializeState } from './game';

describe('game snapshots', () => {
  test('round-trips selected numbers and mode', () => {
    const state = { selected: [1, 44, 75], mode: 'corners' as const };
    expect(parseState(serializeState(state))).toEqual(state);
  });

  test('keeps the selected payload compact', () => {
    const query = serializeState({ selected: Array.from({ length: 75 }, (_, index) => index + 1), mode: 'line' });
    expect(query).toMatch(/selected=[a-z0-9]+&mode=line/);
    expect(query.length).toBeLessThan(40);
  });

  test('filters invalid and duplicate selected numbers', () => {
    expect(parseState('?selected=1,1,0,76,nope,3&mode=bad')).toEqual({
      selected: [1, 3],
      mode: 'line',
    });
  });

  test('checks a winning line and free center square', () => {
    const grid = [
      [1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10],
      [11, 12, 0, 14, 15],
      [16, 17, 18, 19, 20],
      [21, 22, 23, 24, 25],
    ];
    expect(hasWon(grid, new Set([11, 12, 14, 15]), 'line')).toBe(true);
    expect(hasWon(grid, new Set([11, 12, 14]), 'line')).toBe(false);
  });
});
