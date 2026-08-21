import './Footer.css';

const NAV_LINKS = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sistemas', href: '#sistemas' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Contacto', href: '#contacto' },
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
          <h4 className="footer__col-title">Seguinos en Redes</h4>
          <ul className="footer__contact-list">
            <li className="footer__contact-item footer__contact-item--text">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              San Juan, Argentina
            </li>
          </ul>

          <div className="footer__socials">
            <a href="https://www.linkedin.com/company/101067432/admin/dashboard/" className="footer__social" aria-label="LinkedIn de SOFTECH" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://www.instagram.com/soft_tech_solutions/" className="footer__social" aria-label="Instagram de SOFTECH" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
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
