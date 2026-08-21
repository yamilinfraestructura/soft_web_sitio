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
  linkedin?: string;
  github?: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  image: string;
  title: string;
  description: string;
  detailSubtitle?: string;
  paragraphs?: string[];
  features?: string[];
  detailImage?: string;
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

export interface MethodologyStepData {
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
