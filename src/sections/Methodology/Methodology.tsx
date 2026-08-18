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
      </div>
    </section>
  );
}
