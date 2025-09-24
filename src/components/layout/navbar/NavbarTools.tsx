import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/constants/routes';

export const NavbarTools = () => {
  const { t } = useTranslation();

  return (
    <nav className="navbar navbar--tools">
      <Link to={ROUTES.LOGIN} className="navbar__tool-link">
        {t('common.login')}
      </Link>
      <Link to={ROUTES.REGISTER} className="navbar__tool-link">
        {t('navbar.getTaskly')}
      </Link>
    </nav>
  );
};
