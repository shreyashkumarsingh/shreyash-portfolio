import { defineConfig } from 'vite';
// Relative base so the build works on a custom domain, Vercel, Netlify or a GitHub Pages sub-path.
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 800 } });
