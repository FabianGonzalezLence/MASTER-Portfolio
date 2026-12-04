import type { Subject } from '../../types/portfolio';

export const motoresYSistemas: Subject = {
  "slug": "motores-y-sistemas",
  "code": "MDV-02",
  "name": "Motores y Sistemas de Desarrollo para Videojuegos",
  "shortDescription": "Desarrollo y programación de videojuegos y sistemas en Unreal Engine 5 combinando C++ y Blueprints.",
  "description": "Enfocada en la arquitectura y programación de videojuegos con Unreal Engine 5: ciclo de vida de actores y componentes, sistemas de gameplay en C++ y Blueprints, físicas, iluminación, interfaz y empaquetado de proyectos.",
  "focusArea": "Unreal Engine 5 · C++ & Blueprints",
  "status": "active",
  "technologies": [
    "Unreal Engine 5",
    "C++",
    "Blueprints",
    "Gameplay Systems",
    "3D"
  ],
  "theme": {
    "accent": "#818CF8",
    "accentSoft": "rgba(129, 140, 248, 0.15)",
    "accentFaint": "rgba(129, 140, 248, 0.09)",
    "accentBorder": "rgba(129, 140, 248, 0.36)",
    "pattern": "grid",
    "icon": "cpu",
    "badgeLabel": "Unreal Engine 5"
  },
  "projects": [
    {
      "slug": "haunted-garden",
      "title": "Haunted Garden",
      "subtitle": "Proyecto 1",
      "summary": "Videojuego arcade en Unreal Engine 5 con modelados en Blender.",
      "description": [
        "Haunted Garden es un videojuego arcade que consiste en esquivar fantasmas en un mapa cerrado con el objetivo de recolectar los 10 cristales de la escena para salir victorioso."
      ],
      "date": "2026-11-10",
      "status": "completed",
      "coverImage": "media/motores-y-sistemas/haunted-garden/haunted-garden.png",
      "tags": [
        "Unreal Engine 5",
        "Blender"
      ],
      "media": [
        {
          "type": "embed",
          "url": "https://youtu.be/UrvJTxg0pf8",
          "title": "Haunted Garden - Gameplay"
        },
        {
          "type": "image",
          "src": "media/motores-y-sistemas/haunted-garden/haunted-garden.png",
          "alt": "Haunted Garden - Portada"
        },
        {
          "type": "image",
          "src": "media/motores-y-sistemas/haunted-garden/haunted-garden-crystals.png",
          "alt": "Crystals"
        },
        {
          "type": "image",
          "src": "media/motores-y-sistemas/haunted-garden/haunted-garden-sky.png",
          "alt": "Sky"
        }
      ],
      "links": [
        {
          "type": "github",
          "label": "Repositorio GitHub",
          "url": "https://github.com/alu0101549491/MSDV-HauntedGarden/"
        }
      ]
    }
  ]
};
