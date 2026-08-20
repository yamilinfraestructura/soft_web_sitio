import type { ServiceItem } from '../../types';
import './ServiceCard.css';

interface ServiceCardProps {
  service: ServiceItem;
}

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card" style={{ backgroundImage: `url(${service.image})` }}>
      <div className="service-card__overlay"></div>
      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__description">{service.description}</p>
        {service.ctaText && service.ctaLink && (
          <a href={service.ctaLink} className="service-card__cta">
            {service.ctaText}
          </a>
        )}
      </div>
    </article>
  );
}

export default ServiceCard;
