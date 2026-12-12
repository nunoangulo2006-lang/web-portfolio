import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PROFILE } from './data/portfolio.data';

export const routes: Routes = [
  // El título de la pestaña sale de tu nombre en portfolio.data.ts
  { path: '', component: Home, title: `${PROFILE.name} | Portfolio` },
  // Próximamente: { path: 'proyectos/:slug', component: ProjectDetail }
];
