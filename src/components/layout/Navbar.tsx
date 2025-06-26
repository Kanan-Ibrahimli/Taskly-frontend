import logo from '@/assets/logo.png';
import { Link } from 'react-router-dom';
import '@/styles/navbar.scss';
import { NAV_LINKS } from '@/constants/navigation';
import { MdOutlineExpandMore } from 'react-icons/md';
import { ButtonIcon } from './commons/ButtonIcon';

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
          {NAV_LINKS.map(({ title, id }) => (
            <ButtonIcon
              key={id}
              title={title}
              Icon={MdOutlineExpandMore}
              className="navbar__button"
              isRight
            />
          ))}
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
        <Link to="/signup" className="navbar__tool-link">
          Get Trello for free
        </Link>
      </nav>
    </>
  );
}
