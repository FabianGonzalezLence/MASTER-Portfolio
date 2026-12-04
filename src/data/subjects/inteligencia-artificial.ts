import type { Subject } from '../../types/portfolio';

export const inteligenciaArtificial: Subject = {
  slug: 'inteligencia-artificial',
  code: 'MDV-06',
  name: 'Inteligencia Artificial en Videojuegos',
  shortDescription:
    'Programación de comportamientos autónomos de NPCs en Unity: navegación, toma de decisiones y agentes reactivos.',
  description:
    'Centrada en el diseño e implementación de inteligencia artificial para NPCs dentro del motor Unity: máquinas de estados finitos (FSM), árboles de comportamiento (Behavior Trees), pathfinding, NavMesh, steering behaviors y percepción de agentes.',
  focusArea: 'IA de NPCs · Unity & C#',
  status: 'active',
  technologies: ['Unity', 'C#', 'Behavior Trees', 'FSM', 'Pathfinding', 'NavMesh'],
  theme: {
    accent: '#F472B6',
    accentSoft: 'rgba(244, 114, 182, 0.14)',
    accentFaint: 'rgba(244, 114, 182, 0.08)',
    accentBorder: 'rgba(244, 114, 182, 0.34)',
    pattern: 'neural',
    icon: 'brain',
    badgeLabel: 'IA · Unity NPCs',
  },
  projects: [
    // Añade aquí tus proyectos siguiendo la plantilla en src/data/subjects/_template.ts
  ],
};
