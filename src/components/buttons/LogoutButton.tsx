import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';

export const LogoutButton: FC = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
    navigate(ROUTES.HOME);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="kanban-page__logout-button"
    >
      Log out
    </button>
  );
};
