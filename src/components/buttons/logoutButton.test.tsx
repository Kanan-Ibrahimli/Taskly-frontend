import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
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
  render(
    <BrowserRouter>
      <LogoutButton />
    </BrowserRouter>
  );
};

const getButton = () => screen.getByRole('button', { name: 'Log out' });

describe('Test for button component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should render the element correctly', () => {
    renderLogoutButtonComponent();

    const button = getButton();

    expect(button).toBeInTheDocument();
  });

  test('should clear access token from localStorage on click', () => {
    vi.spyOn(Storage.prototype, 'removeItem');
    Storage.prototype.removeItem = vi.fn();
    renderLogoutButtonComponent();

    const button = getButton();

    fireEvent.click(button);
    expect(localStorage.removeItem).toHaveBeenCalledTimes(1);
    expect(localStorage.removeItem).toHaveBeenCalledWith('accessToken');
  });

  test('should redirect to home on logout', () => {
    renderLogoutButtonComponent();

    const button = getButton();
    fireEvent.click(button);
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(ROUTES.HOME);
  });
});
