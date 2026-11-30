import { fireEvent, render, screen } from '@testing-library/react';
import { BingoBoard } from './BingoBoard';

test('renders the complete board and reports tile toggles', () => {
  const toggle = vi.fn();
  render(<BingoBoard called={new Set()} latest={null} toggle={toggle} />);

  expect(screen.getAllByRole('button')).toHaveLength(75);
  fireEvent.click(screen.getByRole('button', { name: 'B 1, not called' }));
  expect(toggle).toHaveBeenCalledWith(1);
});
