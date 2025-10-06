import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { MemoryRouter } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { SignupForm } from './SignupForm';

const renderSignupForm = () => {
  render(
    <MemoryRouter>
      <SignupForm />
    </MemoryRouter>
  );
};

describe('SignupForm', () => {
  it('renders email input with correct label and placeholder', () => {
    renderSignupForm();

    const input = screen.getByLabelText(/email/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute(
      'placeholder',
      expect.stringMatching(/^email$/i)
    );
  });

  it('renders signup link and navigates correctly when clicked', async () => {
    renderSignupForm();

    const link = screen.getByRole('link', { name: /sign up - it's free!/i });
    await userEvent.click(link);

    expect(link).toHaveAttribute('href', ROUTES.REGISTER);
  });
});
