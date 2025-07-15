import { Link, NavLink } from 'react-router-dom';
import { AiOutlineGlobal } from 'react-icons/ai';

import '@/styles/footer.scss';
import footerLogo from '@/assets/footer-logo.png';
import { SOCIAL_NETWORKS } from '@/constants/socialNetworks';
import { FOOTER_LINKS, FOOTER_PRIVACY_LINKS } from '@/constants/footerLinks';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <section className="footer__top-section">
          <div className="footer__header">
            <Link to={'/'} className="footer__logo">
              <img
                src={footerLogo}
                alt="this is a logo of trello"
                className="footer__logo--img"
              />
            </Link>
            <Link to={'/'} className="footer__login">
              <span>Log in</span>
            </Link>
          </div>
          <div className="footer__main-content">
            <ul className="footer__lists">
              {FOOTER_LINKS.map(({ id, title, description, href }) => (
                <li key={id} className="footer__list">
                  <NavLink to={href} className="footer__links">
                    <p className="footer__link-title">{title}</p>
                    <p className="footer__link-description">{description}</p>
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
            >
              <option value="en">English</option>
              <option value="az">Azerbaijani</option>
              <option value="ukr">Ukrainian</option>
              <option value="hu">Hungarian</option>
            </select>
          </div>
          <div className="footer__privacy-container">
            <ul className="footer__privacy-links">
              {FOOTER_PRIVACY_LINKS.map(({ id, content, href }) => (
                <li key={id} className="footer__privacy-item">
                  <NavLink to={href} className="footer__privacy-link">
                    {content}
                  </NavLink>
                </li>
              ))}
              <li className="footer__privacy-item">
                <p className="footer__privacy-copyright">
                  Copyright © 2024 Atlassian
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
