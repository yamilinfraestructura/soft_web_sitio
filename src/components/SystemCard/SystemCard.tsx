import type { SystemItem } from '../../types';
import './SystemCard.css';

interface SystemCardProps {
  system: SystemItem;
  reversed?: boolean;
}

function SystemCard({ system, reversed = false }: SystemCardProps) {
  return (
    <article className={`system-card${reversed ? ' system-card--reversed' : ''}`}>
      {/* Image */}
      <div className="system-card__image-wrapper">
        <img
          src={system.image}
          alt={`Captura de pantalla de ${system.name}`}
          className="system-card__image"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.classList.add('system-card__image-wrapper--placeholder');
            }
          }}
        />
        <div className="system-card__image-placeholder" aria-hidden="true">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
      </div>

      {/* Info */}
      <div className="system-card__info">
        <h3 className="system-card__name">{system.name}</h3>
        <p className="system-card__description">{system.description}</p>

        {/* Features */}
        <ul className="system-card__features">
          {system.features.map((feature) => (
            <li key={feature} className="system-card__feature">
              <span className="system-card__check" aria-hidden="true">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        {/* Tech chips */}
        <div className="system-card__techs">
          {system.technologies.map((tech) => (
            <span key={tech} className="system-card__tech-chip">{tech}</span>
          ))}
        </div>

        {/* CTA */}
        {system.ctaLabel && system.ctaHref && (
          <a href={system.ctaHref} className="btn-primary system-card__cta">
            {system.ctaLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export default SystemCard;
