import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: decodeURIComponent(new URL('./site', import.meta.url).pathname),
  plugins: [react()],
  base: './',
  resolve: { alias: [
    { find: /^moe-ui\/themes$/, replacement: decodeURIComponent(new URL('./src/themes/dev.ts', import.meta.url).pathname) },
    { find: /^moe-ui$/, replacement: decodeURIComponent(new URL('./src/moe/dev.ts', import.meta.url).pathname) },
  ] },
  build: { outDir: decodeURIComponent(new URL('./dist', import.meta.url).pathname), emptyOutDir: true, manifest: true },
});
