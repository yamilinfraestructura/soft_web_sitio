# SPEC — Sitio Web Empresarial SOFTECH
**Versión:** 2.0 — Precisión de implementación  
**Fecha:** 2026-08-18  
**Estado:** Listo para ejecutar

---

## 1. Objetivo

Desarrollar desde cero un sitio web empresarial tipo **Landing Page Corporativa** para SOFTECH.

La aplicación se construirá con:

| Herramienta      | Versión / Detalle                                      |
|------------------|--------------------------------------------------------|
| React            | 18+                                                    |
| TypeScript       | 5+                                                     |
| Vite             | 5+                                                     |
| CSS3             | Sin frameworks; CSS vanilla modular por componente     |
| pnpm             | 9+                                                     |
| Google Fonts     | Roboto (import en `index.html`)                        |

El proyecto se inicializará en el **directorio raíz del workspace** (`softech_web/`) con:

```bash
pnpm create vite . --template react-ts
pnpm install
```

---

## 2. Design Tokens

Todos los valores a continuación son la fuente de verdad. Deben declararse como **CSS custom properties** en `:root` dentro de `src/index.css` y **no repetirse** como valores literales en ningún otro archivo.

```css
:root {
  /* Brand */
  --color-primary:        #13005A;
  --color-primary-dark:   #0B0040;
  --color-primary-light:  #1E0080;
  --color-accent:         #3B82F6;

  /* Neutrals */
  --color-white:          #FFFFFF;
  --color-bg:             #FFFFFF;
  --color-bg-alt:         #F5F6FA;
  --color-bg-footer:      #0D0040;
  --color-text-primary:   #111827;
  --color-text-secondary: #6B7280;
  --color-border:         #E5E7EB;

  /* Typography */
  --font-family:          'Roboto', sans-serif;
  --font-base:            8px;

  /* Scale (rem sobre base 8px) */
  --text-xs:              1.5rem;    /* 12px */
  --text-sm:              1.75rem;   /* 14px */
  --text-base:            2.5rem;    /* 20px — texto descriptivo */
  --text-subtitle:        3.125rem;  /* 25px — subtítulos */
  --text-heading:         5.625rem;  /* 45px — títulos de sección */
  --text-hero:            7.5rem;    /* 60px — hero */
  --text-hero-sub:        2.5rem;    /* 20px — subtítulo hero */

  /* Spacing */
  --space-xs:     8px;
  --space-sm:     16px;
  --space-md:     24px;
  --space-lg:     48px;
  --space-xl:     96px;
  --space-2xl:    128px;

  /* Layout */
  --navbar-height:        66px;
  --hero-height:          900px;
  --footer-height:        334px;
  --max-content-width:    1200px;
  --card-border-radius:   12px;

  /* Shadows */
  --shadow-card:  0 4px 24px rgba(19, 0, 90, 0.08);
  --shadow-hover: 0 8px 40px rgba(19, 0, 90, 0.16);

  /* Transitions */
  --transition-fast:   150ms ease;
  --transition-base:   250ms ease;
  --transition-slow:   400ms ease;
}
```

### Breakpoints

| Nombre   | Valor     |
|----------|-----------|
| mobile   | <= 480px  |
| tablet   | <= 768px  |
| desktop  | >= 1024px |

---

## 3. Estructura del Proyecto

```text
softech_web/
|
+-- public/
|   +-- logo.png
|   +-- banner-home.jpg
|   +-- equipo-1.jpg
|   +-- equipo-2.jpg
|   +-- og-image.png
|
+-- src/
|   |
|   +-- assets/
|   |
|   +-- components/
|   |   +-- Navbar/
|   |   |   +-- Navbar.tsx
|   |   |   +-- Navbar.css
|   |   +-- ScrollToTop/
|   |   |   +-- ScrollToTop.tsx
|   |   |   +-- ScrollToTop.css
|   |   +-- TeamCard/
|   |   |   +-- TeamCard.tsx
|   |   |   +-- TeamCard.css
|   |   +-- ServiceCard/
|   |   |   +-- ServiceCard.tsx
|   |   |   +-- ServiceCard.css
|   |   +-- SystemCard/
|   |   |   +-- SystemCard.tsx
|   |   |   +-- SystemCard.css
|   |   +-- MethodologyStep/
|   |   |   +-- MethodologyStep.tsx
|   |   |   +-- MethodologyStep.css
|   |   +-- Footer/
|   |       +-- Footer.tsx
|   |       +-- Footer.css
|   |
|   +-- sections/
|   |   +-- Home/
|   |   |   +-- Home.tsx
|   |   |   +-- Home.css
|   |   +-- About/
|   |   |   +-- About.tsx
|   |   |   +-- About.css
|   |   +-- Services/
|   |   |   +-- Services.tsx
|   |   |   +-- Services.css
|   |   +-- Systems/
|   |   |   +-- Systems.tsx
|   |   |   +-- Systems.css
|   |   +-- Methodology/
|   |   |   +-- Methodology.tsx
|   |   |   +-- Methodology.css
|   |   +-- Contact/
|   |       +-- Contact.tsx
|   |       +-- Contact.css
|   |
|   +-- data/
|   |   +-- services.ts
|   |   +-- systems.ts
|   |   +-- team.ts
|   |   +-- methodology.ts
|   |
|   +-- types/
|   |   +-- index.ts
|   |
|   +-- hooks/
|   |   +-- useScrollY.ts
|   |
|   +-- App.tsx
|   +-- App.css
|   +-- index.css
|   +-- main.tsx
|
+-- index.html
+-- package.json
+-- pnpm-lock.yaml
+-- tsconfig.json
+-- tsconfig.app.json
+-- vite.config.ts
+-- README.md
```

---

## 4. Tipos TypeScript

**Archivo:** `src/types/index.ts`

```typescript
export interface NavLink {
  label: string;
  href: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  photo: string;
  alt: string;
}

export interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface SystemItem {
  id: number;
  name: string;
  description: string;
  features: string[];
  image: string;
  technologies: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface MethodologyStep {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
}
```

---

## 5. Datos Iniciales (Placeholders)

### `src/data/team.ts`

```typescript
import type { TeamMember } from '../types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Nombre Cofundador 1',
    role: 'Co-Founder & CEO',
    photo: '/equipo-1.jpg',
    alt: 'Foto de Cofundador 1',
  },
  {
    id: 2,
    name: 'Nombre Cofundador 2',
    role: 'Co-Founder & CTO',
    photo: '/equipo-2.jpg',
    alt: 'Foto de Cofundador 2',
  },
];
```

### `src/data/services.ts`

```typescript
import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    icon: 'development',
    title: 'Desarrollo de Software',
    description: 'Soluciones a medida que se adaptan perfectamente a las necesidades de tu negocio.',
  },
  {
    id: 2,
    icon: 'consulting',
    title: 'Consultoría Tecnológica',
    description: 'Asesoramiento estratégico para impulsar la transformación digital de tu empresa.',
  },
  {
    id: 3,
    icon: 'integration',
    title: 'Integración de Sistemas',
    description: 'Conectamos tus sistemas y plataformas para optimizar procesos y flujos de trabajo.',
  },
  {
    id: 4,
    icon: 'support',
    title: 'Soporte y Mantenimiento',
    description: 'Acompañamiento continuo para garantizar el rendimiento óptimo de tus sistemas.',
  },
];
```

### `src/data/systems.ts`

```typescript
import type { SystemItem } from '../types';

export const SYSTEMS: SystemItem[] = [
  {
    id: 1,
    name: 'Sistema de Gestión Empresarial',
    description: 'Plataforma integral para la administración de recursos y procesos internos.',
    features: ['Gestión de usuarios', 'Reportes en tiempo real', 'Panel administrativo'],
    image: '/sistema-1.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    ctaLabel: 'Ver más',
    ctaHref: '#contacto',
  },
  {
    id: 2,
    name: 'Portal de Clientes',
    description: 'Interfaz moderna para que tus clientes gestionen sus servicios en línea.',
    features: ['Acceso seguro', 'Historial de transacciones', 'Soporte integrado'],
    image: '/sistema-2.jpg',
    technologies: ['TypeScript', 'Vite', 'MongoDB'],
    ctaLabel: 'Ver más',
    ctaHref: '#contacto',
  },
];
```

### `src/data/methodology.ts`

```typescript
import type { MethodologyStep } from '../types';

export const METHODOLOGY_STEPS: MethodologyStep[] = [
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
```

---

## 6. SEO — `index.html`

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="SOFTECH — Soluciones tecnológicas empresariales a medida. Desarrollo de software, consultoría y sistemas para hacer crecer tu negocio." />
  <meta name="keywords" content="desarrollo de software, consultoría tecnológica, sistemas empresariales, SOFTECH" />
  <meta property="og:title" content="SOFTECH — Tecnología para tu empresa" />
  <meta property="og:description" content="Soluciones tecnológicas empresariales a medida." />
  <meta property="og:image" content="/og-image.png" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/png" href="/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
  <title>SOFTECH — Tecnología para tu empresa</title>
</head>
```

---

## 7. Componentes — Contratos de Implementación

### 7.1 Navbar

**Archivo:** `src/components/Navbar/Navbar.tsx`  
**Props:** ninguna.

**Comportamiento:**
- `position: fixed; top: 0; width: 100%; z-index: 1000`
- Altura: `var(--navbar-height)` (66px)
- Fondo: `var(--color-primary)` (#13005A)
- Logo: `<img src="/logo.png" alt="SOFTECH Logo" width="40" height="40" />`  con `object-fit: contain`
- Links alineados a la derecha: `display: flex; gap: var(--space-md)`
- Al hacer scroll > 0: clase `.navbar--scrolled` con `box-shadow: 0 2px 20px rgba(0,0,0,0.25)`
- Mobile (<= 768px): ícono hamburguesa `☰`, menú vertical desplegable con fondo `var(--color-primary)`
- Estado del menú mobile: `useState<boolean>(false)`
- Cerrar menú al hacer click en un link

**Links:**
```typescript
const NAV_LINKS: NavLink[] = [
  { label: 'Nosotros',            href: '#nosotros'    },
  { label: 'Servicios',           href: '#servicios'   },
  { label: 'Sistemas',            href: '#sistemas'    },
  { label: 'Nuestra Metodología', href: '#metodologia' },
  { label: 'Contacto',            href: '#contacto'    },
];
```

**Estilos de link:**
- Color: `var(--color-white)`, `font-weight: 500`, `font-size: var(--text-sm)`
- Hover: `opacity: 0.8; transition: var(--transition-fast)`
- Underline animado: pseudo-elemento `::after`, `width: 0 → 100%` en hover

---

### 7.2 ScrollToTop

**Archivo:** `src/components/ScrollToTop/ScrollToTop.tsx`  
**Props:** ninguna.  
**Depende de:** `src/hooks/useScrollY.ts`

```typescript
// src/hooks/useScrollY.ts
import { useState, useEffect } from 'react';

export function useScrollY(): number {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return scrollY;
}
```

**Comportamiento:**
- Visible cuando `scrollY > 500`
- Transición: `opacity 0→1 + translateY(10px→0)` en `var(--transition-base)`
- `position: fixed; right: 25px; bottom: 25px; z-index: 999`
- Click: `window.scrollTo({ top: 0, behavior: 'smooth' })`
- Botón circular: `width: 48px; height: 48px; border-radius: 50%`
- Fondo: `var(--color-primary)`, ícono `↑` blanco
- Hover: `background: var(--color-primary-dark); transform: scale(1.05)`
- `aria-label="Volver arriba"`

---

### 7.3 TeamCard

**Archivo:** `src/components/TeamCard/TeamCard.tsx`

**Props:**
```typescript
interface TeamCardProps {
  member: TeamMember;
}
```

**Estructura:**
```html
<article class="team-card">
  <div class="team-card__image-wrapper">
    <img src="{member.photo}" alt="{member.alt}" />
  </div>
  <div class="team-card__info">
    <h3>{member.name}</h3>
    <p>{member.role}</p>
  </div>
</article>
```

**Estilos:**
- `width: 280px; border-radius: var(--card-border-radius); box-shadow: var(--shadow-card)`
- Imagen: `width: 100%; height: 280px; object-fit: cover; object-position: center top`
- Info: `padding: var(--space-md)`
- `h3`: `color: var(--color-primary); font-size: var(--text-subtitle); font-weight: 700`
- `p`: `color: var(--color-text-secondary); font-size: var(--text-sm)`
- Hover: `box-shadow: var(--shadow-hover); transform: translateY(-4px); transition: var(--transition-base)`

---

### 7.4 ServiceCard

**Archivo:** `src/components/ServiceCard/ServiceCard.tsx`

**Props:**
```typescript
interface ServiceCardProps {
  service: ServiceItem;
}
```

**Estilos:**
- Fondo: `var(--color-white)`; `border: 1px solid var(--color-border)`
- `border-radius: var(--card-border-radius); padding: var(--space-lg) var(--space-md)`
- `box-shadow: var(--shadow-card)`
- Ícono: `width: 56px; height: 56px; color: var(--color-primary); margin-bottom: var(--space-sm)`
- `h3`: `font-size: var(--text-subtitle); color: var(--color-primary); font-weight: 700`
- `p`: `font-size: var(--text-base); color: var(--color-text-secondary); line-height: 1.6`
- Hover: `border-color: var(--color-primary); box-shadow: var(--shadow-hover); transform: translateY(-4px)`

---

### 7.5 SystemCard

**Archivo:** `src/components/SystemCard/SystemCard.tsx`

**Props:**
```typescript
interface SystemCardProps {
  system: SystemItem;
  reversed?: boolean;
}
```

**Layout desktop:** 2 columnas (`image | info` o invertido si `reversed`).  
**Layout mobile:** 1 columna, imagen arriba.

**Bloque info contiene:**
- `h3` con nombre del sistema (`var(--text-heading)`, `var(--color-primary)`)
- `p` con descripción (`var(--text-base)`)
- `ul` de features con ícono `✓` color `var(--color-accent)`
- Chips de tecnología: `span` con `background: var(--color-bg-alt); border-radius: 6px; padding: 4px 10px`
- Botón CTA opcional (clase `.btn-primary`)

---

### 7.6 MethodologyStep

**Archivo:** `src/components/MethodologyStep/MethodologyStep.tsx`

**Props:**
```typescript
interface MethodologyStepProps {
  step: MethodologyStep;
  isLast?: boolean;
}
```

**Layout:** número grande (opacidad 0.15) + ícono + título + descripción.  
Conector visual entre steps (línea horizontal en desktop, vertical en mobile) omitido si `isLast`.

---

### 7.7 Footer

**Archivo:** `src/components/Footer/Footer.tsx`  
**Props:** ninguna.

- `min-height: var(--footer-height)` (334px)
- Fondo: `var(--color-bg-footer)` (#0D0040)
- Texto: `var(--color-white)`

**Columnas desktop (3):**

```text
Logo + descripción corta | Links de navegación | Info de contacto + redes
```

**Mobile:** 1 columna centrada.  
**Copyright:** `© SOFTECH 2026 — Todos los derechos reservados`

---

## 8. Secciones — Contratos

### 8.1 Home (`#inicio`)

- `height: var(--hero-height)` (900px)
- `padding-top: var(--navbar-height)` para compensar navbar
- Background: `/banner-home.jpg` con `background-size: cover; background-position: center`
- Overlay: `::before` con `background: rgba(19, 0, 90, 0.65)`
- Contenido centrado: tagline (60px), subtítulo (20px), dos CTAs
- CTA primario → `#servicios`, texto `"Ver servicios"`
- CTA secundario → `#contacto`, texto `"Contactarnos"`
- Animación `fadeSlideUp` con delays escalonados: `0s / 0.2s / 0.4s`

### 8.2 About (`#nosotros`)

- Fondo: `var(--color-bg-alt)`
- `h2`: "Quienes Somos", 45px, `var(--color-primary)`, centrado
- Subtítulo: "EQUIPO COFUNDER", 25px, centrado
- Descripción: "Somos un equipo dedicado a lograr la excelencia en cada proyecto y afianzar la confianza de tu empresa en nosotros", 20px, `max-width: 900px`
- Contenedor de tarjetas: `display: flex; justify-content: center; gap: var(--space-xl); flex-wrap: wrap`
- `padding-block: 105px` en el contenedor de tarjetas

### 8.3 Services (`#servicios`)

- Fondo: `var(--color-white)`
- `h2`: "Nuestros Servicios", 45px
- Grid: `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`
- Renderiza 4 `ServiceCard` desde `SERVICES`

### 8.4 Systems (`#sistemas`)

- Fondo: `var(--color-bg-alt)`
- Lista de `SystemCard` alternando `reversed` en pares impares
- `SYSTEMS.map((s, i) => <SystemCard system={s} reversed={i % 2 !== 0} />)`

### 8.5 Methodology (`#metodologia`)

- Fondo: `var(--color-white)`
- Desktop: fila horizontal de 5 steps con conectores
- Mobile: columna vertical con conectores
- `METHODOLOGY_STEPS.map((s, i) => <MethodologyStep step={s} isLast={i === METHODOLOGY_STEPS.length - 1} />)`

### 8.6 Contact (`#contacto`)

- Fondo: `var(--color-primary)`; texto: `var(--color-white)`
- 2 columnas desktop: info de contacto | formulario
- Formulario: campos `name`, `email`, `message` (todos `required`)
- Validación client-side con `useState`; submit con `preventDefault` + placeholder
- Inputs: `background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3)`
- Focus: `border-color: var(--color-accent); outline: none`
- Info de contacto desde constante `CONTACT_INFO` (datos editables)

---

## 9. Composición — `App.tsx`

```typescript
import Navbar          from './components/Navbar/Navbar';
import ScrollToTop     from './components/ScrollToTop/ScrollToTop';
import Home            from './sections/Home/Home';
import About           from './sections/About/About';
import Services        from './sections/Services/Services';
import Systems         from './sections/Systems/Systems';
import Methodology     from './sections/Methodology/Methodology';
import Contact         from './sections/Contact/Contact';
import Footer          from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Services />
        <Systems />
        <Methodology />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
```

---

## 10. Sistema de Botones

Declarar en `src/index.css` como clases globales:

```css
.btn-primary {
  background: var(--color-primary);
  color: var(--color-white);
  border: 2px solid var(--color-primary);
  padding: 12px 28px;
  border-radius: 6px;
  font-family: var(--font-family);
  font-weight: 700;
  font-size: var(--text-sm);
  cursor: pointer;
  transition: background var(--transition-fast), transform var(--transition-fast);
}
.btn-primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
}

.btn-secondary {
  background: transparent;
  color: var(--color-white);
  border: 2px solid var(--color-white);
  padding: 12px 28px;
  border-radius: 6px;
  font-family: var(--font-family);
  font-weight: 700;
  font-size: var(--text-sm);
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast);
}
.btn-secondary:hover {
  background: var(--color-white);
  color: var(--color-primary);
}
```

---

## 11. CSS Global — Estructura de `src/index.css`

```css
/* 1. Design Tokens en :root */
/* 2. Reset: box-sizing, margin 0, padding 0 */
/* 3. Base: font-size: var(--font-base); scroll-behavior: smooth */
/* 4. Body: font-family, color, background, antialiasing */
/* 5. Sections: scroll-margin-top: var(--navbar-height) */
/* 6. Images: max-width 100%, display block */
/* 7. Links: text-decoration none, color inherit */
/* 8. .btn-primary y .btn-secondary */
/* 9. @keyframes fadeSlideUp */
/* 10. .container: max-width var(--max-content-width), margin auto, padding horizontal */
/* 11. .section-padding: padding-block var(--space-2xl) */
```

---

## 12. Responsive — Tabla de Comportamientos

| Elemento      | Desktop (>=1024px)     | Tablet (<=768px)      | Mobile (<=480px)    |
|---------------|------------------------|-----------------------|---------------------|
| Navbar        | Links horizontales     | Hamburguesa           | Hamburguesa         |
| Hero          | 900px altura           | 600px altura          | 500px altura        |
| TeamCards     | 2 columnas             | 2 columnas            | 1 columna           |
| ServiceCards  | 4 columnas (auto-fit)  | 2 columnas            | 1 columna           |
| SystemCards   | 2 col. alternadas      | 1 columna             | 1 columna           |
| Methodology   | 5 en fila              | 3+2 filas             | 1 columna           |
| Contact       | 2 columnas             | 1 columna             | 1 columna           |
| Footer        | 3 columnas             | 2 columnas            | 1 columna           |
| .container    | padding: 0 48px        | padding: 0 24px       | padding: 0 16px     |

---

## 13. Accesibilidad

- Elementos semánticos: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`
- Todas las `<img>` con `alt` descriptivo
- Botones sin texto visible: `aria-label` obligatorio
- Links y botones focusables por teclado (`Tab` + `Enter`)
- Contraste WCAG AA: blanco sobre `#13005A` (ratio 13.5:1) — cumple
- Formulario: `<label htmlFor>` asociado a cada `<input>`
- `<nav aria-label="Navegación principal">`
- `<button aria-label="Volver arriba">` en ScrollToTop

---

## 14. Requisitos Técnicos

- `"strict": true` en `tsconfig.json`
- Sin `any` explícito en ningún archivo
- Componentes funcionales únicamente
- Hooks: `useState`, `useEffect` nativos
- Sin React Router
- Sin librerías de UI externas (Material UI, Chakra, etc.)
- Íconos: SVGs inline como componentes React — sin librerías externas
- CSS vanilla modular por componente/sección — sin Tailwind, sin CSS Modules, sin CSS-in-JS
- pnpm exclusivamente
- Sin `console.log` en el código final

---

## 15. Orden de Implementación

```
Fase 1 — Fundación
  1.1  pnpm create vite . --template react-ts && pnpm install
  1.2  Limpiar boilerplate (App.tsx, App.css, index.css vacíos)
  1.3  src/types/index.ts
  1.4  src/data/team.ts, services.ts, systems.ts, methodology.ts
  1.5  src/hooks/useScrollY.ts
  1.6  src/index.css completo (tokens + reset + utilidades + botones)
  1.7  index.html (SEO + Google Fonts)

Fase 2 — Componentes
  2.1  Navbar (con menú mobile)
  2.2  ScrollToTop
  2.3  TeamCard
  2.4  ServiceCard
  2.5  SystemCard
  2.6  MethodologyStep
  2.7  Footer

Fase 3 — Secciones
  3.1  Home (hero + overlay + CTAs + animación)
  3.2  About (Nosotros + TeamCards)
  3.3  Services (grid de ServiceCards)
  3.4  Systems (SystemCards alternadas)
  3.5  Methodology (steps conectados)
  3.6  Contact (formulario + info)

Fase 4 — Composición y verificación
  4.1  App.tsx ensamblado
  4.2  Responsive: DevTools a 320px / 768px / 1440px
  4.3  Smooth scroll y scroll-margin-top
  4.4  ScrollToTop aparece/oculta correctamente
  4.5  Tab navigation y alt texts
  4.6  pnpm build sin errores TypeScript
```

---

## 16. Criterios de Aceptación

- [ ] `pnpm dev` ejecuta sin errores
- [ ] `pnpm build` compila sin errores TypeScript
- [ ] Navbar fija, 66px de altura, color `#13005A`
- [ ] Logo 40x40px con `object-fit: contain`
- [ ] Links de navegación alineados a la derecha
- [ ] 5 opciones de nav: Nosotros, Servicios, Sistemas, Nuestra Metodología, Contacto
- [ ] Smooth scroll activo, `scroll-margin-top: 66px` en todas las secciones
- [ ] Menú hamburguesa funcional en mobile
- [ ] ScrollToTop visible al superar scrollY > 500px, oculto antes
- [ ] ScrollToTop ejecuta `window.scrollTo({ top: 0, behavior: 'smooth' })`
- [ ] Hero: ~900px, fondo desde `/public/banner-home.jpg`, overlay oscuro
- [ ] Hero tiene tagline, subtítulo y 2 CTAs
- [ ] Nosotros: h2 "Quienes Somos", "EQUIPO COFUNDER", descripción del equipo
- [ ] 2 TeamCards con datos de `TEAM_MEMBERS`
- [ ] Bloque de tarjetas con `padding-block: 105px`
- [ ] 4 ServiceCards desde `SERVICES`
- [ ] SystemCards alternadas desde `SYSTEMS`
- [ ] 5 MethodologySteps desde `METHODOLOGY_STEPS`
- [ ] Contact: formulario funcional client-side + información de contacto
- [ ] Footer: min-height 334px, fondo `#0D0040`, 3 columnas desktop
- [ ] Responsive verificado a 320px, 768px y 1440px
- [ ] Design tokens en `:root` usados consistentemente
- [ ] Sin Angular, sin `any` explícito, sin CSS frameworks externos
- [ ] Recursos desde `/public/` con rutas fácilmente modificables

---

## 17. Resultado Esperado

Landing Page empresarial moderna, limpia y profesional construida con:

```
React 18 + TypeScript 5 + Vite 5 + CSS3 vanilla + pnpm
```

Arquitectura preparada para escalar con:
- Imágenes y contenido corporativo real
- Formulario integrado a backend/API
- Animaciones de entrada con `IntersectionObserver`
- React Router si se suman páginas adicionales
- Tests unitarios con Vitest + Testing Library
