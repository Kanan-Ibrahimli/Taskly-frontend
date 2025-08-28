import { useState } from 'react';

import { Menu } from './Menu';
import { Navbar } from './Navbar';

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
