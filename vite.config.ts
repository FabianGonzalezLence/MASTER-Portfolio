import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { localCmsPlugin } from './scripts/vite-plugin-local-cms';

export default defineConfig({
  plugins: [react(), localCmsPlugin()],
  // Relative base ensures seamless deployment on GitHub Pages
  // regardless of repository name or custom domain.
  base: './',
  server: {
    watch: {
      // Avoid Windows EBUSY crashes when copying/uploading large media files (e.g. .mp4)
      ignored: ['**/public/media/**'],
      awaitWriteFinish: {
        stabilityThreshold: 250,
        pollInterval: 100,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
