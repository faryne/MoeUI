import { cp, rename, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

// 內建角色圖以獨立資產提供，交由消費端 bundler 處理 URL。
await cp(path('../src/themes/artwork'), path('../dist-lib/themes/artwork'), { recursive: true });
await rename(path('../dist-lib/theme-styles.css'), path('../dist-lib/themes.css'));
await Promise.all(['styles.css', 'themes.css'].map(name => writeFile(path(`../dist-lib/${name}.d.ts`), 'export {};\n')));
