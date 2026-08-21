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

interface NavbarProps {
  isDetail?: boolean;
  onBack?: () => void;
}

function Navbar({ isDetail = false, onBack }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const scrollY = useScrollY();

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleBackClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onBack) {
      onBack();
    } else {
      window.location.hash = '';
    }
  };

  return (
    <header className={`navbar${scrollY > 0 ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a
          href="#"
          onClick={handleBackClick}
          className="navbar__logo"
          aria-label="SOFTECH — Ir al inicio"
        >
          <img src="/logo.png" alt="SOFTECH Logo" width="52" height="52" />
        </a>

        {!isDetail ? (
          <>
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
          </>
        ) : (
          <nav className="navbar__nav-detail">
            <a href="#" onClick={handleBackClick} className="navbar__btn-back">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Volver al inicio</span>
            </a>
          </nav>
        )}
      </div>

      {/* Mobile menu (solo en Home) */}
      {!isDetail && (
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
      )}
    </header>
  );
}

export default Navbar;
