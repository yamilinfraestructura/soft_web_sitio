import type { SystemItem } from '../types';

export const SYSTEMS: SystemItem[] = [
  {
    id: 1,
    name: 'Sistema de Gestión Empresarial',
    description: 'Plataforma integral para la administración de recursos y procesos internos de tu empresa.',
    features: ['Gestión de usuarios y roles', 'Reportes en tiempo real', 'Panel administrativo centralizado'],
    image: '/sistema-1.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
  },
  {
    id: 2,
    name: 'Portal de Clientes',
    description: 'Interfaz moderna y segura para que tus clientes gestionen sus servicios en línea.',
    features: ['Acceso seguro con autenticación', 'Historial de transacciones', 'Soporte integrado en tiempo real'],
    image: '/sistema-2.jpg',
    technologies: ['TypeScript', 'Vite', 'MongoDB'],
    ctaLabel: 'Consultar',
    ctaHref: '#contacto',
  },
];
