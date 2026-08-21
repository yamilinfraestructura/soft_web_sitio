import type { ServiceItem } from '../../types';
import './ServiceCard.css';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService?: (slug: string) => void;
}

function ServiceCard({ service, onSelectService }: ServiceCardProps) {
  const handleDetailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectService) {
      onSelectService(service.slug);
    } else {
      window.location.hash = `/servicio/${service.slug}`;
    }
  };

  return (
    <article className="service-card" style={{ backgroundImage: `url(${service.image})` }}>
      <div className="service-card__overlay"></div>
      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>
        <div className="service-card__actions">
          <a href="#contacto" className="btn-secondary service-card__btn-consult">
            Consultar
          </a>
          <a
            href={`#/servicio/${service.slug}`}
            onClick={handleDetailClick}
            className="service-card__btn-more"
          >
            Saber más
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
