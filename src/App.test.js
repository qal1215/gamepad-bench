import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Gamepad Bench title', () => {
  render(<App />);
  const titleElement = screen.getByText(/gamepad bench/i);
  expect(titleElement).toBeInTheDocument();
});
