import type { MethodologyStepData } from '../types';

export const METHODOLOGY_STEPS: MethodologyStepData[] = [
  {
    id: 1,
    number: '01',
    title: 'Análisis',
    description: 'Relevamos requerimientos y comprendemos el negocio en profundidad.',
    icon: 'analysis',
  },
  {
    id: 2,
    number: '02',
    title: 'Planificación',
    description: 'Definimos arquitectura, alcance y tiempos con criterio de ingeniería.',
    icon: 'planning',
  },
  {
    id: 3,
    number: '03',
    title: 'Desarrollo',
    description: 'Construimos con estándares de calidad, código limpio y pruebas.',
    icon: 'development',
  },
  {
    id: 4,
    number: '04',
    title: 'Implementación',
    description: 'Desplegamos en producción con foco en estabilidad y rendimiento.',
    icon: 'deployment',
  },
  {
    id: 5,
    number: '05',
    title: 'Soporte',
    description: 'Brindamos acompañamiento continuo post-entrega para garantizar el éxito.',
    icon: 'support',
  },
];
