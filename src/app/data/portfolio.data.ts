// Contenido del portfolio. Edita aquí; los componentes solo muestran estos datos.
import { Profile, Project, SkillGroup } from '../models/portfolio.models';

export const PROFILE: Profile = {
  name: 'Tu Nombre',
  role: 'Desarrollador/a Frontend',
  location: 'Ciudad, País',
  bio: 'Escribe aquí una breve presentación: qué haces, qué te apasiona y qué buscas.',
  email: 'tu-email@ejemplo.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/tu-usuario' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/tu-usuario' },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: 'auto-clicker',
    title: 'Auto Clicker',
    summary: 'Descripción breve de qué hace el auto clicker, cómo funciona y qué aprendiste al hacerlo.',
    tags: ['Lenguaje', 'Herramientas'], // TODO: sustituir por las tecnologías reales
    repoUrl: 'https://github.com/tu-usuario/auto-clicker', // TODO: enlace real al repositorio
  },
];

export const SKILLS: SkillGroup[] = [
  { category: 'Frontend', items: ['Angular', 'TypeScript', 'HTML', 'SCSS'] },
  { category: 'Herramientas', items: ['Git', 'npm', 'Vitest'] },
  { category: 'Otros', items: ['Diseño responsive', 'Accesibilidad'] },
];
