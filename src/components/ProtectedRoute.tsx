import { ROUTES } from '@/constants/routes';
import type { FC, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem('accessToken');

  if (!token) {
    navigate(ROUTES.LOGIN);
    return null;
  }

  return children;
};

export default ProtectedRoute;
