import type { Subject } from '../../types/portfolio';

export const produccionDeVideojuegos: Subject = {
  slug: 'produccion-de-videojuegos',
  code: 'MDV-05',
  name: 'Producción de Videojuegos',
  shortDescription:
    'Planificación de milestones, metodologías ágiles, gestión de equipos multidisciplinares, pipelines y publicación.',
  description:
    'Enfocada en los procesos de producción en la industria del videojuego: definición de alcance, planificación de sprints y hitos, gestión de riesgos, presupuestos, control de calidad (QA) y estrategias de lanzamiento.',
  focusArea: 'Gestión · Pipelines & Milestones',
  status: 'active',
  technologies: ['Scrum / Agile', 'Roadmaps', 'QA', 'Pipelines', 'Publishing'],
  theme: {
    accent: '#FBBF24',
    accentSoft: 'rgba(251, 191, 36, 0.13)',
    accentFaint: 'rgba(251, 191, 36, 0.07)',
    accentBorder: 'rgba(251, 191, 36, 0.32)',
    pattern: 'timeline',
    icon: 'clapperboard',
    badgeLabel: 'Producción',
  },
  projects: [
    // Añade aquí tus proyectos siguiendo la plantilla en src/data/subjects/_template.ts
  ],
};
