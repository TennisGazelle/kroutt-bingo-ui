import { fireEvent, render, screen } from '@testing-library/react';
import { GameControls } from './GameControls';

test('renders the selected pattern and reset control', () => {
  const selectMode = vi.fn();
  const reset = vi.fn();
  render(<GameControls mode="corners" selectMode={selectMode} reset={reset} />);

  expect(screen.getByLabelText('Win pattern example: The 4 corners')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Reset board' }));
  expect(reset).toHaveBeenCalledOnce();
});
