import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { removeUserToken } from '@/utils/cookieService';
import { Button } from './Button';

export const LogoutButton: FC = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    removeUserToken();
    navigate(ROUTES.LOGIN);
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      className="kanban-page__logout-button"
      label="Log out"
      data-testid="logout-btn"
    />
  );
};
