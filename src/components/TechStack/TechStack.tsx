import type React from 'react';
import { TECH_STACK } from '../../data/technologies';
import './TechStack.css';

function TechIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    react: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(0 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    angular: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 6 4 18 12 22 20 18 22 6 12 2" />
        <polyline points="12 6 8 16 10 16 12 11 14 16 16 16 12 6" />
        <line x1="9.5" y1="13.5" x2="14.5" y2="13.5" />
      </svg>
    ),
    flutter: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2L4 12l4 4 10-10H14z" />
        <path d="M14 14l-4 4 4 4h4l-6-6 6-6h-4z" />
      </svg>
    ),
    python: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8 2 6 3.5 6 6v3h6v1H4C2.5 10 2 12 2 15s1.5 5 4 5h2v-3c0-2 1.5-3 3-3h6v-2h-6c-1.5 0-3-1-3-3V6c0-1.5 1-4 4-4h2c3 0 4 1.5 4 4v1h-2V6c0-1.5-1-2-2-2h-2z" />
        <circle cx="9" cy="5" r="1" fill="currentColor" />
        <circle cx="15" cy="19" r="1" fill="currentColor" />
      </svg>
    ),
    delphi: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9 8h4a4 4 0 0 1 0 8H9V8z" />
        <line x1="9" y1="8" x2="9" y2="16" />
      </svg>
    ),
    postgresql: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
    firebird: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.2-2.2.6-3.1.9 1.4 1.9 2.6 2.9 2.6z" />
      </svg>
    ),
    supabase: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    firebase: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 17L8 3l4 6-2 3" />
        <path d="M19.5 17L16 8l-8 9" />
        <path d="M4.5 17C6 20 10 22 12 22s6-2 7.5-5L12 12 4.5 17z" />
      </svg>
    ),
    docker: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14c0 4 3.5 7 8 7s9-3 9-6c0-.5-.5-1-1-1h-2a2 2 0 0 0-2-2v-1a2 2 0 0 0-2-2h-2v2H8v-2H6v2H4v2z" />
        <rect x="7" y="9" width="2" height="2" />
        <rect x="10" y="9" width="2" height="2" />
        <rect x="13" y="9" width="2" height="2" />
        <rect x="10" y="6" width="2" height="2" />
      </svg>
    ),
    wordpress: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M3.5 12a8.5 8.5 0 0 0 12.3 7.6L9.5 7 5.5 17" />
        <path d="M14.5 7l4.3 12a8.5 8.5 0 0 0 1.7-7" />
        <path d="M12 14l2.5-7.5" />
      </svg>
    ),
    tiendanube: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
    gemini: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" />
      </svg>
    ),
    claude: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
        <line x1="2" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" />
        <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" />
        <line x1="4.93" y1="19.07" x2="7.05" y2="16.95" />
        <line x1="16.95" y1="7.05" x2="19.07" y2="4.93" />
      </svg>
    ),
  };

  return icons[name] ?? (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

export default function TechStack() {
  // Duplicamos la lista para crear un loop infinito sin cortes
  const marqueeItems = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="tech-stack-section">
      <div className="container tech-stack-header">
        <p className="tech-stack-eyebrow">TECNOLOGÍAS & ECOSISTEMA</p>
        <h2 className="tech-stack-title">Herramientas que potencian nuestras soluciones</h2>
      </div>

      <div className="tech-stack-marquee-wrapper" aria-hidden="false">
        <div className="tech-stack-track">
          {marqueeItems.map((tech, index) => (
            <div key={`${tech.id}-${index}`} className="tech-card">
              <div className="tech-card__icon">
                <TechIcon name={tech.iconName} />
              </div>
              <div className="tech-card__info">
                <span className="tech-card__name">{tech.name}</span>
                <span className="tech-card__category">{tech.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
