// Contenido del portfolio. Edita aquí; los componentes solo muestran estos datos.
import { Profile, Project, SkillGroup } from '../models/portfolio.models';

export const PROFILE: Profile = {
  name: 'Nuno Angulo',
  role: 'Desarrollador de Software y estudiante de master de fp de IA y Big Data en la Camara de Comercio de Madrid',
  location: 'Madrid, España',
  bio: `Apasionado por la programación y la informática, con gran interés en seguir aprendiendo y desarrollando nuevas habilidades.
  Me adapto con facilidad a nuevos retos,disfruto aprendiendo tecnologías y lenguajes de programación, y destaco por mi capacidad para trabajaren equipo, colaborar con mis compañeros y aportar soluciones de forma proactiva. 
  Busco una oportunidad para adquirir experiencia profesional y seguir creciendo en el sector tecnológico.`,
  email: 'nunoangulo2006@gmail.com',
  phone: '+34 653 846 776',
  socials: [
    { label: 'GitHub', url: 'https://github.com/nunoangulo2006-lang' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nuno-angulo-b267b2339/' },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: 'auto-clicker',
    title: 'Auto Clicker',
    summary: 'Descripción breve de qué hace el auto clicker, cómo funciona y qué aprendiste al hacerlo.',
    tags: ['Python','Tkinter'], 
    repoUrl: 'https://github.com/nunoangulo2006-lang/autoclicker', 
  },
  {
    slug: 'web-portfolio',
    title: 'WPortfolio',
    summary: 'Web en la que enseño mi portfolio',
    tags: ['Scss','html','TypeScript','Angular','npm'], 
    repoUrl: 'https://github.com/nunoangulo2006-lang/web-portfolio', 
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Lenguajes de programación',
    items: ['Java', 'SQL', 'Python', 'HTML', 'CSS', 'XML', 'TypeScript', 'SCSS'],
  },
  { category: 'Frameworks', items: ['Angular', 'LangChain'] },
  { category: 'Desarrollo móvil', items: ['Android (Java)'] },
  { category: 'Bases de datos', items: ['MySQL', 'MongoDB'] },
  {
    category: 'Herramientas y entornos',
    items: ['IntelliJ IDEA', 'Maven', 'Git', 'Visual Studio Code', 'Docker', 'n8n', 'npm', 'Vitest'],
  },
  { category: 'Otros', items: ['Diseño responsive', 'Accesibilidad'] },
];
