import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: { alias: [
    { find: /^moe-ui\/themes$/, replacement: decodeURIComponent(new URL('./src/themes/dev.ts', import.meta.url).pathname) },
    { find: /^moe-ui$/, replacement: decodeURIComponent(new URL('./src/moe/dev.ts', import.meta.url).pathname) },
  ] },
  build: { manifest: true },
});
