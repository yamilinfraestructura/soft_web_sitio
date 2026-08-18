import { SYSTEMS } from '../../data/systems';
import SystemCard from '../../components/SystemCard/SystemCard';
import './Systems.css';

export default function Systems() {
  return (
    <section id="sistemas" className="section-systems section-padding">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          Nuestros Sistemas
        </h2>
        <div className="systems-list">
          {SYSTEMS.map((system, index) => (
            <SystemCard key={system.id} system={system} reversed={index % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
