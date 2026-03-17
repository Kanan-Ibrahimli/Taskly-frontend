import { Link } from 'react-router-dom';

import logo from '@/assets/taskly.png';

export const NavbarLogo = () => (
  <Link to="/" className="navbar__logo">
    <img src={logo} alt="Taskly logo" className="navbar__logo--img" />
  </Link>
);
