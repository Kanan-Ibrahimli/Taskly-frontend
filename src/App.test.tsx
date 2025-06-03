import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Hello Test', () => {
  render(<App />);
  expect(screen.getByText('Helkkklo')).toBeInTheDocument();
});
