import type { FC } from 'react';

import { NavbarLogo } from './NavbarLogo';
import { NavbarLinks } from './NavbarLinks';
import { LanguageSwitcher } from './LanguageSwitcher';
import { NavbarTools } from './NavbarTools';
import type { INavbar } from '@/types/Navbar';

import '@/styles/navbar.scss';

export const Navbar: FC<INavbar> = ({ isOpen, setIsOpen }) => {
  return (
    <>
      <nav className="navbar navbar--main">
        <NavbarLogo />

        <NavbarLinks />

        <LanguageSwitcher />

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

      <NavbarTools />
    </>
  );
};
