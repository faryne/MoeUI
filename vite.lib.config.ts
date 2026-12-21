import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const source = (path: string) => decodeURIComponent(new URL(path, import.meta.url).pathname);

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-lib', emptyOutDir: true, cssCodeSplit: true, minify: false,
    lib: {
      entry: {
        index: source('./src/moe/index.ts'), themes: source('./src/themes/index.ts'),
        styles: source('./src/moe/styles.css'), 'theme-styles': source('./src/themes/themes.css'),
      },
      formats: ['es'], fileName: (_, name) => `${name}.js`,
    },
    rollupOptions: {
      // 共用宿主的 React、Radix 套件，讓 context 與 portal 運作一致。
      external: id => /^(react|react-dom)(\/|$)/.test(id) || id.startsWith('@radix-ui/'),
      output: {
        preserveModules: true, preserveModulesRoot: source('./src'),
        entryFileNames: '[name].js', assetFileNames: '[name][extname]',
        // 保留 App Router 所需的 client boundary；內建 theme 是可序列化的資料。
        banner: chunk => {
          const id = chunk.facadeModuleId;
          return id && (id === source('./src/moe/index.ts') || id === source('./src/moe/theme.tsx') || id.startsWith(source('./src/moe/components/'))) ? '"use client";' : '';
        },
      },
    },
  },
});
