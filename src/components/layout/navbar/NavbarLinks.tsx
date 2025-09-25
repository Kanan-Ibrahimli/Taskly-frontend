import { MdOutlineExpandMore } from 'react-icons/md';
import { useTranslation } from 'react-i18next';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { NAV_LINKS } from '@/constants/navigation';

export const NavbarLinks = () => {
  const { t } = useTranslation();

  return (
    <ul className="navbar__links">
      {NAV_LINKS.map(({ title, id }) => (
        <li key={id}>
          <ButtonIcon
            title={t(`navbar.${title}`)}
            Icon={MdOutlineExpandMore}
            className="navbar__button"
            isRight
          />
        </li>
      ))}
    </ul>
  );
};
