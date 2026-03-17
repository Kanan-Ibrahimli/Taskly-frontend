import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { VideoLink } from './VideoLink';

describe('VideoLink', () => {
  it('renders a link with correct title and path', () => {
    render(
      <MemoryRouter>
        <VideoLink />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: /watch video/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/');
  });
});
