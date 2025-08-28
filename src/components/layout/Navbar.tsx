import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineExpandMore } from 'react-icons/md';

import { ButtonIcon } from '@/components/commons/ButtonIcon';
import { NAV_LINKS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import type { INavbar } from '@/types/Navbar';

import '@/styles/navbar.scss';

import logo from '@/assets/taskly.png';

export const Navbar: FC<INavbar> = ({ isOpen, setIsOpen }) => (
  <>
    <nav className="navbar navbar--main">
      <Link to={'/'} className="navbar__logo">
        <img src={logo} alt="logo" className="navbar__logo--img" />
      </Link>

      <ul className="navbar__links">
        {NAV_LINKS.map(({ title, id }) => (
          <li key={id}>
            <ButtonIcon
              title={title}
              Icon={MdOutlineExpandMore}
              className="navbar__button"
              isRight
            />
          </li>
        ))}
      </ul>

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
        Log in
      </Link>
      <Link to={ROUTES.REGISTER} className="navbar__tool-link">
        Get Taskly for free
      </Link>
    </nav>
  </>
);
