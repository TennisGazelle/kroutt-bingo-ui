import { fireEvent, render, screen } from '@testing-library/react';
import { JoinInfo } from './JoinInfo';

test('opens the scanner from the mobile scan button', () => {
  const openScanner = vi.fn();
  render(<JoinInfo openScanner={openScanner} qrValue="https://kroutt.com/scan/?mode=line" />);

  fireEvent.click(screen.getByRole('button', { name: /mobile scan/i }));
  expect(openScanner).toHaveBeenCalledOnce();
});
