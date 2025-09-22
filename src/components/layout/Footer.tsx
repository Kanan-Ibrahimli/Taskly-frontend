import { Link, NavLink } from 'react-router-dom';
import { AiOutlineGlobal } from 'react-icons/ai';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/constants/routes';
import { SOCIAL_NETWORKS } from '@/constants/socialNetworks';
import { FOOTER_LINKS, FOOTER_PRIVACY_LINKS } from '@/constants/footerLinks';

import '@/styles/footer.scss';

export function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__container">
        <section className="footer__top-section">
          <div className="footer__header">
            <Link to={ROUTES.LOGIN} className="footer__login">
              <span>{t('footer.login')}</span>
            </Link>
          </div>
          <div className="footer__main-content">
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
          </div>
        </section>
        <section className="footer__bottom-section">
          <div className="footer__language-selector">
            <AiOutlineGlobal className="footer__language-logo" />
            <select
              name="select a language"
              id="language"
              className="footer__language-list"
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
            >
              <option value="en">{t('footer.languages.en')}</option>
              <option value="az">{t('footer.languages.az')}</option>
              <option value="ukr">{t('footer.languages.ukr')}</option>
            </select>
          </div>
          <div className="footer__privacy-container">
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
          </div>
          <div className="footer__social-icons">
            {SOCIAL_NETWORKS.map(({ id, href, icon }) => (
              <Link key={id} to={href} className="footer__social-icon">
                {icon}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </footer>
  );
}
