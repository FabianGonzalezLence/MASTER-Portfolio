import type { Subject } from '../../types/portfolio';

export const disenoDeVideojuegos: Subject = {
  "slug": "diseno-de-videojuegos",
  "code": "MDV-01",
  "name": "Diseño de Videojuegos",
  "shortDescription": "Conceptualización, sistemas de mecánicas, equilibrio, diseño de niveles, narrativa interactiva y documentación GDD.",
  "description": "Asignatura orientada a los principios fundamentales del Game Design: diseño de mecánicas centrales, bucles de juego, progresión, diseño de niveles, experiencia de jugador y creación de documentos de diseño (GDD) y prototipos jugables.",
  "focusArea": "Game Design · Mecánicas & GDD",
  "status": "active",
  "technologies": [
    "Game Design",
    "GDD",
    "Level Design",
    "Prototipado",
    "Narrativa"
  ],
  "theme": {
    "accent": "#C084FC",
    "accentSoft": "rgba(192, 132, 252, 0.14)",
    "accentFaint": "rgba(192, 132, 252, 0.08)",
    "accentBorder": "rgba(192, 132, 252, 0.34)",
    "pattern": "blueprint",
    "icon": "compass",
    "badgeLabel": "Game Design"
  },
  "projects": [
    {
      "slug": "proyecto-final",
      "title": "Proyecto Final",
      "subtitle": "Escena en Twinmotion",
      "summary": "Creación de una escena detallada en Twinmotion en un mapa de ciudad y exportación a Unreal Engine 5",
      "description": [
        "En este proyecto el objetivo fue crear una escena en Twinmotion dentro de un mapa de ciudad que contenga NPCs caminando por la calle, vehículos, vegetación y elementos decorativos. Para posteriormente ser exportado al motor de Unreal Engine 5"
      ],
      "date": "2026-11-18",
      "status": "completed",
      "coverImage": "media/diseno-de-videojuegos/proyecto-final/proyectofinalunreal-ddv.png",
      "tags": [
        "Twinmotion",
        "Unreal Engine 5"
      ],
      "media": [
        {
          "type": "video",
          "src": "media/diseno-de-videojuegos/proyecto-final/proyectofinal-ddv.mp4",
          "title": "Proyecto Final"
        },
        {
          "type": "image",
          "src": "media/diseno-de-videojuegos/proyecto-final/proyectofinalunreal-ddv.png",
          "alt": "Proyecto Final"
        }
      ],
      "links": []
    }
  ]
};
