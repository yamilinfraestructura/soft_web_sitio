import { SERVICES } from '../../data/services';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import './Services.css';

interface ServicesProps {
  onSelectService?: (slug: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="servicios" className="section-services section-padding">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          Nuestros Servicios
        </h2>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
