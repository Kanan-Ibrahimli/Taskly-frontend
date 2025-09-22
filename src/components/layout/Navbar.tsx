import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineExpandMore } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import ReactCountryFlag from 'react-country-flag';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { Button } from '../buttons/Button';
import { NAV_LINKS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { LANGUAGE_OPTIONS } from '@/constants/languages';
import type { INavbar } from '@/types/Navbar';

import '@/styles/navbar.scss';

import logo from '@/assets/taskly.png';

export const Navbar: FC<INavbar> = ({ isOpen, setIsOpen }) => {
  const { t, i18n } = useTranslation();
  return (
    <>
      <nav className="navbar navbar--main">
        <Link to={'/'} className="navbar__logo">
          <img src={logo} alt="logo" className="navbar__logo--img" />
        </Link>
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

        <div className="navbar__lang-switcher-container">
          {LANGUAGE_OPTIONS.map(({ code, countryCode }) => (
            <Button
              key={code}
              type="button"
              className="navbar__lang-switcher"
              label={
                <>
                  <ReactCountryFlag countryCode={countryCode} svg />
                </>
              }
              onClick={() => i18n.changeLanguage(code)}
            />
          ))}
        </div>

        <button
          type="button"
          className={`navbar__menu-btn ${isOpen ? 'navbar__menu-btn--active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__menu-bar navbar__menu-bar--bar1" />
          <span className="navbar__menu-bar navbar__menu-bar--bar2" />
          <span className="navbar__menu-bar navbar__menu-bar--bar3" />
        </button>
      </nav>

      <nav className="navbar  navbar--tools">
        <Link to={ROUTES.LOGIN} className="navbar__tool-link">
          {t('navbar.login')}
        </Link>
        <Link to={ROUTES.REGISTER} className="navbar__tool-link">
          {t('navbar.getTaskly')}
        </Link>
      </nav>
    </>
  );
};
