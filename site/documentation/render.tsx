import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { pages, themePage, type Page } from './content';
import { Preview, themes } from './preview';
import { formatHtml } from './html';
import { authorGuideBody } from './author-guide';
import { publicTypes, publicTypesForPage, type PublicType } from './public-types';
import baseCss from '../../src/moe/base.css?raw';
import formsCss from '../../src/moe/forms.css?raw';
import feedbackCss from '../../src/moe/feedback.css?raw';
import layoutCss from '../../src/moe/layout.css?raw';
import navigationCss from '../../src/moe/navigation.css?raw';
import menusCss from '../../src/moe/menus.css?raw';
import packageSource from '../../package.json?raw';

const sources = import.meta.glob<string>(['./examples/*.tsx', '../../examples/theme-template/Demo.tsx'], { eager: true, query: '?raw', import: 'default' });
const packageInfo = JSON.parse(packageSource) as { name: string; version: string };
const allPages = [themePage, ...pages];
const categories = [...new Set(allPages.map(page => page.category))];
const typeNames = new Set(publicTypes.map(type => type.name));
const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

function sourceCode(name: string) {
  for (const [file, source] of Object.entries(sources)) {
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const fn = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === name);
    if (!fn) continue;
    const ids = new Set<string>();
    const collect = (node: ts.Node) => { if (ts.isIdentifier(node)) ids.add(node.text); ts.forEachChild(node, collect); };
    collect(fn);
    // 範例呼叫的同檔 helper 函式一併輸出，讓 TSX 片段可直接複製使用。
    const helpers: ts.FunctionDeclaration[] = [];
    for (let added = true; added;) {
      added = false;
      for (const node of ast.statements) {
        if (!ts.isFunctionDeclaration(node) || node === fn || helpers.includes(node) || !node.name || !ids.has(node.name.text)) continue;
        helpers.push(node); collect(node); added = true;
      }
    }
    const body = [...ast.statements.filter(node => helpers.includes(node as ts.FunctionDeclaration)), fn].map(node => node.getText(ast)).join('\n\n');
    const imports = ast.statements.filter(ts.isImportDeclaration).flatMap(node => {
      const bindings = node.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) return [];
      const used = bindings.elements.filter(element => ids.has(element.name.text)).map(element => element.getText(ast));
      return used.length ? [`import { ${used.join(', ')} } from ${node.moduleSpecifier.getText(ast)};`] : [];
    });
    return [...imports, '', body].join('\n');
  }
  throw new Error(`Example source missing: ${name}`);
}

function highlight(code: string, language: string) {
  if (language !== 'TSX') return escape(code).replace(/ +$/gm, spaces => '&#32;'.repeat(spaces.length));
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.JSX, code);
  let result = '';
  for (let token = scanner.scan(); token !== ts.SyntaxKind.EndOfFileToken; token = scanner.scan()) {
    const value = escape(scanner.getTokenText());
    const kind = token >= ts.SyntaxKind.FirstKeyword && token <= ts.SyntaxKind.LastKeyword ? 'keyword'
      : token === ts.SyntaxKind.StringLiteral || token === ts.SyntaxKind.NoSubstitutionTemplateLiteral ? 'string'
      : token === ts.SyntaxKind.NumericLiteral ? 'number'
      : token === ts.SyntaxKind.SingleLineCommentTrivia || token === ts.SyntaxKind.MultiLineCommentTrivia ? 'comment'
      : token === ts.SyntaxKind.Identifier && /^[A-Z]/.test(scanner.getTokenText()) ? 'component' : '';
    result += kind ? `<span class="syntax-${kind}">${value}</span>` : value;
  }
  return result;
}

function codeBox(code: string, language: string) {
  return `<div class="code-box"><div class="code-toolbar"><span>${escape(language)}</span><button type="button" data-copy>複製</button></div><pre><code>${highlight(code, language)}</code></pre></div>`;
}

function shell(title: string, slug: string, body: string) {
  const typeNav = `<div class="nav-group"><p>型別說明</p><a href="./types.html"${slug === 'types' ? ' aria-current="page"' : ''}>共用型別</a><a href="./types.html#type-IllustSlot">IllustSlot</a><a href="./types.html#component-types">元件 Props</a></div>`;
  const nav = categories.map(category => `<div class="nav-group"><p>${category}</p>${category === '開始使用' ? `<a href="./getting-started.html"${slug === 'getting-started' ? ' aria-current="page"' : ''}>快速開始</a><a href="./theme-author.html"${slug === 'theme-author' ? ' aria-current="page"' : ''}>Theme 作者指南</a>` : ''}${allPages.filter(page => page.category === category).map(page => `<a href="./${page.slug}.html"${slug === page.slug ? ' aria-current="page"' : ''}>${page.name}</a>`).join('')}</div>${category === '開始使用' ? typeNav : ''}`).join('');
  return `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>${escape(title)} · Moe UI</title><link rel="stylesheet" href="./assets/demos.css"><script defer src="./assets/demos.js"></script></head>
<body><header class="topbar"><a class="brand" href="./index.html" data-site-link><span class="brand-mark">✦</span><span>Moe UI</span></a><nav class="site-nav" aria-label="網站導覽"><a data-site-link href="../index.html">作品清單</a><a data-site-link href="./index.html"${slug !== 'getting-started' ? ' aria-current="page"' : ''}>元件文件</a><a data-site-link href="./getting-started.html"${slug === 'getting-started' ? ' aria-current="page"' : ''}>快速開始</a></nav>${slug === 'types' ? '' : `<div class="theme-chooser"><label for="preview-theme">範例主題</label><select id="preview-theme">${themes.map(t => `<option value="${t.id}">${escape(t.label)}</option>`).join('')}</select></div>`}</header>
<div class="doc-layout"><aside class="sidebar"><nav aria-label="元件導覽"><a class="overview" href="./index.html"${slug === 'index' ? ' aria-current="page"' : ''}>總覽</a>${nav}</nav></aside><main class="doc-main">${body}</main></div></body></html>`;
}

function renderExample([name, title, detail]: [string, string, string]) {
  const preview = renderToStaticMarkup(<Preview name={name} theme={themes[0]} />, { identifierPrefix: `${name}-` });
  return `<section class="example" id="${name}"><h3>${escape(title)}</h3><p>${escape(detail)}</p><div class="example-frame"><div class="preview" data-preview="${name}">${preview}</div>${codeBox(sourceCode(name), 'TSX')}<details class="html-details"><summary>HTML 輸出 <span data-html-label>預設主題的初始 DOM</span></summary>${codeBox(formatHtml(preview), 'HTML')}</details><details class="html-details expanded-html" hidden><summary>展開的浮層 HTML <span>最近一次開啟時的 DOM</span></summary>${codeBox('', 'HTML')}</details></div></section>`;
}

function typeHref(name: string) {
  return `./types.html#type-${name}`;
}

function typeLinks(value: string) {
  return value.split(/([A-Za-z_$][\w$]*)/).map(part => typeNames.has(part)
    ? `<a class="type-link" href="${typeHref(part)}">${escape(part)}</a>` : escape(part)).join('');
}

function propsTable(page: Page) {
  const rows = page.props.split('\n').map(row => {
    const [name, type, initial, detail] = row.split('|');
    if (detail === undefined) throw new Error(`Invalid prop row in ${page.name}: ${row}`);
    return `<tr><th scope="row"><code>${typeLinks(name)}</code></th><td><code>${typeLinks(type)}</code></td><td>${typeLinks(initial)}</td><td>${typeLinks(detail)}</td></tr>`;
  }).join('');
  return `<div class="table-scroll"><table><thead><tr><th>屬性</th><th>型別</th><th>預設值</th><th>說明</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function typeIndex(types: PublicType[]) {
  return `<div class="part-list">${types.map(type => `<a class="type-link" href="${typeHref(type.name)}"><code>${escape(type.name)}</code></a>`).join('')}</div>`;
}

function typeDefinition(type: PublicType) {
  const related = publicTypes.filter(other => type.references.includes(other.name));
  return `<section class="type-definition" id="type-${type.name}"><h3><code>${escape(type.name)}</code></h3>${type.description ? `<p>${typeLinks(type.description)}</p>` : ''}${type.name === 'IllustSlot' ? '<p><a href="./card.html#IllustSlotGallery">IllustSlot 呈現方式與互動範例</a></p>' : ''}${codeBox(type.declaration, 'TSX')}${related.length ? `<p class="type-related">相關型別 ${related.map(other => `<a class="type-link" href="${typeHref(other.name)}"><code>${escape(other.name)}</code></a>`).join(' · ')}</p>` : ''}</section>`;
}

function typesPage() {
  const shared = publicTypes.filter(type => !type.name.endsWith('Props') || ['FieldControlProps', 'ActionElementProps'].includes(type.name));
  const componentGroups = allPages.map(page => ({ page, types: publicTypes.filter(type => !shared.includes(type) && type.module === (page.slug === 'theme' ? './theme' : `./components/${page.name}`)) })).filter(group => group.types.length);
  return shell('型別說明', 'types', `<div class="breadcrumb"><a href="./index.html">元件文件</a><span>/</span>型別說明</div><div class="page-heading"><h1>TypeScript 型別</h1><p>Moe UI 公開的型別宣告，從 <code>${packageInfo.name}</code> 使用 <code>import type</code> 匯入。</p></div><nav class="page-nav" aria-label="型別區段"><a href="#shared-types">共用型別</a><a href="#component-types">元件 Props</a></nav>
<section class="doc-section" id="shared-types"><h2>共用型別</h2>${typeIndex(shared)}${shared.map(typeDefinition).join('')}</section>
<section class="doc-section" id="component-types"><h2>元件 Props</h2><p>Primitive 代表各元件對應的 Radix 模組，原生 HTML 屬性則透過 React 的 ComponentPropsWithRef 等型別繼承。</p><div class="part-list">${componentGroups.map(({page}) => `<a class="type-link" href="#props-${page.slug}"><code>${page.name}</code></a>`).join('')}</div>${componentGroups.map(({page, types}) => `<section class="type-group" id="props-${page.slug}"><h3><a href="./${page.slug}.html">${page.name}</a></h3>${typeIndex(types)}${types.map(typeDefinition).join('')}</section>`).join('')}</section>`);
}

function tokenTable() {
  const sources = [['基礎', baseCss], ['表單', formsCss], ['回饋', feedbackCss], ['排版', layoutCss], ['導覽與標記', navigationCss], ['選單與導覽', menusCss]];
  const rows = sources.flatMap(([group, stylesheet]) => [...stylesheet.matchAll(/^\s+(--moe-[\w-]+):\s*([^;]+);/gm)].map(match =>
    `<tr><th scope="row"><code>${escape(match[1])}</code></th><td>${escape(group)}</td><td><code>${escape(match[2])}</code></td></tr>`)).join('');
  return `<h3>CSS tokens</h3><p>下表列出基礎 CSS 目前定義的 token 與預設值。部分表單 token 會依 size 或元件狀態變更。</p><div class="table-scroll"><table><thead><tr><th>Token</th><th>類別</th><th>預設值</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function componentPage(page: Page) {
  const i = allPages.indexOf(page);
  const types = publicTypesForPage(page.name);
  const css = page.css.includes('{') ? page.css : `[data-moe-owner="my-theme"][data-moe-part="${page.parts.split(' ')[0]}"] {\n  ${page.css}\n}`;
  const theme = `import type { Theme } from '@faryne/moe-ui';\n\nconst myTheme: Theme = {\n  id: 'my-theme',\n  label: 'My theme',\n  components: {\n    ${page.theme}\n  },\n};`;
  const importLine = page.slug === 'theme' ? "import { ThemeProvider, useMoeTheme, useMoePart } from '@faryne/moe-ui';" : page.slug === 'list' ? "import { List, ListItem } from '@faryne/moe-ui';" : `import { ${page.name} } from '@faryne/moe-ui';`;
  return shell(page.name, page.slug, `<div class="breadcrumb"><a href="./index.html">元件文件</a><span>/</span>${page.category}</div><div class="page-heading"><h1>${page.name}</h1><p>${page.description}</p></div><nav class="page-nav" aria-label="頁面區段"><a href="#usage">使用方式</a><a href="#examples">範例</a><a href="#props">屬性</a><a href="#related-types">相關型別</a><a href="#customization">擴充方式</a></nav>
<section class="doc-section" id="usage"><h2>使用方式</h2><p>${page.usage}</p><pre class="import-line"><code>${highlight(importLine, 'TSX')}</code></pre>${page.slug === 'theme' ? `<p class="small-note">首次安裝與 CSS 匯入請參考 <a href="./getting-started.html">快速開始</a>。完整自訂主題流程與可下載範本見 <a href="./theme-author.html">Theme 作者指南</a>。</p><h3>範例的排列樣式</h3>${codeBox('.demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }\n.demo-stack { display: grid; gap: 12px; }', 'CSS')}` : ''}<p class="small-note">${page.slug === 'theme' ? 'ThemeProvider 可接收任意自訂 Theme。' : '範例置於 ThemeProvider 內執行。'} <a href="./theme.html">Theme 設定與範例排列樣式</a></p></section>
<section class="doc-section" id="examples"><h2>範例</h2><p class="section-description">使用頁首選單切換主題，展開 HTML 輸出可檢視目前 DOM。${['dialog', 'select', 'toast', 'theme', 'dropdown-menu', 'popover', 'tooltip'].includes(page.slug) ? '開啟浮層後也可查看展開時的 HTML。' : ''}</p>${page.examples.map(renderExample).join('')}</section>
<section class="doc-section" id="props"><h2>屬性</h2>${propsTable(page)}${page.slug === 'theme' ? tokenTable() : '<p class="small-note">原生 HTML 與 Radix 繼承的屬性以對應 TypeScript 型別為準。</p>'}</section>
<section class="doc-section" id="related-types"><h2>相關型別</h2>${typeIndex(types)}</section>
<section class="doc-section" id="customization"><h2>擴充方式</h2><p>${typeLinks(page.extension)}</p><h3><a class="type-link" href="${typeHref('Theme')}">Theme</a> 設定</h3>${codeBox(theme, 'TSX')}<h3>公開樣式部位</h3><div class="part-list">${page.parts.split(' ').map(part => `<code>${escape(part)}</code>`).join('')}</div><p>${page.slug === 'theme' ? '使用上述 data attributes 套用樣式。' : '使用 data-moe-part 選取部位，以 data-moe-owner 將樣式限定於指定主題。'} </p>${codeBox(css, 'CSS')}${page.slug === 'theme' ? `<h3>擴充 ComponentThemeMap</h3>${codeBox("import { useMoePart, useMoeTheme } from '@faryne/moe-ui';\nimport type { ReactNode } from 'react';\n\ndeclare module '@faryne/moe-ui' {\n  interface ComponentThemeMap {\n    gameLabel: { decoration?: ReactNode };\n  }\n}\n\nfunction GameLabel({ children }: { children: ReactNode }) {\n  const { theme } = useMoeTheme();\n  return <span {...useMoePart('game-label')}>\n    {children}{theme.components?.gameLabel?.decoration}\n  </span>;\n}", 'TSX')}` : ''}</section>
<footer class="page-footer">${i > 0 ? `<a href="./${allPages[i-1].slug}.html">← ${allPages[i-1].name}</a>` : '<a href="./index.html">← 總覽</a>'}${i < allPages.length - 1 ? `<a href="./${allPages[i+1].slug}.html">${allPages[i+1].name} →</a>` : ''}</footer>`);
}

function gettingStartedPage() {
  const archive = `${packageInfo.name.replace(/^@/, '').replace('/', '-')}-${packageInfo.version}.tgz`;
  return shell('快速開始', 'getting-started', `<div class="breadcrumb"><a href="./index.html">元件文件</a><span>/</span>開始使用</div><div class="page-heading"><h1>快速開始</h1><p>將 Moe UI 安裝至自己的 React 19 + TypeScript 專案，載入樣式與主題。</p></div><nav class="page-nav" aria-label="頁面區段"><a href="#installation">安裝</a><a href="#setup">載入 Theme</a><a href="#first-component">第一個元件</a><a href="#demo">操作示範</a></nav>
<section class="doc-section" id="installation"><h2>從 GitHub Packages 安裝</h2><p>目前版本為 <strong>${escape(packageInfo.version)}</strong>。在專案的 .npmrc 設定 scope 與讀取套件的 token 環境變數（classic PAT，read:packages）。</p>${codeBox('@faryne:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=' + '\${NODE_AUTH_TOKEN}', 'Shell')}${codeBox('npm install @faryne/moe-ui', 'Shell')}<p>本機開發也可以在 Moe UI 工作區建立 npm tarball。</p>${codeBox('npm run pack:lib', 'Shell')}<p>在 React 19 專案安裝 tarball，請將路徑換成實際位置。</p>${codeBox(`npm install /path/to/moeUI/artifacts/${archive}`, 'Shell')}<p class="small-note">React 與 ReactDOM 由使用端提供，Radix Primitives 會隨套件安裝。內建 Theme 不包含角色圖片，可自行設定 illustSlot；網站的展示圖片另行保留權利。</p></section>
<section class="doc-section" id="setup"><h2>匯入元件與 Theme</h2><p>在應用程式入口匯入核心樣式。使用內建 Theme 時再匯入 themes.css，並以 ThemeProvider 包住應用程式。</p>${codeBox("import { Button, Card, ThemeProvider } from '@faryne/moe-ui';\nimport { sliceOfLife } from '@faryne/moe-ui/themes';\nimport '@faryne/moe-ui/styles.css';\nimport '@faryne/moe-ui/themes.css';\n\nexport function App() {\n  return <ThemeProvider theme={sliceOfLife}>\n    <Card>\n      <Card.Body>午後咖啡館</Card.Body>\n      <Card.Actions><Button variant=\"primary\">收藏作品</Button></Card.Actions>\n    </Card>\n  </ThemeProvider>;\n}", 'TSX')}<p class="small-note">切換 Theme 時只需更新 ThemeProvider 的 theme。自行建立主題及角色素材的方式見 <a href="./theme-author.html">Theme 作者指南</a>。</p></section>
<section class="doc-section" id="first-component"><h2>第一個元件</h2>${renderExample(['QuickStartExample','收藏作品','點擊按鈕切換收藏狀態，並使用頁首選單觀察各主題呈現。'])}</section>
<section class="doc-section" id="demo"><h2>操作示範</h2><p>在作品清單體驗實際的篩選、檢視切換、作品編輯、表單錯誤、載入與重試情境。全站使用同一組 Theme。</p><a class="doc-action-link" data-site-link href="../index.html">開啟作品清單 →</a><p class="small-note">完整元件 API、互動範例與型別說明位於 <a href="./index.html">元件文件</a>。</p></section>`);
}

export function renderPages() {
  const index = shell('元件總覽', 'index', `<div class="page-heading home-heading"><h1>Moe UI 元件文件</h1><p>以 React + Radix Primitives 建立可自訂主題、可插入角色立繪的 UI 元件庫。</p></div><div class="home-feature"><div><h2>建立自己的主題</h2><p>使用 tokens、公開樣式部位與視覺插槽，從配色到角色與元件結構都能擴充。</p><a href="./getting-started.html">安裝與快速開始 →</a> <a href="./theme-author.html">Theme 作者指南與範本 →</a></div><div data-preview="ButtonVariants">${renderToStaticMarkup(<Preview name="ButtonVariants" theme={themes[0]} />)}</div></div><section class="doc-section"><h2>操作示範</h2><div class="component-grid"><a class="component-link" data-site-link href="../index.html"><strong>Galgame 作品清單</strong><span>整合資料載入、篩選、Grid／List 與新增、編輯、刪除流程。</span><span class="link-arrow">→</span></a><a class="component-link" data-site-link href="../index.html?view=components"><strong>元件實機範例</strong><span>Button、Card、Tabs 與角色 Dialog。</span><span class="link-arrow">→</span></a><a class="component-link" data-site-link href="../index.html?view=forms"><strong>表單元件</strong><span>驗證、欄位及原生表單操作。</span><span class="link-arrow">→</span></a><a class="component-link" data-site-link href="../index.html?view=feedback"><strong>回饋元件</strong><span>通知、錯誤與載入狀態。</span><span class="link-arrow">→</span></a></div></section>${categories.filter(category => category !== '開始使用').map(category => `<section class="doc-section"><h2>${category}</h2><div class="component-grid">${pages.filter(page => page.category === category).map(page => `<a class="component-link" href="./${page.slug}.html"><strong>${page.name}</strong><span>${page.description}</span><span class="link-arrow">→</span></a>`).join('')}</div></section>`).join('')}`);
  return { 'index.html': index, 'getting-started.html': gettingStartedPage(), 'types.html': typesPage(), 'theme-author.html': shell('Theme 作者指南', 'theme-author', authorGuideBody(codeBox, renderExample)), ...Object.fromEntries(allPages.map(page => [`${page.slug}.html`, componentPage(page)])) };
}
