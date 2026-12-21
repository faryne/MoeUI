import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const [{ files }] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { encoding: 'utf8' }));
const unexpected = files.map(file => file.path).filter(file =>
  !['package.json', 'README.md', 'LICENSE'].includes(file) && !/^dist-lib\/.*\.(?:js|css|d\.ts)$/.test(file));
if (unexpected.length) throw new Error(`Unexpected files in npm package: ${unexpected.join(', ')}`);

const expectedTemplate = ['Demo.tsx', 'LICENSE', 'README.md', 'WorkLabel.tsx', 'theme.css', 'theme.tsx'].sort();
const templateDir = 'docs/assets/theme-template';
const template = readdirSync(templateDir, { recursive: true }).sort();
const archive = execFileSync('tar', ['-tzf', join('docs/assets', 'moe-ui-theme-template.tar.gz')], { encoding: 'utf8' })
  .trim().split('\n').filter(file => file !== 'theme-template/').map(file => file.replace(/^theme-template\//, '')).sort();
for (const [name, entries] of [['template files', template], ['template archive', archive]]) {
  if (JSON.stringify(entries) !== JSON.stringify(expectedTemplate)) throw new Error(`Unexpected ${name}: ${entries.join(', ')}`);
}
console.log(`Verified ${files.length} package files and both artwork-free template download formats.`);
