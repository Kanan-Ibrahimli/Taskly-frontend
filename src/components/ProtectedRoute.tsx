import { useEffect, type FC, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { getUserToken } from '@/utils/cookieService';

interface IProtectedRoute {
  children: ReactNode;
}

export const ProtectedRoute: FC<IProtectedRoute> = ({ children }) => {
  const navigate = useNavigate();
  const token = getUserToken();

  useEffect(() => {
    if (!token) {
      navigate(ROUTES.LOGIN);
    }
  }, [token, navigate]);

  if (!token) {
    return null;
  }

  return children;
};
