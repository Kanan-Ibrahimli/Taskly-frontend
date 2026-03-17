import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/constants/routes';

export const MenuTools = () => {
  const { t } = useTranslation();

  return (
    <div className="menu__tools">
      <Link to={ROUTES.REGISTER} className="menu__tool-link menu__subscription">
        {t('navbar.getTaskly')}
      </Link>
      <Link to={ROUTES.LOGIN} className="menu__tool-link menu__login">
        {t('common.login')}
      </Link>
    </div>
  );
};
