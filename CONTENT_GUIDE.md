# Guía para añadir asignaturas y proyectos

Puedes gestionar el contenido del portfolio de **dos formas** (ambas escriben exactamente los mismos archivos TypeScript en `src/data/subjects/`):

1. **Desde la interfaz visual en local (Local Studio)** — la opción más rápida y cómoda.
2. **Editando los archivos `.ts` a mano**.

En ambos casos, el sitio desplegado en **GitHub Pages es 100 % estático y de solo lectura**: todo el código del editor local y sus endpoints se eliminan automáticamente al generar la build de producción (`npm run build`).

---

## Opción 1 (Recomendada): Editor visual en `localhost` (Local Studio)

1. Arranca el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
2. Abre la URL local (por defecto `http://localhost:5173`). Verás el indicador **LOCAL STUDIO** en la barra superior y los botones de edición:
   - **En el HUB:** botón **+ Nueva asignatura** para crear módulos con su tema personalizado (color, patrón, icono).
   - **Dentro de una asignatura:** botones **Editar asignatura** y **+ Nuevo proyecto**.
   - **Dentro de un proyecto:** botón **Editar proyecto** (y opción de eliminar).
3. Al rellenar el formulario de un proyecto puedes:
   - Subir imágenes, vídeos locales (`.mp4`/`.webm`) o memorias PDF directamente desde tu PC: se guardan automáticamente en `public/media/<asignatura>/<proyecto>/`.
   - Pegar enlaces de YouTube / Vimeo, repositorios de GitHub, Itch.io o demos.
4. Al pulsar **Guardar**, el plugin local (`scripts/vite-plugin-local-cms.ts`) traduce automáticamente el formulario a código TypeScript limpio en `src/data/subjects/<slug>.ts` (y actualiza `index.ts` si creaste o borraste una asignatura).
5. Cuando todo esté listo, publica con Git:
   ```bash
   git add .
   git commit -m "Añadir proyecto ..."
   git push origin main
   ```
   GitHub Actions compilará y desplegará la versión de solo lectura en GitHub Pages.

---

## Opción 2: Edición manual en código

1. Coloca tus archivos multimedia opcionales en `public/media/<slug-asignatura>/<slug-proyecto>/`.
2. Abre el archivo de la asignatura en `src/data/subjects/` y añade el proyecto dentro de `projects: [...]` usando la plantilla de `src/data/subjects/_template.ts`.
3. Para añadir una asignatura nueva a mano, crea `src/data/subjects/<slug>.ts` y regístrala en `src/data/subjects/index.ts`.
4. Comprueba tipos y build con `npm run build` antes de hacer `git push`.
