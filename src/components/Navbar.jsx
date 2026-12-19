import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NavLogo } from './IntroLogo';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const location = useLocation();
  const menuOpen = openPath === location.pathname;

  const toggleMenu = () => {
    setOpenPath((prev) =>
      prev === location.pathname ? null : location.pathname
    );
  };

  const closeMenu = () => {
    setOpenPath(null);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <NavLogo />
        </Link>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `navbar__link${isActive ? ' navbar__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={toggleMenu}
        >
          <span className="navbar__toggle-bars" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="navbar__toggle-text">{menuOpen ? 'Close' : 'Pages'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="navbar__drawer"
          aria-label="Mobile navigation"
        >
          <div className="container navbar__drawer-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `navbar__drawer-link${isActive ? ' navbar__drawer-link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
