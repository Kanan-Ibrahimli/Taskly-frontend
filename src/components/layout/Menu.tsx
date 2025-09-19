import { Link } from 'react-router-dom';
import { MdChevronRight } from 'react-icons/md';
import { useTranslation } from 'react-i18next';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { NAV_LINKS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';

import '@/styles/menu.scss';

export function Menu() {
  const { t } = useTranslation();

  return (
    <div className="menu">
      <ul className="menu__lists">
        {NAV_LINKS.map(({ title, id }) => (
          <ButtonIcon
            key={id}
            title={t(`navbar.${title}`)}
            Icon={MdChevronRight}
            className="menu__list"
            isRight
            size={22}
          />
        ))}
      </ul>

      <div className="menu__tools">
        <Link
          to={ROUTES.REGISTER}
          className="menu__tool-link menu__subscription"
        >
          {t('navbar.getTaskly')}
        </Link>

        <Link to={ROUTES.LOGIN} className="menu__tool-link menu__login">
          {t('navbar.login')}
        </Link>
      </div>
    </div>
  );
}
