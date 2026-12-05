import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages serves this project below /Cambio2D/. Choose the base by
  // build mode so local/terminal production builds don't depend on CI env vars.
  base: command === 'build' ? '/Cambio2D/' : '/',
  build: { outDir: 'dist' },
}));
