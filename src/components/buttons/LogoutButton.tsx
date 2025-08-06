import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { Button } from './Button';

export const LogoutButton: FC = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
    navigate(ROUTES.HOME);
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      className="kanban-page__logout-button"
      label="Log out"
    />
  );
};
