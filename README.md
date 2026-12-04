# MASTER-Portfolio

Portfolio web académico de **Fabián González Lence** para el **Máster en Desarrollo de Videojuegos (ULL)**, construido con **React + TypeScript + Vite** y desplegado en **GitHub Pages**.

## Características

- **HUB de Asignaturas:** Página principal con buscador por asignatura o tecnología y tarjetas temáticas personalizadas para cada módulo del máster.
- **Aspecto temático por asignatura:** Cada asignatura cuenta con su propia paleta de acento, icono y patrón geométrico sutil integrado dentro del estilo oscuro violeta del portfolio.
- **Fichas detalladas de proyecto:** Galería multimedia (imágenes con lightbox, vídeos locales `.mp4`/`.webm` y embeds seguros de YouTube/Vimeo), aspectos técnicos destacados y enlaces a repositorios GitHub, demos o documentación.
- **Local Studio (solo en `localhost`):** Al ejecutar `npm run dev`, aparece una interfaz visual integrada para crear/editar asignaturas y proyectos y subir archivos multimedia directamente a disco (`src/data/subjects/*.ts` y `public/media/`).
- **100 % solo lectura en GitHub Pages:** Todo el código del Local Studio y el plugin de escritura están protegidos con `import.meta.env.DEV` y `apply: 'serve'`, por lo que se eliminan por completo del bundle de producción (`dist/`).

## Desarrollo local y edición

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`, edita o añade tus proyectos desde la UI y luego haz `git push origin main`.

## Build y verificación

```bash
npm run typecheck
npm run build
npm run preview
```

## Gestión de contenido

Consulta [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) para ver el flujo completo con Local Studio o edición manual.

## Despliegue en GitHub Pages

1. Sube el proyecto a la rama `main` de tu repositorio en GitHub (Git LFS ya está configurado en `.gitattributes` para vídeos, imágenes, PDFs y `.zip`).
2. En **Settings → Pages → Build and deployment**, selecciona **Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` descarga automáticamente los archivos de Git LFS (`lfs: true`), compila y despliega el portfolio en cada `push` a `main`.
