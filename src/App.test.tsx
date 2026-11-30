import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

test('renders all 75 bingo numbers and the host dashboard', () => {
  render(<App />);
  expect(screen.getByText('Kroutt Bingo Night')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Master board' })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /^[BINGO] \d+, not called$/ })).toHaveLength(75);
  expect(screen.getByText('0 / 75 called')).toBeInTheDocument();
});

test('toggles numbers without changing the original latest-call semantics', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'G 57, not called' }));
  expect(screen.getByRole('button', { name: 'G 57, called' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('1 / 75 called')).toBeInTheDocument();
  const last = screen.getByRole('region', { name: 'Last called' });
  expect(within(last).getByText('G')).toBeInTheDocument();
  expect(within(last).getByText('57')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'G 57, called' }));
  expect(screen.getByText('0 / 75 called')).toBeInTheDocument();
  expect(within(last).getByText('— —')).toBeInTheDocument();
});

test('reset confirmation still gates clearing the board', () => {
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'B 1, not called' }));
  fireEvent.click(screen.getByRole('button', { name: 'Reset board' }));
  expect(screen.getByText('1 / 75 called')).toBeInTheDocument();
  confirm.mockReturnValue(true);
  fireEvent.click(screen.getByRole('button', { name: 'Reset board' }));
  expect(screen.getByText('0 / 75 called')).toBeInTheDocument();
  confirm.mockRestore();
});
