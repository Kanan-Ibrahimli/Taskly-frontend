import { render, screen } from '@testing-library/react';

import { HeroTitle } from './HeroTitle';

describe('HeroTitle', () => {
  it('renders title and subtitle', () => {
    render(<HeroTitle />);
    expect(
      screen.getByRole('heading', { name: /capture, organize, and tackle/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/escape the clutter and chaos/i)
    ).toBeInTheDocument();
  });
});
