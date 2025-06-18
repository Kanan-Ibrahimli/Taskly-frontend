import '@/styles/menu.scss';
import { MdChevronRight } from 'react-icons/md';
import { NAV_LINKS } from '@/constants/navigation';
import { Link, NavLink } from 'react-router-dom';

export function Menu() {
  return (
    <div className="menu">
      <ul className="menu__lists">
        {NAV_LINKS.map(({ title, id }) => (
          <li key={id} className="menu__list">
            <NavLink to={'/'} className="menu__links">
              {title}
            </NavLink>
            <MdChevronRight size="25" />
          </li>
        ))}
      </ul>

      <div className="menu__tools">
        <Link to="/" className="menu__tool-link menu__subscription">
          Get Trello for free
        </Link>

        <Link to="/" className="menu__tool-link menu__login">
          Log in
        </Link>
      </div>
    </div>
  );
}
