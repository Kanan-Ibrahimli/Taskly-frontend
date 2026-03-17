import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { PrivacyText } from './PrivacyText';

describe('PrivacyText', () => {
  it('renders privacy text and link', () => {
    render(
      <MemoryRouter>
        <PrivacyText />
      </MemoryRouter>
    );
    expect(
      screen.getByText(/By entering my email, I acknowledge/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /atlassian privacy policy/i })
    ).toBeInTheDocument();
  });
});
