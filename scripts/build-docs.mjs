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
  'cafe-character.webp': 'site/artwork/cafe.webp',
  'librarian.webp': 'site/artwork/librarian.webp',
  'curator.webp': 'site/examples/observatory/curator.webp',
  'cafe-cover.webp': 'site/catalog/covers/cafe.webp',
  'bookshop-cover.webp': 'site/catalog/covers/bookshop.webp',
  'station-cover.webp': 'site/catalog/covers/station.webp',
  'starlight-guide.webp': 'site/artwork/starlight-guide.webp',
  'starlight-guest.webp': 'site/artwork/starlight-guest.webp',
};
const templateSource = path.join(root, 'examples/theme-template');
// The docs bundle uses relative static resources, including when opened via file://.
const characterArtUrls = new Map(Object.entries(staticAssets).map(([name, source]) => [path.join(root, source), `./assets/${name}`]));
const staticCharacterArt = { name: 'docs-character-art', enforce: 'pre', load(id) {
  const url = characterArtUrls.get(id);
  if (url) return `export default ${JSON.stringify(url)};`;
} };
try {
  await mkdir(assets, { recursive: true });
  await build({ root, configFile, cacheDir, base: './', plugins: [staticCharacterArt], define: { 'process.env.NODE_ENV': JSON.stringify('production') }, build: {
    outDir: assets, emptyOutDir: true, manifest: false,
    lib: { entry: path.join(root, 'site/documentation/client.tsx'), name: 'MoeDocs', formats: ['iife'], fileName: () => 'demos.js', cssFileName: 'demos' },
  } });
  const server = await createServer({ root, configFile, cacheDir, plugins: [staticCharacterArt], optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom' });
  try {
    const { renderPages } = await server.ssrLoadModule('/site/documentation/render.tsx');
    const pages = renderPages();
    await Promise.all(Object.entries(pages).map(([name, html]) => writeFile(path.join(staging, name), html)));
  } finally { await server.close(); }
  await Promise.all(Object.entries(staticAssets).map(([name, source]) => copyFile(path.join(root, source), path.join(assets, name))));
  const template = path.join(assets, 'theme-template');
  await mkdir(template, { recursive: true });
  await Promise.all([
    ...['theme.tsx', 'theme.css', 'WorkLabel.tsx', 'Demo.tsx', 'README.md'].map(name => copyFile(path.join(templateSource, name), path.join(template, name))),
    copyFile(path.join(root, 'LICENSE'), path.join(template, 'LICENSE')),
  ]);
  await promisify(execFile)('tar', ['-czf', path.join(assets, 'moe-ui-theme-template.tar.gz'), '-C', assets, 'theme-template'], { env: { ...process.env, COPYFILE_DISABLE: '1' } });
  for (const output of ['docs', ...(process.argv.includes('--site') ? ['dist/docs'] : [])]) {
    const destination = path.join(root, output);
    await rm(destination, { recursive: true, force: true });
    await cp(staging, destination, { recursive: true });
  }
  console.log('Static documentation generated in docs/');
} finally { await rm(staging, { recursive: true, force: true }); }
