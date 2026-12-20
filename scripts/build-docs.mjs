import { build, createServer } from 'vite';
import { fileURLToPath } from 'node:url';
import { mkdir, copyFile, writeFile, mkdtemp, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('..', import.meta.url));
const staging = await mkdtemp(path.join(os.tmpdir(), 'moe-docs-'));
const assets = path.join(staging, 'assets');
const configFile = path.join(root, 'vite.config.ts');
// 文件產生器的 SSR 與 production bundle 不共用開發站的依賴快取。
const cacheDir = path.join(root, 'node_modules/.vite-docs');
const staticAssets = {
  'cafe-character.webp': 'src/themes/artwork/cafe.webp',
  'librarian.webp': 'src/themes/artwork/librarian.webp',
  'curator.webp': 'examples/observatory/curator.webp',
  'cafe-cover.webp': 'src/catalog/covers/cafe.webp',
  'bookshop-cover.webp': 'src/catalog/covers/bookshop.webp',
  'station-cover.webp': 'src/catalog/covers/station.webp',
};
const templateSource = path.join(root, 'examples/theme-template');
const templateAssets = {
  'theme-template/assets/guide.webp': 'examples/theme-template/assets/guide.webp',
  'theme-template/assets/guest.webp': 'examples/theme-template/assets/guest.webp',
};
// The docs bundle uses relative static resources, including when opened via file://.
const characterArtUrls = new Map(Object.entries({ ...staticAssets, ...templateAssets }).map(([name, source]) => [path.join(root, source), `./assets/${name}`]));
const staticCharacterArt = { name: 'docs-character-art', enforce: 'pre', load(id) {
  const url = characterArtUrls.get(id);
  if (url) return `export default ${JSON.stringify(url)};`;
} };
try {
  await mkdir(assets, { recursive: true });
  await build({ root, configFile, cacheDir, base: './', plugins: [staticCharacterArt], define: { 'process.env.NODE_ENV': JSON.stringify('production') }, build: {
    outDir: assets, emptyOutDir: true, manifest: false,
    lib: { entry: path.join(root, 'documentation/client.tsx'), name: 'MoeDocs', formats: ['iife'], fileName: () => 'demos.js', cssFileName: 'demos' },
  } });
  const server = await createServer({ root, configFile, cacheDir, plugins: [staticCharacterArt], optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom' });
  try {
    const { renderPages } = await server.ssrLoadModule('/documentation/render.tsx');
    const pages = renderPages();
    await Promise.all(Object.entries(pages).map(([name, html]) => writeFile(path.join(staging, name), html)));
  } finally { await server.close(); }
  await Promise.all(Object.entries(staticAssets).map(([name, source]) => copyFile(path.join(root, source), path.join(assets, name))));
  // 角色呈現 review 為獨立 HTML 試驗，與正式元件文件一起產生及部署。
  await Promise.all([
    copyFile(path.join(root, 'documentation/reviews/character-art.html'), path.join(staging, 'character-art-review.html')),
    ...['character-art-review.css', 'character-art-review.js'].map(name => copyFile(path.join(root, 'documentation/reviews', name), path.join(assets, name))),
  ]);
  await cp(templateSource, path.join(assets, 'theme-template'), { recursive: true });
  await promisify(execFile)('tar', ['-czf', path.join(assets, 'moe-ui-theme-template.tar.gz'), '-C', path.dirname(templateSource), path.basename(templateSource)], { env: { ...process.env, COPYFILE_DISABLE: '1' } });
  await cp(staging, path.join(root, 'docs'), { recursive: true, force: true });
  if (process.argv.includes('--site')) await cp(staging, path.join(root, 'dist/docs'), { recursive: true, force: true });
  console.log('Static documentation generated in docs/');
} finally { await rm(staging, { recursive: true, force: true }); }
