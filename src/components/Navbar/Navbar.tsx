import { useState } from 'react';
import type { NavLink } from '../../types';
import { useScrollY } from '../../hooks/useScrollY';
import './Navbar.css';

const NAV_LINKS: NavLink[] = [
  { label: 'Nosotros',            href: '#nosotros'    },
  { label: 'Servicios',           href: '#servicios'   },
  { label: 'Sistemas',            href: '#sistemas'    },
  { label: 'Nuestra Metodología', href: '#metodologia' },
  { label: 'Contacto',            href: '#contacto'    },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const scrollY = useScrollY();

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar${scrollY > 0 ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a href="#inicio" className="navbar__logo" aria-label="SOFTECH — Ir al inicio">
          <img src="/logo.png" alt="SOFTECH Logo" width="52" height="52" />
        </a>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="navbar__link"
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span className="navbar__hamburger-bar" />
          <span className="navbar__hamburger-bar" />
          <span className="navbar__hamburger-bar" />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile-menu${menuOpen ? ' navbar__mobile-menu--open' : ''}`}>
        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
