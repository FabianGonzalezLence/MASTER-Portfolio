import type { Subject } from '../../types/portfolio';

export const fundamentosDesarrollo: Subject = {
  slug: 'fundamentos-desarrollo',
  code: 'MDV-03',
  name: 'Fundamentos del Desarrollo de Videojuegos',
  shortDescription:
    'Programación de videojuegos 2D en Unity: físicas 2D, animación de sprites, tilemaps, audio y arquitectura de escenas.',
  description:
    'Centrada en la programación y construcción de videojuegos 2D utilizando Unity y C#. Abarca el manejo de físicas 2D, control de personajes, gestión de colisiones, sistemas de entrada, animaciones, UI y buenas prácticas de scripting.',
  focusArea: 'Unity 2D · C# & Gameplay 2D',
  status: 'active',
  technologies: ['Unity', 'C#', '2D Physics', 'Tilemaps', 'Sprites'],
  theme: {
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    accentFaint: 'rgba(56, 189, 248, 0.08)',
    accentBorder: 'rgba(56, 189, 248, 0.34)',
    pattern: 'pixels',
    icon: 'gamepad',
    badgeLabel: 'Unity 2D',
  },
  projects: [
    // Añade aquí tus proyectos siguiendo la plantilla en src/data/subjects/_template.ts
  ],
};
