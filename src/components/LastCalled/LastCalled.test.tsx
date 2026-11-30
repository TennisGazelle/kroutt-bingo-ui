import { render, screen } from '@testing-library/react';
import { LastCalled } from './LastCalled';

test('renders the placeholder without a called number', () => {
  render(<LastCalled number={null} />);
  expect(screen.getByText('— —')).toBeInTheDocument();
});

test('renders the bingo letter and number', () => {
  render(<LastCalled number={57} />);
  expect(screen.getByText('G')).toBeInTheDocument();
  expect(screen.getByText('57')).toBeInTheDocument();
});
