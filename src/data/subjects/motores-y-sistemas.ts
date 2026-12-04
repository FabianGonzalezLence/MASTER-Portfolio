import type { Subject } from '../../types/portfolio';

export const motoresYSistemas: Subject = {
  slug: 'motores-y-sistemas',
  code: 'MDV-02',
  name: 'Motores y Sistemas de Desarrollo para Videojuegos',
  shortDescription:
    'Desarrollo y programación de videojuegos y sistemas en Unreal Engine 5 combinando C++ y Blueprints.',
  description:
    'Enfocada en la arquitectura y programación de videojuegos con Unreal Engine 5: ciclo de vida de actores y componentes, sistemas de gameplay en C++ y Blueprints, físicas, iluminación, interfaz y empaquetado de proyectos.',
  focusArea: 'Unreal Engine 5 · C++ & Blueprints',
  status: 'active',
  technologies: ['Unreal Engine 5', 'C++', 'Blueprints', 'Gameplay Systems', '3D'],
  theme: {
    accent: '#818CF8',
    accentSoft: 'rgba(129, 140, 248, 0.15)',
    accentFaint: 'rgba(129, 140, 248, 0.09)',
    accentBorder: 'rgba(129, 140, 248, 0.36)',
    pattern: 'grid',
    icon: 'cpu',
    badgeLabel: 'Unreal Engine 5',
  },
  projects: [
    // Añade aquí tus proyectos siguiendo la plantilla en src/data/subjects/_template.ts
  ],
};
