import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = decodeURIComponent(new URL('.', import.meta.url).pathname);

export default defineConfig({
  root: decodeURIComponent(new URL('./site', import.meta.url).pathname),
  plugins: [react(), {
    name: 'serve-generated-docs',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url?.startsWith('/docs/')) req.url = `/@fs${projectRoot}${req.url.slice(1)}`;
        next();
      });
    },
  }],
  base: './',
  resolve: { alias: [
    { find: /^@faryne\/moe-ui\/themes$/, replacement: decodeURIComponent(new URL('./src/themes/dev.ts', import.meta.url).pathname) },
    { find: /^@faryne\/moe-ui$/, replacement: decodeURIComponent(new URL('./src/moe/dev.ts', import.meta.url).pathname) },
  ] },
  build: { outDir: decodeURIComponent(new URL('./dist', import.meta.url).pathname), emptyOutDir: true, manifest: true },
});
