import logo from '@/assets/logo.png';
import { Link, NavLink } from 'react-router-dom';
import '@/styles/navbar.scss';
import { useState } from 'react';
import { NAV_LINKS } from '@/constants/navigation';
import { MdOutlineExpandMore } from 'react-icons/md';
import { Menu } from './Menu';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`navbar ${isOpen ? 'navbar--active' : ''}`}>
      <div className="navbar__inner">
        <Link to={'/'} className="navbar__logo">
          <img src={logo} alt="logo" className="navbar__logo--img" />
        </Link>

        <ul className="navbar__links">
          {NAV_LINKS.map(({ href, title, id }) =>
            href ? (
              <NavLink key={id} to={href} className="navbar__link">
                {title}
              </NavLink>
            ) : (
              <button key={id} type="button" className="navbar__button">
                {title} <MdOutlineExpandMore />
              </button>
            )
          )}
        </ul>

        <div className="navbar__tools">
          <Link to="/" className="navbar__tool-link">
            Log in
          </Link>
          <Link to="/" className="navbar__tool-link">
            Get Trello for free
          </Link>
        </div>

        <button
          type="button"
          className={`navbar__menu-btn ${isOpen ? 'navbar__menu-btn--active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <div className="navbar__menu-bar navbar__menu-bar--bar1" />
          <div className="navbar__menu-bar navbar__menu-bar--bar2" />
          <div className="navbar__menu-bar navbar__menu-bar--bar3" />
        </button>
      </div>
      <Menu />
    </nav>
  );
}
