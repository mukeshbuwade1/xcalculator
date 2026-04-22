import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders calculator and computes expressions', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: '7' }));
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  fireEvent.click(screen.getByRole('button', { name: '3' }));
  fireEvent.click(screen.getByRole('button', { name: '=' }));

  expect(screen.getByDisplayValue('7+3')).toBeInTheDocument();
  expect(screen.getByText('10')).toBeInTheDocument();
});
