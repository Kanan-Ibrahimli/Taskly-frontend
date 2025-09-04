import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import * as cookieService from '@/utils/cookieService'; // Import the cookie service
import { ROUTES } from '@/constants/routes';
import { ProtectedRoute } from './ProtectedRoute';
import { jwtDecode } from 'jwt-decode';
import type { Mock } from 'vitest';

const mockNavigate = vi.fn();

vi.mock(import('react-router-dom'), async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: vi.fn(() => mockNavigate),
  };
});

vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn(),
}));

const renderProtectedRoute = () => {
  return render(
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  );
};

describe('ProtectedRoute Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it('should render children when decoded accesToken has valid sub', () => {
    vi.spyOn(cookieService, 'getUserToken').mockReturnValue('valid_token');
    (jwtDecode as Mock).mockReturnValue({ sub: 'user123' });

    renderProtectedRoute();
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
    expect(cookieService.getUserToken).toHaveBeenCalled();
    expect(jwtDecode).toHaveBeenCalledWith('valid_token');
  });

  it('redirects to login when there is no accessToken', async () => {
    vi.spyOn(cookieService, 'getUserToken').mockReturnValue(undefined);

    renderProtectedRoute();
    await waitFor(() =>
      expect(mockNavigate).toHaveBeenCalledWith(ROUTES.LOGIN)
    );
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  it('redirects to login if decoded token has no sub', async () => {
    vi.spyOn(cookieService, 'getUserToken').mockReturnValue('access_token');
    (jwtDecode as Mock).mockReturnValue({ sub: null });

    renderProtectedRoute();

    await waitFor(() =>
      expect(mockNavigate).toHaveBeenCalledWith(ROUTES.LOGIN)
    );
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  it('redirects to login and removes token if jwtDecode throws', async () => {
    vi.spyOn(cookieService, 'getUserToken').mockReturnValue('broken_token');
    const removeSpy = vi.spyOn(cookieService, 'removeUserToken');
    (jwtDecode as Mock).mockImplementation(() => {
      throw new Error('invalid');
    });

    renderProtectedRoute();

    await waitFor(() =>
      expect(mockNavigate).toHaveBeenCalledWith(ROUTES.LOGIN)
    );
    expect(removeSpy).toHaveBeenCalled();
  });
});
