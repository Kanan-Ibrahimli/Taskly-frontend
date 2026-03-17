import { MdChevronRight } from 'react-icons/md';
import { useTranslation } from 'react-i18next';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { NAV_LINKS } from '@/constants/navigation';

export const MenuLinks = () => {
  const { t } = useTranslation();

  return (
    <ul className="menu__lists">
      {NAV_LINKS.map(({ title, id }) => (
        <li key={id}>
          <ButtonIcon
            title={t(`navbar.${title}`)}
            Icon={MdChevronRight}
            className="menu__list"
            isRight
            size={22}
          />
        </li>
      ))}
    </ul>
  );
};
