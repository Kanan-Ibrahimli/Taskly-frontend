import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { FOOTER_LINKS } from '@/constants/footerLinks';

export const FooterLinks = () => {
  const { t } = useTranslation();

  return (
    <ul className="footer__lists">
      {FOOTER_LINKS.map(({ id, title, description, href }) => (
        <li key={id} className="footer__list">
          <NavLink to={href} className="footer__links">
            <p className="footer__link-title">{t(title)}</p>
            <p className="footer__link-description">{t(description)}</p>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
