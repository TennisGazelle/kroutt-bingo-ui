import { render, screen } from '@testing-library/react';
import { CardScanner } from './CardScanner';

test('renders the scanner dialog when open', () => {
  render(<CardScanner open onClose={vi.fn()} onScanComplete={vi.fn()} />);
  expect(screen.getByText('Scan Bingo Card')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /take photo/i })).toBeInTheDocument();
});
