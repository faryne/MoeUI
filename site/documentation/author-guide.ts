import { pages } from './content';
import themeSource from '../../examples/theme-template/theme.tsx?raw';
import cssSource from '../../examples/theme-template/theme.css?raw';
import labelSource from '../../examples/theme-template/WorkLabel.tsx?raw';
import demoSource from '../../examples/theme-template/Demo.tsx?raw';

const files = [
  ['theme.tsx', 'Theme 定義、tokens、元件預設值、角色素材與型別擴充', themeSource, 'TSX'],
  ['theme.css', '主題根節點、public parts 及互動狀態的樣式', cssSource, 'CSS'],
  ['WorkLabel.tsx', '讀取自訂 Theme 設定的外部元件', labelSource, 'TSX'],
  ['Demo.tsx', '可直接執行的三組互動範例', demoSource, 'TSX'],
  ['README.md', '範本安裝與自備圖片說明'],
  ['LICENSE', 'MIT 授權與圖像排除說明'],
];
const type = (name: string) => `<a class="type-link" href="./types.html#type-${name}"><code>${name}</code></a>`;
const component = (slug: string, label: string) => `<a href="./${slug}.html#customization">${label}</a>`;
const sections = [ ['download', '取得範本'], ['preview', '主題預覽'], ['tokens', 'Tokens'], ['parts', 'CSS Parts'], ['slots', '元件預設與插槽'], ['scope', '巢狀 Theme'], ['extension', '自訂元件'], ['source', '完整原始碼'], ['checklist', '驗收方式'] ];

export function authorGuideBody(codeBox: (source: string, language: string) => string, example: (info: [string, string, string]) => string) {
  return `<div class="breadcrumb"><a href="./index.html">元件文件</a><span>/</span>開始使用</div>
<div class="page-heading"><h1>Theme 作者指南</h1><p>從零建立自己的 Moe UI Theme，定義整體視覺、元件樣式、原創角色立繪與可擴充的自訂元件。Starlight 是一份可直接使用的第三方 Theme 範本。</p></div>
<nav class="page-nav" aria-label="頁面區段">${sections.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
<section class="doc-section" id="download"><h2>取得範本</h2><p>先依 <a href="./getting-started.html">快速開始</a> 在 React 19 + TypeScript 專案安裝 Moe UI。下載並解壓縮範本，將整個 <code>theme-template/</code> 放入專案的 <code>src/</code>，範本預設不使用圖片，可透過 createStarlightTheme 傳入自行準備且獲授權的素材。站內預覽使用專屬展示立繪，這些素材不包含在下載範本及 MIT 授權中。</p>
<a class="doc-action-link template-download" href="./assets/moe-ui-theme-template.tar.gz" download>下載完整 Theme 範本 ↓</a>
<div class="table-scroll template-files"><table><thead><tr><th>檔案（可個別下載）</th><th>用途</th></tr></thead><tbody>${files.map(([name, description]) => `<tr><th scope="row"><a href="./assets/theme-template/${name}" download><code>${name}</code></a></th><td>${description}</td></tr>`).join('')}</tbody></table></div>
<h3>在應用程式載入 Theme</h3>${codeBox(`import { Button, ThemeProvider } from '@faryne/moe-ui';
import '@faryne/moe-ui/styles.css';
import { starlightTheme } from './theme-template/theme.js';

export default function App() {
  return <ThemeProvider theme={starlightTheme}>
    <Button variant="primary">收藏作品</Button>
  </ThemeProvider>;
}`, 'TSX')}
<p>如需執行完整範例，可直接使用下列 App。範例包含兩個內建 Theme，因此也匯入 <code>moe-ui/themes.css</code>。</p>${codeBox(`import '@faryne/moe-ui/styles.css';
import '@faryne/moe-ui/themes.css';
import { ThemeTemplateDemo } from './theme-template/Demo.js';

export default function App() {
  return <ThemeTemplateDemo />;
}`, 'TSX')}
<p class="small-note">範本使用 TSX 與 CSS import。自行匯入圖片時，請依所用 bundler 的靜態資產規則處理。範例中的相對 import 以 theme-template 目錄為基準。</p></section>
<section class="doc-section" id="preview"><h2>主題實際效果</h2><p>這三組範例載入下載範本的 Theme 並傳入網站專用的示範圖片，擁有各自的 ThemeProvider。也可從網站頁首的主題選單選擇 Starlight，套用在作品清單及其他元件文件範例。</p>${example(['TemplatePreview', 'Starlight 主題', '切換 Tabs、表單控制項及收藏狀態，並開啟含有預設角色的 Dialog。'])}</section>
<section class="doc-section" id="tokens"><h2>定義 Theme 與 semantic tokens</h2><p>建立一個符合 ${type('Theme')} 的物件。<code>id</code> 是 CSS scope 及主題識別值，應取唯一名稱。<code>label</code> 是主題的顯示名稱。<code>tokens</code> 定義共用 CSS custom properties，<code>components</code> 提供各元件的預設設定。範本以 <code>satisfies Theme</code> 檢查配置。</p>
${codeBox(`import type { Theme } from '@faryne/moe-ui';
import './theme.css';

export const myTheme = {
  id: 'my-theme',
  label: 'My Theme',
  tokens: {
    '--moe-bg': '#faf7fc',
    '--moe-accent': '#654d90',
    '--moe-on-accent': '#fff',
    '--moe-control-radius': '.75rem',
  },
} satisfies Theme;`, 'TSX')}
<h3>常用 token 分組</h3><div class="table-scroll"><table><thead><tr><th>類別</th><th>常用 token</th><th>影響範圍</th></tr></thead><tbody>
<tr><th>表面與文字</th><td><code>--moe-bg, --moe-surface, --moe-input, --moe-ink, --moe-muted</code></td><td>主題背景、容器、欄位與文字。</td></tr>
<tr><th>操作與狀態</th><td><code>--moe-accent, --moe-on-accent, --moe-tint, --moe-focus, --moe-error, --moe-danger, --moe-on-danger</code></td><td>主要操作、選取、鍵盤焦點及錯誤。回饋元件另有 tone tokens。</td></tr>
<tr><th>輪廓與裝飾</th><td><code>--moe-border, --moe-soft-border, --moe-ornament, --moe-shadow, --moe-control-radius, --moe-card-radius, --moe-dialog-radius</code></td><td>元件邊框、陰影與角落。</td></tr>
<tr><th>字型與排版</th><td><code>--moe-font-body, --moe-font-title, --moe-title-weight, --moe-space-*, --moe-container-*</code></td><td>字體、容器、標題及 spacing。</td></tr>
<tr><th>尺寸與密度</th><td><code>--moe-control-height-*, --moe-button-padding-*, --moe-button-font-size-*, --moe-field-padding-*, --moe-field-font-size-*, --moe-card-padding, --moe-card-section-padding, --moe-card-border, --moe-card-shadow, --moe-badge-radius</code></td><td>統一調整控制項大小、卡片外框與內容留白及標籤外觀。</td></tr>
<tr><th>回饋與載入</th><td><code>--moe-feedback-padding-sm/md/lg, --moe-feedback-on-color, --moe-progress-track, --moe-progress-height-sm/md/lg, --moe-skeleton-color, --moe-toast-width, --moe-toast-offset-block</code></td><td>控制通知密度、進度、佔位和通知區域。</td></tr>
<tr><th>Portal</th><td><code>--moe-portal-z-index, --moe-dialog-z-index, --moe-select-z-index, --moe-toast-z-index, --moe-menu-z-index, --moe-popover-z-index, --moe-tooltip-z-index</code></td><td>在既有網站調整浮層疊層基準與各別元件。</td></tr>
<tr><th>立繪與動效</th><td><code>--moe-illust-slot-width, --moe-stage-offset, --moe-motion, --moe-ease</code></td><td>Dialog 立繪寬度、stage 位移與轉場。</td></tr>
</tbody></table></div><p>完整名稱及預設值見 <a href="./theme.html#props">Theme 的 CSS tokens 表</a>，其接受的值見 ${type('ThemeTokens')}。</p>
<h3>設定優先順序</h3><p>核心 CSS 使用 <code>@layer moe-base</code> 定義預設值。作者可直接在自己的 CSS 設定 tokens，或透過 <code>Theme.tokens</code> 注入 provider 的 inline style。相同 token 在一般 CSS 與 inline style 同時設定時，inline style 優先。<code>ThemeProvider.style</code> 再覆寫 <code>Theme.tokens</code>；個別元件也可在自己的部位設定較局部的值。</p>
${codeBox(`[data-moe-theme='my-theme'] {
  color-scheme: light;
  --moe-space-md: 1.25rem;
  --moe-card-radius: 1.25rem .35rem;
}`, 'CSS')}
<p>複製既有 Theme 定義也是一種起點。變更 <code>id</code> 後，需同步修改或補上 CSS 的主題 selector，因為原本的樣式規則仍綁定原 id。每個 ThemeProvider 會由核心 CSS 定義自身的共用 token 預設值。</p></section>
<section class="doc-section" id="parts"><h2>使用公開 CSS Parts 與狀態</h2><p>各元件使用 <code>data-moe-part</code> 為可造型的部位命名，例如 button、card-header、dialog-illust-slot。搭配 <code>data-moe-owner</code>（最近 ThemeProvider 的 id）限定樣式作用範圍，包含巢狀主題與其浮層。若只是自訂主題根容器，使用 <code>data-moe-theme</code>。複製範本改名時，這兩種 selector 都要對應新的 id。</p>
${codeBox(`[data-moe-owner='my-theme'][data-moe-part='button'] {
  border-radius: .75rem .25rem;
}
[data-moe-owner='my-theme'][data-moe-part='button'][data-variant='primary'] {
  background: linear-gradient(140deg, #7257a0, var(--moe-accent));
}
[data-moe-owner='my-theme'][data-moe-part='tab'][data-state='active'] {
  box-shadow: inset 0 -3px var(--moe-accent);
}
[data-moe-owner='my-theme'][data-moe-part='input'][data-invalid='true'] {
  border-color: var(--moe-error);
}`, 'CSS')}
<p>公開屬性可依元件辨識不同互動狀態。例如 Button 的 <code>data-variant</code>／<code>data-size</code>／<code>data-loading</code>，Tabs、Checkbox、Switch 的 <code>data-state</code>，Select 的 <code>data-highlighted</code>，表單的 <code>data-invalid</code>，回饋元件的 <code>data-tone</code>，ListItem 的 <code>data-selected</code>。保留原本 <code>:focus-visible</code>、disabled 與錯誤狀態的可辨識性。</p><h3>查找各元件的公開部位與擴充方式</h3><div class="part-list">${pages.map(page => `<a class="type-link" href="./${page.slug}.html#customization"><code>${page.name}</code></a>`).join('')}</div></section>
<section class="doc-section" id="slots"><h2>元件預設值與視覺插槽</h2><p>使用 <code>Theme.components</code> 設定整個主題的元件預設值，支援欄位統一見 ${type('ComponentThemeMap')}。應用端仍可依元件 Props 針對實例調整。</p>
<div class="table-scroll"><table><thead><tr><th>能力</th><th>設定鍵</th><th>使用方式</th></tr></thead><tbody>
<tr><th>排版</th><td><code>container, stack, grid, gridItem, list</code></td><td>預設寬度、間距、欄數、清單密度或分隔線等。</td></tr>
<tr><th>外觀預設值</th><td><code>button, iconButton, card</code></td><td>Button、IconButton 的 variant、size；Card 的 variant、padding。實例優先於 Theme 預設值。</td></tr>
<tr><th>裝飾</th><td><code>decoration</code></td><td>Button、IconButton、Card、ListItem、Field、Input、Textarea、Select、Checkbox、Switch、Badge、Alert、Toast、Loading、EmptyState、Link、Pagination、Avatar、Chip、DropdownMenu、Popover、Tooltip、Breadcrumbs、BottomNavigation、Progress、Skeleton。接受 ReactNode。</td></tr>
<tr><th>共通插圖</th><td><code>illustSlot</code></td><td>所有視覺元件家族，含排版、基礎、表單、導覽及回饋元件。各元件頁面列出適用根節點、子部件與公開 parts。</td></tr>
<tr><th>內部標記</th><td><code>indicator, itemIndicator, checkedIndicator, indeterminateIndicator, thumb, icon</code></td><td>Select、Checkbox、Switch、Badge、Loading、Alert、Toast、EmptyState 提供各自的標記或圖示欄位。</td></tr>
<tr><th>版型與標籤</th><td><code>tabs.layout, tabs.renderLabel, dialog.presentation</code></td><td>Tabs 橫向／rail 排列、分類標籤渲染；Dialog standard／stage 版型。</td></tr></tbody></table></div>
<h3>共通插圖 IllustSlot</h3><p>所有視覺元件家族可透過 ${type('IllustSlotInput')} 配置插圖。素材欄位及呈現分別參考 ${type('IllustSlot')} 與 ${type('IllustSlotPresentation')}。支援 flow、overlay、background、stage、slot、anchor 六種模式。undefined 沿用 Theme，null 清空，單一物件合併第一層，陣列覆寫整組；presentation 與 responsive 可單獨覆寫。背景、平鋪及遮罩視為裝飾。素材可提供原始像素尺寸 <code>width</code>、<code>height</code>，在圖片載入前保留比例，避免 Dialog 等元件內容跳動；顯示尺寸仍由元件與 presentation 決定。ThemeProvider 不包裝 children，flow、stage、slot 會以 float 放在側邊或作為內容前後的區塊，切換插圖不會重設子元件狀態；Provider 上的 stage 不繪製獨立內容面板，需要面板時請在 Provider 內使用 Card、Dialog 等元件。Provider 的 overlay reserveSpace 會在原本的 padding 外再加上保留區，Provider 的 border 與 padding 照常設定即可。Theme 設定直接修改後也會重新解析。公開 CSS 部位為 <code>*-illust-slot</code>，搭配 <code>data-illust-slot-mode</code>。<a href="./card.html#IllustSlotGallery">IllustSlot 呈現方式範例</a>。</p>
<p>slot 專用 target 包含 Alert、Toast、EmptyState、Badge、IconButton 的 icon，Loading、Checkbox 的 indicator，Button、Input 的 leading/trailing。anchor 支援 Progress 的 progress-value、Pagination 的 current-page、BottomNavigation 的 active-item。不支援 target 的元件會回退至行內或角落呈現。Tabs 的 asChild 需由自訂根元件繪製其插圖。原生控制項的主圖、文字與可操作區域依然由元件管理。</p>
${codeBox(`// 使用自己提供且獲授權的圖片路徑。
const guide = '/my-art/guide.webp';
import type { Theme } from '@faryne/moe-ui';

const illustSlot = { src: guide, alt: '觀星館員' };
const myTheme: Theme = {
  id: 'my-theme', label: 'My Theme',
  components: {
    dialog: { illustSlot: { ...illustSlot, presentation: { mode: 'flow', layout: 'side', anchor: 'left-center' } }, presentation: 'standard' },
    list: { illustSlot, density: 'compact', divider: true },
    link: { illustSlot, underline: 'hover' },
    pagination: { illustSlot, size: 'sm' },
    avatar: { illustSlot, size: 64 },
    chip: { illustSlot, size: 'sm' },
    dropdownMenu: { illustSlot },
    popover: { illustSlot, showArrow: true },
    tooltip: { illustSlot },
    breadcrumbs: { illustSlot, separator: '›' },
    bottomNavigation: { illustSlot },
    bottomNavigationItem: { illustSlot: null },
    progress: { illustSlot, variant: 'linear', showValue: true },
    skeleton: { animation: 'wave', illustSlot },
    alert: { variant: 'outlined', size: 'sm' },
    loading: { layout: 'inline', size: 'sm', illustSlot },
    emptyState: { layout: 'inline', variant: 'plain', illustSlot },
    toast: { variant: 'soft', size: 'sm', illustSlot },
    toastViewport: { position: 'bottom-end', width: '22rem' },
    button: { decoration: <span>✦</span> },
  },
};`, 'TSX')}
<h3>自訂元件共用機制</h3><p>使用 <code>resolveIllustSlot</code> 接收實例屬性與 Theme 預設值，再將 <code>art.host(style)</code> 展開至元件根節點，透過 <code>IllustSlotFrame</code> 繪製內容與插圖。可利用 ComponentThemeMap module augmentation 加入自訂元件的預設值。</p>
<pre><code>import { resolveIllustSlot, IllustSlotFrame, useMoePart, type IllustSlotProps } from '@faryne/moe-ui';

function WorkHeader({ illustSlot }: IllustSlotProps) {
  const art = resolveIllustSlot({ illustSlot }, undefined, {
    defaultPresentation: { mode: 'background', opacity: .15 },
    defaultSize: '6rem'
  });
  const part = useMoePart('work-header');
  return &lt;section {...part} {...art.host()}&gt;
    &lt;IllustSlotFrame art={art} part="work-header-illust-slot"&gt;
      &lt;h2&gt;推薦作品&lt;/h2&gt;
    &lt;/IllustSlotFrame&gt;
  &lt;/section&gt;;
}</code></pre>
<p>原本的 characterArt、CharacterArt、DialogCharacterArt 仍接受相容輸入。CSS 公開 part 及尺寸 token 已使用 <code>illust-slot</code> 命名，外部 Theme 需將舊 <code>*-character-art</code> selectors 與 tokens 更新。直接子節點 selectors 若涉及通用內容容器，加入 <code>[data-moe-illust-slot-content]</code> 路徑；該容器在無須占位時使用 display: contents。</p>
<h3>實例覆寫與清空</h3><p>一般插槽在 prop 為 <code>undefined</code> 時使用目前 Theme 的預設值；提供新值即可覆寫，<code>null</code> 可清空支援此值的 illustSlot 或 decoration。IconButton 若未設定自己的 decoration，還會使用 Button 的預設 decoration。指定 slot 模式可替換對應圖示或指示器，其他模式保留原本的回饋內容。Decoration 為純裝飾區域，使用 aria-hidden、inert，互動操作應透過元件的內容或 actions 等正常插槽提供。 若主題使用 decoration 繪製按鈕底色或外框，請為實例清空或替換該插槽時提供可辨識的 CSS 底色與邊框。 Decoration 預設可超出元件範圍（例如外框的星星）；若裝飾會遮住相鄰元素，可在主題 CSS 設定 <code>--moe-decoration-overflow: clip</code>，裁切在元件範圍內，並沿用元件的圓角，例如 <code>.my-theme [data-moe-part='button'] { --moe-decoration-overflow: clip; }</code>。</p>
<p>Tabs 的 ${type('TabOption')} 會提供給 <code>renderLabel</code>；若 Trigger 已指定 children，會直接使用 children。請確保標籤的文字及可存取名稱清楚。</p>
${example(['TemplateOverrides', '預設角色、替換角色與清空', '選擇任一模式，再開啟 Dialog，觀察 List 的立繪、Dialog 的立繪及其位置，以及按鈕裝飾。'])}</section>
<section class="doc-section" id="scope"><h2>同頁多套 Theme、巢狀 Theme 與 Portal</h2><p>ThemeProvider 會建立自己的 data-moe-theme 容器；Moe UI 元件讀取最近的 ThemeProvider，所以同頁可以載入數個主題。Dialog、Select、Toast、DropdownMenu、Popover 與 Tooltip 的浮層也會掛載在對應的主題範圍，維持正確 tokens、parts 與角色預設值。切換 theme prop 時可保留原本 React 元件的狀態。</p>
<h3>嵌入既有 React 應用程式</h3><p>在已存在的 Header、Grid 或其他 layout 中使用 <code>ThemeProvider mode="embedded"</code>，讓外層以 display: contents 提供 tokens、context 及 portal，保留既有文字、color-scheme 與排版。使用 <code>--moe-portal-z-index</code> 統一提升浮層疊層，例如與另一個 UI 套件共存時。Button、IconButton、Link 與 Card.ActionArea 的 <code>as</code> 接受自行匯入的路由連結元件，應轉傳 ref、data attributes、ARIA 與事件。</p>${codeBox(`import { Button, Card, ThemeProvider, type Theme } from '@faryne/moe-ui';
import { Link } from 'react-router-dom';

const theme: Theme = { id: 'embedded', label: 'Embedded',
  tokens: { '--moe-portal-z-index': 1600, '--moe-control-height-sm': '32px' },
  components: { button: { size: 'sm' }, card: { variant: 'outlined', padding: 'none' } },
};

function EmbeddedCard() {
  return <ThemeProvider theme={theme} mode="embedded">
    <Card><Card.ActionArea as={Link} to="/games">
      <Card.Body>作品</Card.Body>
    </Card.ActionArea></Card>
    <Button as={Link} to="/games">全部作品</Button>
  </ThemeProvider>;
}`, 'TSX')}<p>實際嵌入模式及浮層的互動示範見 <a href="./theme.html#ThemeEmbedded">Theme 範例</a>。</p>
<p>自製 portal 元件可使用 <code>useMoeTheme().portal</code> 取得最近 provider 的 DOM 節點；第一次 render 可能為 null，應等容器掛載後才建立 portal。</p>${codeBox(`import { createPortal } from 'react-dom';
import { useMoePart, useMoeTheme } from '@faryne/moe-ui';

function MyOverlay() {
  const { portal } = useMoeTheme();
  const part = useMoePart('my-overlay');
  return portal ? createPortal(<div {...part}>自訂浮層</div>, portal) : null;
}`, 'TSX')}
${example(['TemplateScope', '內外兩層 Theme 與浮層', '輸入作品名稱並切換內層 Theme，外層維持 Starlight。開啟內層 Dialog、Select 與 Toast，觀察浮層是否套用內層主題。'])}</section>
<section class="doc-section" id="extension"><h2>讓外部自訂元件支援 Theme</h2><p>用 TypeScript module augmentation 擴充 ${type('ComponentThemeMap')}，宣告外部元件接受的主題設定。以帶有作者或套件名稱的 key 避免與其他擴充衝突。範本的 <code>starlight.workLabel</code> 設定可被任意 Theme 採用。</p>
${codeBox(`import type { ReactNode } from 'react';

declare module '@faryne/moe-ui' {
  interface ComponentThemeMap {
    'starlight.workLabel': { symbol?: ReactNode };
  }
}`, 'TSX')}
<p>在元件內透過 <code>useMoeTheme</code> 讀取主題設定，並以 <code>useMoePart</code> 標記可公開造型的部位。以下是範本中的完整 WorkLabel 實作。它在沒有設定自訂 symbol 的 Theme 內仍能顯示文字。</p>${codeBox(labelSource, 'TSX')}
<p>搭配自己的 <code>theme.css</code> 定義新部位與狀態。其他主題作者可以設定同一個 key、自訂相同 parts，或使用元件預設呈現。</p></section>
<section class="doc-section" id="source"><h2>完整範本原始碼</h2><p>以下內容與上方下載的檔案相同。可逐一展開、複製或下載使用。</p>${files.filter(file => file.length === 4).map(([name, description, source, lang]) => `<details class="template-source"><summary><code>${name}</code> · ${description}</summary>${codeBox(source!, lang!)}</details>`).join('')}</section>
<section class="doc-section" id="checklist"><h2>完成 Theme 前的驗收方式</h2><ul class="author-checklist"><li>改好唯一 id、label 與 CSS scope；替換自己的角色素材，確認打包後能載入。</li><li>在元件文件與作品清單試看一般、選取、hover、focus、disabled、loading、錯誤等狀態。</li><li>用 360px 手機及桌面檢查長中日英文字、表單、角色圖片、內容捲動以及鍵盤操作。</li><li>驗證角色與 decoration 的預設、實例覆寫與明確清空，確認插槽內容沒有遮住操作區。</li><li>同頁放置不同 ThemeProvider，測試 Dialog、Select、Toast 和自訂元件；確認內外層樣式及狀態。</li><li>檢查文字與背景對比，以及 prefers-reduced-motion；最後在獨立 React 專案執行 typecheck 與 production build。</li></ul><p>可使用 <a href="../index.html" data-site-link>Galgame 作品清單</a>、<a href="./index.html">元件文件</a> 和 <a href="#scope">巢狀 Theme 範例</a>逐項檢查。</p></section>
<footer class="page-footer"><a href="./getting-started.html">← 快速開始</a><a href="./theme.html">Theme API 與完整 tokens →</a></footer>`;
}
