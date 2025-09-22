import { useState } from 'react';

import { Menu } from './menu/Menu';
import { Navbar } from './navbar/Navbar';

import '@/styles/header.scss';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={`header ${isOpen ? 'header--active' : ''}`}>
      <Navbar setIsOpen={setIsOpen} isOpen={isOpen} />
      {isOpen && <Menu />}
    </header>
  );
}
