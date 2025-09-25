import { Outlet } from 'react-router-dom';

import { Header } from './Header';
import { Footer } from './footer/Footer';

import '@/styles/layout.scss';

function Layout() {
  return (
    <div className="layout">
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}

export default Layout;
