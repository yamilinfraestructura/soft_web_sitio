import { METHODOLOGY_STEPS } from '../../data/methodology';
import MethodologyStep from '../../components/MethodologyStep/MethodologyStep';
import './Methodology.css';

export default function Methodology() {
  return (
    <section id="metodologia" className="section-methodology section-padding">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          Nuestra Metodología
        </h2>
        <div className="methodology-timeline">
          {METHODOLOGY_STEPS.map((step, index) => (
            <MethodologyStep 
              key={step.id} 
              step={step} 
              isLast={index === METHODOLOGY_STEPS.length - 1} 
            />
          ))}
        </div>
        <div className="methodology-sdd">
          <div className="methodology-sdd__icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <p className="methodology-sdd__text">
            Trabajamos con un enfoque{' '}
            <strong>SDD (Spec-Driven Development)</strong>, utilizando agentes de
            Inteligencia Artificial de manera supervisada y responsable para
            acelerar cada etapa del proceso sin comprometer la calidad ni el control humano.
          </p>
        </div>
      </div>
    </section>
  );
}
