import type { MethodologyStepData } from '../../types';
import './MethodologyStep.css';

import type React from 'react';

/* Step icons keyed by step.icon string */
function StepIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    analysis: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    planning: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    development: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    deployment: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    support: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  };

  return icons[name] ?? icons['development'];
}

interface MethodologyStepProps {
  step: MethodologyStepData;
  isLast?: boolean;
}

function MethodologyStep({ step, isLast = false }: MethodologyStepProps) {
  return (
    <div className="methodology-step">
      <div className="methodology-step__card">
        <span className="methodology-step__number" aria-hidden="true">
          {step.number}
        </span>
        <div className="methodology-step__icon">
          <StepIcon name={step.icon} />
        </div>
        <h3 className="methodology-step__title">{step.title}</h3>
        <p className="methodology-step__description">{step.description}</p>
      </div>
      {!isLast && (
        <div className="methodology-step__connector" aria-hidden="true" />
      )}
    </div>
  );
}

export default MethodologyStep;
