import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { FOOTER_PRIVACY_LINKS } from '@/constants/footerLinks';

export const FooterPrivacyLinks = () => {
  const { t } = useTranslation();

  return (
    <ul className="footer__privacy-links">
      {FOOTER_PRIVACY_LINKS.map(({ id, content, href }) => (
        <li key={id} className="footer__privacy-item">
          <NavLink to={href} className="footer__privacy-link">
            {t(content)}
          </NavLink>
        </li>
      ))}
      <li className="footer__privacy-item">
        <p className="footer__privacy-copyright">
          {t('footer.privacy.copyright')}
        </p>
      </li>
    </ul>
  );
};
