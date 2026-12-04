import type { Project, Subject } from '../../types/portfolio';

/**
 * PLANTILLA DE PROYECTO
 * Copia este objeto dentro del array `projects: [...]` de cualquier asignatura.
 */
export const exampleProjectTemplate: Project = {
  slug: 'nombre-del-proyecto',
  title: 'Título del Proyecto',
  subtitle: 'Subtítulo opcional o práctica #1',
  summary: 'Resumen breve en 1-2 frases que aparecerá en la tarjeta del proyecto.',
  description: [
    'Primer párrafo explicando el objetivo del proyecto, mecánicas o arquitectura.',
    'Segundo párrafo detallando decisiones técnicas, retos encontrados y resultados.',
  ],
  date: '2026-03',
  role: 'Programador / Game Designer',
  status: 'completed', // 'completed' | 'in-progress' | 'prototype'
  featured: false,
  // Coloca tus archivos en public/media/<subject-slug>/<project-slug>/
  coverImage: 'media/motores-y-sistemas/mi-proyecto/cover.png',
  tags: ['Unreal Engine 5', 'C++', 'Blueprints'],
  highlights: [
    'Sistema de inventario modular basado en componentes.',
    'Optimización de colisiones y renderizado a 60 FPS constantes.',
  ],
  media: [
    {
      type: 'image',
      src: 'media/motores-y-sistemas/mi-proyecto/captura-01.png',
      alt: 'Captura principal del gameplay',
      caption: 'Escena principal con iluminación dinámica.',
    },
    {
      type: 'embed',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Demo en vídeo del proyecto',
      caption: 'Demostración completa de mecánicas.',
    },
    {
      type: 'video',
      src: 'media/motores-y-sistemas/mi-proyecto/clip.mp4',
      title: 'Clip local de gameplay',
      caption: 'Vídeo local alojado en el repositorio.',
    },
  ],
  links: [
    {
      type: 'github',
      label: 'Repositorio GitHub',
      url: 'https://github.com/FabianGonzalezLence/mi-proyecto',
    },
    {
      type: 'itch',
      label: 'Jugar en Itch.io',
      url: 'https://usuario.itch.io/mi-proyecto',
    },
    {
      type: 'document',
      label: 'Memoria técnica (PDF)',
      url: 'media/motores-y-sistemas/mi-proyecto/memoria.pdf',
    },
  ],
};

/**
 * PLANTILLA DE NUEVA ASIGNATURA
 * 1. Duplica este archivo como `src/data/subjects/mi-asignatura.ts`.
 * 2. Exporta tu objeto Subject.
 * 3. Impórtalo y añádelo al array `subjects` en `src/data/subjects/index.ts`.
 */
export const exampleSubjectTemplate: Subject = {
  slug: 'nueva-asignatura',
  code: 'MDV-07',
  name: 'Nombre de la Asignatura',
  shortDescription: 'Descripción corta para la tarjeta del HUB.',
  description: 'Descripción completa para la cabecera de la página de la asignatura.',
  focusArea: 'Enfoque principal · Tecnología',
  status: 'active', // 'active' | 'completed' | 'upcoming'
  technologies: ['C++', 'Shaders'],
  theme: {
    accent: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    accentFaint: 'rgba(167, 139, 250, 0.08)',
    accentBorder: 'rgba(167, 139, 250, 0.34)',
    pattern: 'grid', // 'blueprint' | 'grid' | 'pixels' | 'wireframe' | 'timeline' | 'neural'
    icon: 'sparkles', // 'compass' | 'cpu' | 'gamepad' | 'terminal' | 'clapperboard' | 'brain' | 'layers' | 'code' | 'sparkles'
    badgeLabel: 'Etiqueta temática',
  },
  projects: [],
};
