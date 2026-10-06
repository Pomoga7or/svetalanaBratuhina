import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logoImg from '../assets/logo1.svg';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <Link to="/" className="header-logo-link" onClick={closeMenu}>
        <img src={logoImg} alt="СВЕТЛАНА БРАТУХИНА" className="header-logo-img" />
      </Link>

      <button
        className={`header-burger ${isMenuOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Переключить меню"
      >
        {isMenuOpen ? 'ЗАКРЫТЬ' : 'МЕНЮ'}
      </button>

      <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          ГЛАВНАЯ
        </NavLink>
        <NavLink
          to="/books"
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          КНИГИ
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          ОБО МНЕ
        </NavLink>
        <NavLink
          to="/contacts"
          className={({ isActive }) => (isActive ? 'active' : '')}
          onClick={closeMenu}
        >
          КОНТАКТЫ
        </NavLink>
      </nav>
    </header>
  );
};