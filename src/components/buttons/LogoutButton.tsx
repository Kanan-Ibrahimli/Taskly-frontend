import { ROUTES } from '@/constants/routes';
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';

export const LogoutButton: FC = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    console.log('logged out ');
    localStorage.removeItem('accessToken');
    navigate(ROUTES.HOME);
  };

  return (
    <button type="button" onClick={handleClick}>
      Log out
    </button>
  );
};
