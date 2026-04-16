import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the default dashboard layout', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: /sagara tech/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /project/i })).toBeInTheDocument();
  expect(screen.getByText(/beranda/i)).toBeInTheDocument();
});
