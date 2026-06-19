import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../utils/constants';
import './Navbar.css';

function Logo() {
  return (
    <NavLink to="/" className="navbar__logo" aria-label="Brew & Bloom — Home">
      <svg className="navbar__logo-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path d="M8 14h12a4 4 0 0 1 0 8H10a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" fill="#ECE3CE" />
        <path d="M20 16h2a3 3 0 0 1 0 6h-2" stroke="#ECE3CE" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="navbar__logo-text">Brew & Bloom</span>
    </NavLink>
  );
}

/**
 * Sticky navigation header with mobile hamburger menu
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header className={`navbar ${isOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner container">
        <Logo />

        <button
          className="navbar__toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        <nav
          id="main-navigation"
          className="navbar__nav"
          aria-label="Main navigation"
        >
          <ul className="navbar__list">
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                  end={path === '/'}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {isOpen && (
        <div
          className="navbar__overlay"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
