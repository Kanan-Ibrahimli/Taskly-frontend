import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { ROUTES } from '@/constants/routes';
import { ProtectedRoute } from './ProtectedRoute';

const mockNavigate = vi.fn();

vi.mock(import('react-router-dom'), async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useNavigate: vi.fn(() => mockNavigate),
  };
});

const mockUseUserId = vi.fn();
vi.mock('@/hooks/useUserId', () => ({
  useUserId: () => mockUseUserId(),
}));

const renderProtectedRoute = (userId: string | null) => {
  mockUseUserId.mockReturnValue(userId);
  render(
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  );
};

describe('ProtectedRoute Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render children when userId is available', () => {
    renderProtectedRoute('valid_id');
    const protectedElement = screen.getByText('Protected Content');
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(protectedElement).toBeInTheDocument();
  });

  it('redirects to login when userId is null', async () => {
    renderProtectedRoute(null);
    await waitFor(() =>
      expect(mockNavigate).toHaveBeenCalledWith(ROUTES.LOGIN)
    );
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });
});
