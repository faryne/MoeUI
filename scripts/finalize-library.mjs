import { rename, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

await rename(path('../dist-lib/theme-styles.css'), path('../dist-lib/themes.css'));
await Promise.all(['styles.css', 'themes.css'].map(name => writeFile(path(`../dist-lib/${name}.d.ts`), 'export {};\n')));
