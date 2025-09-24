import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/constants/routes';
import { FooterLinks } from './FooterLinks';
import { FooterLangSelector } from './FooterLangSelector';
import { FooterPrivacyLinks } from './FooterPrivacyLinks';
import { FooterSocialIcons } from './FooterSocialIcons';

import '@/styles/footer.scss';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__container">
        <section className="footer__top-section">
          <div className="footer__header">
            <Link to={ROUTES.LOGIN} className="footer__login">
              <span>{t('common.login')}</span>
            </Link>
          </div>

          <div className="footer__main-content">
            <FooterLinks />
          </div>
        </section>

        <section className="footer__bottom-section">
          <FooterLangSelector />

          <div className="footer__privacy-container">
            <FooterPrivacyLinks />
          </div>

          <FooterSocialIcons />
        </section>
      </div>
    </footer>
  );
}
