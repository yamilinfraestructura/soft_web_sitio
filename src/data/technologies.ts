export interface TechItem {
  id: number;
  name: string;
  category: string;
  iconName: string;
}

export const TECH_STACK: TechItem[] = [
  { id: 1, name: 'React', category: 'Frontend', iconName: 'react' },
  { id: 2, name: 'Angular', category: 'Frontend', iconName: 'angular' },
  { id: 3, name: 'Flutter', category: 'Mobile', iconName: 'flutter' },
  { id: 4, name: 'Python', category: 'Backend', iconName: 'python' },
  { id: 5, name: 'Delphi', category: 'Desktop & Core', iconName: 'delphi' },
  { id: 6, name: 'PostgreSQL', category: 'Database', iconName: 'postgresql' },
  { id: 7, name: 'Firebird SQL', category: 'Database', iconName: 'firebird' },
  { id: 8, name: 'Supabase', category: 'BaaS & Cloud', iconName: 'supabase' },
  { id: 9, name: 'Firebase', category: 'BaaS & Cloud', iconName: 'firebase' },
  { id: 10, name: 'Docker', category: 'DevOps', iconName: 'docker' },
  { id: 11, name: 'WordPress', category: 'CMS & E-commerce', iconName: 'wordpress' },
  { id: 12, name: 'Tiendanube', category: 'E-commerce', iconName: 'tiendanube' },
  { id: 13, name: 'Gemini AI', category: 'Artificial Intelligence', iconName: 'gemini' },
  { id: 14, name: 'Claude AI', category: 'Artificial Intelligence', iconName: 'claude' },
];
