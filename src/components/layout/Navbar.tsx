import logo from '@/assets/logo.png';
import { Link, NavLink } from 'react-router-dom';
import '@/styles/navbar.scss';
import { NAV_LINKS } from '@/constants/navigation';
import { MdOutlineExpandMore } from 'react-icons/md';

interface NavbarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function Navbar({ isOpen, setIsOpen }: NavbarProps) {
  return (
    <>
      <nav className="navbar navbar--main">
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
      </nav>

      <nav className="navbar  navbar--tools">
        <Link to="/" className="navbar__tool-link">
          Log in
        </Link>
        <Link to="/" className="navbar__tool-link">
          Get Trello for free
        </Link>
      </nav>
    </>
  );
}
