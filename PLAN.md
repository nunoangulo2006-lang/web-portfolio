# Plan del portfolio

## Estructura actual

```
src/app/
├── app.ts / app.html        Shell: navbar + router-outlet + footer
├── app.routes.ts            Rutas (por ahora solo '' -> Home)
├── models/portfolio.models.ts  Interfaces: Profile, Project, SkillGroup
├── data/portfolio.data.ts   TODO el contenido (nombre, bio, proyectos, skills)
├── pages/home/              Página de inicio: compone las secciones
└── components/
    ├── navbar/   Menú fijo con enlaces a las secciones
    ├── hero/     Presentación principal + botón "Ver proyectos"
    ├── about/    Sobre mí
    ├── projects/ Tarjetas de proyectos (desde PROJECTS)
    ├── skills/   Skills agrupadas (desde SKILLS)
    ├── contact/  Email y redes
    └── footer/   Copyright y redes
```

Colores y tipografía en `src/styles/_variables.scss` (ver "Guía del portfolio.pdf", en la carpeta de arriba).

## Fases

1. **Contenido (ahora)**: rellenar `data/portfolio.data.ts` con tus datos reales y tus proyectos.
   Decidir idioma (la web está en español; `index.html` tiene `lang="en"`).
2. **Diseño**: elegir paleta, tipografía y modo claro/oscuro. Cambiar solo las variables de `src/styles/_variables.scss`.
3. **Proyectos con detalle**: añadir la ruta `proyectos/:slug` con una página por proyecto
   (capturas, stack, decisiones técnicas). Ya está preparada la ruta en `app.routes.ts`.
4. **Pulido**: accesibilidad (contraste, foco visible, navegación por teclado), responsive,
   metadatos SEO (título y descripción por página) y favicon propio.
5. **Tests y despliegue**: tests de componentes clave, `ng build` de producción
   y publicación (p. ej. Vercel, Netlify o GitHub Pages; el proyecto ya tiene SSR con prerender).

## Comandos

- `npm start` — servidor de desarrollo en http://localhost:4200
- `npm run build` — build de producción
- `npm test` — tests con Vitest
