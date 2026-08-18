import './Footer.css';

const NAV_LINKS = [
  { label: 'Nosotros',            href: '#nosotros'    },
  { label: 'Servicios',           href: '#servicios'   },
  { label: 'Sistemas',            href: '#sistemas'    },
  { label: 'Metodología',         href: '#metodologia' },
  { label: 'Contacto',            href: '#contacto'    },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        {/* Column 1 — Brand */}
        <div className="footer__col">
          <a href="#inicio" className="footer__logo-link" aria-label="SOFTECH — Ir al inicio">
            <img src="/logo.png" alt="SOFTECH Logo" width="36" height="36" />
            <span className="footer__brand">SOFTECH</span>
          </a>
          <p className="footer__tagline">
            Soluciones tecnológicas a medida para impulsar el crecimiento de tu empresa.
          </p>
        </div>

        {/* Column 2 — Navigation */}
        <div className="footer__col">
          <h4 className="footer__col-title">Navegación</h4>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Contact */}
        <div className="footer__col">
          <h4 className="footer__col-title">Contacto</h4>
          <ul className="footer__contact-list">
            <li>
              <a href="mailto:contacto@softech.com" className="footer__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                contacto@softech.com
              </a>
            </li>
            <li>
              <a href="tel:+5411XXXXXXXX" className="footer__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.98-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +54 11 XXXX-XXXX
              </a>
            </li>
            <li className="footer__contact-item footer__contact-item--text">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Buenos Aires, Argentina
            </li>
          </ul>

          {/* Social links */}
          <div className="footer__socials">
            <a href="#" className="footer__social" aria-label="LinkedIn de SOFTECH">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className="footer__social" aria-label="GitHub de SOFTECH">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__bottom">
        <p className="footer__copyright">
          © SOFTECH {currentYear} — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}

export default Footer;
