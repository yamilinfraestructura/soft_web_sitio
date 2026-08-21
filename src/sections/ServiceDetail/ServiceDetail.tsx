import type { ServiceItem } from '../../types';
import './ServiceDetail.css';

interface ServiceDetailProps {
  service: ServiceItem;
  onBack?: () => void;
}

export default function ServiceDetail({ service, onBack }: ServiceDetailProps) {
  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBack) {
      onBack();
    } else {
      window.location.hash = '';
    }
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactElement = document.getElementById('contacto');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="service-detail-page">
      {/* Hero del Servicio */}
      <section
        className="service-detail-hero"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="service-detail-hero__overlay"></div>
        <div className="container service-detail-hero__content">
          <a href="#" onClick={handleBack} className="service-detail-hero__back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Volver a Servicios
          </a>
          <h1 className="service-detail-hero__title">{service.title}</h1>
          <p className="service-detail-hero__subtitle">{service.description}</p>
        </div>
      </section>

      {/* Contenido Principal en 2 Columnas */}
      <section className="service-detail-body section-padding">
        <div className="container service-detail-grid">
          {/* Columna Izquierda: Información Detallada */}
          <div className="service-detail-info">
            {service.detailSubtitle && (
              <h2 className="service-detail-info__headline">
                {service.detailSubtitle}
              </h2>
            )}

            <div className="service-detail-info__paragraphs">
              {service.paragraphs?.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {service.features && service.features.length > 0 && (
              <div className="service-detail-features">
                <h3 className="service-detail-features__title">
                  Alcance y capacidades del servicio
                </h3>
                <ul className="service-detail-features__list">
                  {service.features.map((feat, idx) => (
                    <li key={idx}>
                      <span className="service-detail-features__check" aria-hidden="true">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="service-detail-actions">
              <a href="#contacto" onClick={handleScrollToContact} className="btn-primary">
                Consultar por este servicio
              </a>
              <a href="#" onClick={handleBack} className="btn-secondary service-detail-btn-back">
                Ver otros servicios
              </a>
            </div>
          </div>

          {/* Columna Derecha: Contenedor con Imagen */}
          <div className="service-detail-media">
            <div className="service-detail-media__wrapper">
              <img
                src={service.detailImage || service.image}
                alt={service.title}
                className="service-detail-media__img"
              />
              <div className="service-detail-media__badge">
                <span className="service-detail-media__dot"></span>
                <span>SOFTECH • Solución Especializada</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
