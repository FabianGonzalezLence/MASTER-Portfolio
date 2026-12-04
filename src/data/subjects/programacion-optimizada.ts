import type { Subject } from '../../types/portfolio';

export const programacionOptimizada: Subject = {
  slug: 'programacion-optimizada',
  code: 'MDV-04',
  name: 'Programación Optimizada para Videojuegos',
  shortDescription:
    'Construcción de un motor gráfico desde cero con OpenGL, C# (.NET) y Silk.NET, aplicando patrones de arquitectura y optimización.',
  description:
    'Dedicada a la ingeniería de bajo nivel y rendimiento en videojuegos: desarrollo de un motor propio desde cero con C#, .NET, Silk.NET y OpenGL, gestión eficiente de recursos, shaders, pipeline de renderizado y aplicación práctica de patrones de programación para videojuegos.',
  focusArea: 'Motor propio · C# · Silk.NET & OpenGL',
  status: 'active',
  technologies: ['C#', '.NET', 'Silk.NET', 'OpenGL', 'GLSL', 'Design Patterns'],
  theme: {
    accent: '#34D399',
    accentSoft: 'rgba(52, 211, 153, 0.13)',
    accentFaint: 'rgba(52, 211, 153, 0.07)',
    accentBorder: 'rgba(52, 211, 153, 0.34)',
    pattern: 'wireframe',
    icon: 'terminal',
    badgeLabel: 'OpenGL · Engine',
  },
  projects: [
    // Añade aquí tus proyectos siguiendo la plantilla en src/data/subjects/_template.ts
  ],
};
