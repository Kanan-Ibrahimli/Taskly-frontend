import { useEffect, type FC, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { useUserId } from '@/hooks/useUserId';

interface IProtectedRoute {
  children: ReactNode;
}

export const ProtectedRoute: FC<IProtectedRoute> = ({ children }) => {
  const navigate = useNavigate();
  const userId = useUserId();

  useEffect(() => {
    if (!userId) {
      navigate(ROUTES.LOGIN);
    }
  }, [userId, navigate]);

  if (!userId) {
    return null;
  }

  return children;
};
