import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { AiBanner } from './AiBanner';

const renderAiBanner = () => {
  render(
    <MemoryRouter>
      <AiBanner />
    </MemoryRouter>
  );
};

describe('AiBanner', () => {
  it('renders AI banner text', () => {
    renderAiBanner();

    expect(
      screen.getByText(
        /Accelerate your teams' work with Atlassian Intelligence/i
      )
    ).toBeInTheDocument();
  });

  it('renders learn more link and redirects to proper path', () => {
    renderAiBanner();

    const link = screen.getByRole('link', { name: /learn more./i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', ROUTES.HOME);
  });
});
