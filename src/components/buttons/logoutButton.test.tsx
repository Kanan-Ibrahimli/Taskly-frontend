import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

import { ROUTES } from '@/constants/routes';
import { LogoutButton } from './LogoutButton';

const mockNavigate = vi.fn();

vi.mock(import('react-router-dom'), async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: vi.fn(() => mockNavigate),
  };
});

const renderLogoutButtonComponent = () => {
  render(<LogoutButton />);
};

const getButton = () => screen.getByRole('button', { name: 'Log out' });

describe('LogoutButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    renderLogoutButtonComponent();
  });

  test('should render the element correctly', () => {
    const button = getButton();

    expect(button).toBeInTheDocument();
  });

  test('should clear access token from localStorage when logout button is clicked', () => {
    vi.spyOn(Storage.prototype, 'removeItem');
    Storage.prototype.removeItem = vi.fn();

    const button = getButton();
    fireEvent.click(button);

    expect(localStorage.removeItem).toHaveBeenCalledTimes(2);
    expect(localStorage.removeItem).toHaveBeenCalledWith('accessToken');
    expect(localStorage.removeItem).toHaveBeenCalledWith('userId');
  });

  test('should redirects to home when logout button is clicked', () => {
    const button = getButton();
    fireEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(ROUTES.HOME);
  });
});
