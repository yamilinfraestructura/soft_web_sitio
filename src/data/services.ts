import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: 'software-a-medida',
    image: '/apps_banner.png',
    title: 'Software a medida',
    description: 'Sistemas web, móviles y empresariales adaptados a tu negocio.',
    detailSubtitle: 'Soluciones digitales exclusivas diseñadas para escalar tu operación',
    paragraphs: [
      'Desarrollamos aplicaciones web y móviles personalizadas con arquitecturas modernas, escalables y seguras, enfocadas en resolver los desafíos específicos de tu organización.',
      'Trabajamos con código limpio, altos estándares de ingeniería y metodologías ágiles asistidas por IA para reducir tiempos de entrega sin comprometer la estabilidad ni el rendimiento.'
    ],
    features: [
      'Plataformas web corporativas y paneles de gestión',
      'Aplicaciones móviles nativas e híbridas de alto rendimiento',
      'Arquitecturas basadas en la nube y microservicios',
      'Integración fluida con bases de datos y APIs existentes'
    ],
    detailImage: '/apps_banner.png'
  },
  {
    id: 2,
    slug: 'rescate-digital',
    image: '/ciberseguridad_banner.png',
    title: 'Rescate Digital',
    description: 'Recuperamos sitios, dominios, correos y servicios que dejaron de funcionar.',
    detailSubtitle: 'Recuperación de activos digitales, auditoría de seguridad y continuidad de negocio',
    paragraphs: [
      'Si tu sitio web cayó, perdiste acceso a tu dominio, tus correos dejaron de entrar o tu proveedor anterior no responde, intervenimos con urgencia para restablecer tu presencia digital.',
      'Auditamos la infraestructura, eliminamos vulnerabilidades y configuramos copias de seguridad automáticas para garantizar que tu empresa nunca vuelva a quedar desconectada.'
    ],
    features: [
      'Recuperación urgente de sitios web caídos o comprometidos',
      'Gestión y rescate de dominios y zonas DNS',
      'Restauración y migración segura de correos corporativos',
      'Auditoría preventiva de seguridad y endurecimiento de servidores'
    ],
    detailImage: '/ciberseguridad_banner.png'
  },
  {
    id: 3,
    slug: 'automatizacion',
    image: '/automatizacion_banner.png',
    title: 'Automatización',
    description: 'Conectamos sistemas, eliminamos tareas manuales e incorporamos IA.',
    detailSubtitle: 'Optimización de flujos de trabajo e integración de Inteligencia Artificial',
    paragraphs: [
      'Eliminamos los cuellos de botella operativos mediante la automatización de procesos repetitivos y la interconexión de todas tus herramientas de trabajo en un solo ecosistema.',
      'Incorporamos agentes y modelos de Inteligencia Artificial para el procesamiento inteligente de documentos, atención al cliente y toma de decisiones basada en datos.'
    ],
    features: [
      'Interconexión entre CRMs, ERPs, pasarelas de pago y sistemas internos',
      'Automatización de facturación, reportes y flujos de aprobación',
      'Implementación de chatbots inteligentes y asistentes virtuales con IA',
      'Reducción drástica de errores humanos y costos operativos'
    ],
    detailImage: '/automatizacion_banner.png'
  },
  {
    id: 4,
    slug: 'soluciones-para-organismos',
    image: '/datos_banner.png',
    title: 'Soluciones para organismos',
    description: 'Desarrollo de sistemas, gestión de datos y soluciones tecnológicas para el sector público.',
    detailSubtitle: 'Transformación digital, interoperabilidad y gobernanza de datos para el sector público',
    paragraphs: [
      'Diseñamos e implementamos sistemas robustos para organismos estatales y entidades públicas que requieren máxima confiabilidad, trazabilidad y cumplimiento normativo.',
      'Facilitamos la modernización administrativa mediante portales ciudadanos, digitalización de expedientes y plataformas de análisis de grandes volúmenes de datos.'
    ],
    features: [
      'Portales de trámites y atención ciudadana digital',
      'Sistemas de gestión documental y expedientes electrónicos',
      'Tableros de control y analítica de datos en tiempo real',
      'Altos estándares de privacidad, seguridad y soberanía de datos'
    ],
    detailImage: '/datos_banner.png'
  },
];
