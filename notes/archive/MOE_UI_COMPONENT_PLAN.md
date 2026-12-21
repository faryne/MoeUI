# Moe UI 元件與擴充規劃

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

2026-12-18 · **Radix Primitives 已確認採用。** 首版規劃 20 個可重用 UI 元件家族，另有 theme 基礎設施。M2a–M2d 已完成全部 20 個元件家族，其中 M2d 完成四個排版與清單元件家族。現行介面、theme 設定與可執行範例以 [docs](https://faryne.github.io/MoeUI/docs/index.html) 為準。

## v0.1 元件列表

| 類別 | 元件 | 行為基礎 | 優先支援的視覺部位、狀態 |
| --- | --- | --- | --- |
| 操作 | Button | HTML `button` | 外框、內容、前後圖示、裝飾層；primary、secondary、quiet、destructive、disabled、loading |
| 操作 | IconButton | Button | 圖示、裝飾、不同尺寸；accessible name、focus |
| 表單 | Input | HTML `input` | 欄位、leading/trailing accessory；一般、唯讀、禁用、錯誤、focus |
| 表單 | Textarea | HTML `textarea` | 欄位輪廓、多行內容、行數；一般、唯讀、禁用、錯誤 |
| 表單 | Field | HTML label、描述與錯誤關聯 | Label、control、description、error、required 標記；與 Input、Textarea、Select、Checkbox、Switch 組合 |
| 表單 | Select | Radix Select | Trigger、value、indicator、content、viewport、item、選中標記、group；開啟、選中、禁用、錯誤 |
| 表單 | Checkbox | Radix Checkbox | Root、indicator、label；checked、unchecked、indeterminate、disabled |
| 表單 | Switch | Radix Switch | Track、thumb、label；checked、unchecked、disabled |
| 展示 | Badge | HTML span | 標記、圖示、輪廓；neutral、info、success、warning、danger |
| 展示 | Card | HTML 語意容器 | Frame、header、cover、body、footer、action、裝飾與可選角色圖 |
| 導覽 | Tabs | Radix Tabs | List、trigger、label、indicator、panel；水平、垂直、選中、禁用，可提供自訂 label renderer |
| 疊層 | Dialog | Radix Dialog | Trigger、overlay、panel、title、description、content、actions、close、角色插槽；左右、跨框、窄版、清空角色 |
| 回饋 | Toast | Radix Toast | Title、description、action、close、viewport；不同訊息 tone、關閉、動效 |
| 回饋 | Alert | HTML 區塊與適當的 live region | Icon、title、description、action；info、success、warning、danger、可選角色小圖 |
| 回饋 | Loading | HTML、狀態語意與 CSS | Spinner、label、可替換的載入插圖；reduced-motion 下的靜態狀態 |
| 回饋 | EmptyState | 共用展示與 Button | CharacterArt、title、description、actions；角色插槽與無角色版型 |
| 排版（M2d） | Container | HTML 容器與 CSS | maxWidth、fluid、水平留白、置中；主題間距與公開部位 |
| 排版（M2d） | Stack | CSS Flexbox | direction、gap、align、justify、wrap；水平與垂直排列 |
| 排版（M2d） | Grid / Grid.Item | CSS Grid | 響應式 columns、gap、自動排列與欄列 span；公開 grid 與 grid-item 部位 |
| 展示（M2d） | List / ListItem | HTML ul、ol、li | leading、內容、trailing 操作、分隔線、密度、選取外觀與 characterArt；可組合 Button 或連結 |

Theme 基礎設施包含 semantic tokens、`ThemeProvider`、`useMoeTheme`、共用 portal 容器、元件公開部位規則及主題切換方式。Showcase 的 ThemeSwitcher 可以使用 Select 組成。輸入類元件支援必要的 React 原生 props（包含 ref）、受控／非受控使用方式、表單提交語意及適用的鍵盤操作。具焦點控制、下拉或疊層需求的元件優先使用對應 Radix primitive。 [Radix Primitives 元件清單](https://www.radix-ui.com/primitives/docs/components) · [樣式指南](https://www.radix-ui.com/primitives/docs/guides/styling)

建議順序為 M2a 先把 spike 的 Button、Card、Tabs、Dialog 及主題基礎設施移進可獨立匯入的 core，並完成 IconButton。M2b 完成六個表單元件。M2c 完成 Badge 與回饋元件。M2d 完成 Container、Stack、Grid / Grid.Item、List / ListItem，提供可重用的排版與清單基礎。M3 再用基礎元件組出 Showcase 與完整作品管理頁面。Textarea、Field 是本次建議補入的兩項基礎元件，分別用於長內容編輯以及 label、hint、error 的一致處理。

## M2d 排版與清單元件

- Container 負責頁面或區塊的內容寬度、置中和留白。Stack 負責一維的排列與間距，Grid 負責二維欄列與響應式配置。
- Grid 支援以響應式欄數及自動排列組成卡片清單，Grid.Item 支援欄列跨距。排版元件透過公開 parts 與 spacing tokens 支援 theme 預設與實例覆寫，仍可直接傳入 `className`、`style` 及原生屬性。
- List 為有序或無序清單，ListItem 提供可組合的 leading、主要內容與 trailing 操作部位。主題可設定密度、分隔線、hover 與 selected 外觀及整份清單的 characterArt 角色立繪。可點擊項目使用 Button 或連結維持原生操作語意。
- 已驗證同一個作品清單的 Grid 卡片排列和 List 列表排列、響應式欄數與跨距、窄版留白及主題切換，切換後仍可篩選與編輯。各元件的靜態 HTML 文件及互動範例見 [Container](https://faryne.github.io/MoeUI/docs/container.html)、[Stack](https://faryne.github.io/MoeUI/docs/stack.html)、[Grid](https://faryne.github.io/MoeUI/docs/grid.html)、[List](https://faryne.github.io/MoeUI/docs/list.html)。

## 正式元件的擴充契約

| 層次 | 預計公開的介面 |
| --- | --- |
| 元件呼叫端 | 常用 props，如 `variant`、`size`、`disabled`，適用的 value 與事件，以及必要的 ref／`className`；簡單元件直接使用，複合元件提供可組合的 parts |
| Theme CSS | 延用 `--moe-*` tokens、`data-moe-theme` 範圍、`data-moe-part` 元件部位。對互動部位使用 Radix／HTML 的公開狀態，例如 `data-state`、`aria-selected`、`:focus-visible` |
| Theme 定義 | 元件名稱對應的選用設定，包括 layout、角色預設值及裝飾插槽。Theme 可以定義全部或部分元件，其餘使用 core 的基礎呈現 |
| 實例覆寫 | 裝飾與 characterArt 省略時採 theme 預設，傳入圖像或節點時覆寫，明確傳 `null` 清空。角色視覺與內容、焦點、表單狀態維持各自契約 |

M1 的 `Theme` 已驗證裝飾與角色欄位，正式版建議整理成按元件名稱索引的 typed theme map。這樣後續新增 Accordion，或由其他應用定義自己的 WorkCard，可以擴充對應元件設定欄位。Theme 的 renderer 只在可安全替換的部位提供，元件作者負責保留其互動與語意。所有外部樣式遵循相同的公開部位，內建主題也依此實作。Dialog、Select、Toast 的 portal 或 viewport 要在正確 theme 範圍內。

以下為 API 設計範例，`moe-ui` 暫作 import alias，實際套件名稱仍待決定。

```ts
import type { ReactNode } from 'react';

export interface CharacterArt {
  src: string;
  alt?: string;
}

export interface DialogCharacterArt extends CharacterArt {
  side?: 'left' | 'right';
}

export interface ComponentThemeMap {
  button: { decoration?: ReactNode | null };
  card: { decoration?: ReactNode | null };
  dialog: { characterArt?: DialogCharacterArt | null };
}

export interface Theme {
  id: string;
  label: string;
  components?: Partial<ComponentThemeMap>;
}
```

上面節錄 map 的三個欄位，正式版納入已驗證的 Tabs renderer、Dialog presentation 等選項，並在新增元件時逐步補齊 typed 欄位。

## 元件擴充範例一 · Moe UI 新增 Accordion

假設日後希望在作品詳細資料提供劇情簡介、角色設定與遊玩紀錄的收合區塊。可以直接利用 Radix Accordion 的鍵盤、開關狀態與語意，再加入 Moe UI 的 parts。以下是簡化的可組合用法示意；正式 wrapper 依需求公開 Radix 的 single／multiple、controlled value 與 ref 等介面。 [Radix Accordion](https://www.radix-ui.com/primitives/docs/components/accordion)

```tsx
import type { ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-accordion';

export function Accordion({ items }: {
  items: Array<{ id: string; label: string; content: ReactNode }>;
}) {
  return (
    <Primitive.Root type="single" collapsible data-moe-part="accordion">
      {items.map(item => (
        <Primitive.Item key={item.id} value={item.id} data-moe-part="accordion-item">
          <Primitive.Header>
            <Primitive.Trigger data-moe-part="accordion-trigger">
              {item.label}
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Content data-moe-part="accordion-content">
            {item.content}
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
```

Core 提供含 focus 樣式、展開／收合和預設排版的基礎 CSS。哥德 theme 再透過公開部位加上金屬外框及展開時的裝飾，其他 theme 可以直接使用基礎 CSS，也能提供自己的 overrides。

```css
.moe-theme [data-moe-part='accordion-trigger'] {
  background: var(--moe-surface);
  color: var(--moe-ink);
  border: 1px solid var(--moe-border);
  border-radius: var(--moe-control-radius);
}

[data-moe-theme='gothic-lolita'] [data-moe-part='accordion-trigger'] {
  border: 3px double var(--moe-border);
  border-radius: .125rem;
}

[data-moe-theme='gothic-lolita'] [data-moe-part='accordion-trigger'][data-state='open'] {
  background: var(--moe-tint);
}
```

新增元件的工作固定為行為組合、公開 parts 與狀態、基礎樣式、兩個內建 theme 的實際呈現，以及 Showcase 使用範例和互動驗收。需要可選角色或裝飾時，把對應欄位放進 `ComponentThemeMap`。

## 元件擴充範例二 · 應用端做 GameCard

應用開發者可以組合現有元件，並為自己的複合元件公開部位。例如 Galgame 網站的作品卡可以包含封面、作品名、狀態與操作。一般 `Card`、`Badge` 和 `Button` 的 theme 視覺自然沿用。

```tsx
import { Badge, Button, Card } from 'moe-ui';

export function GameCard({ work, onEdit }: {
  work: { cover: string; title: string; completed: boolean };
  onEdit: () => void;
}) {
  return (
    <div data-moe-part="galgame-work-card">
      <Card>
        <img src={work.cover} alt="" data-moe-part="galgame-work-cover" />
        <h2>{work.title}</h2>
        <Badge tone={work.completed ? 'success' : 'neutral'}>
          {work.completed ? '已完成' : '待遊玩'}
        </Badge>
        <Button variant="quiet" onClick={onEdit}>編輯</Button>
      </Card>
    </div>
  );
}
```

自己的 theme 可以對 `galgame-work-card`、`galgame-work-cover` 做額外 CSS 設定，例如在 Gothic Lolita 中把封面裁成拱形，或在 Slice of life 中讓作品資料像手帳。其他使用 Card 的區塊繼續套用原本 Card 樣式。

## 元件擴充範例三 · 第三方自訂複合元件的插槽

若上面的 GameCard 還需要 theme 專屬吉祥物或角落徽章，應用端可以用 TypeScript module augmentation 加上自訂名稱的 theme 欄位。元件從相同的 `useMoeTheme()` 讀取設定，搭配自己的公開 parts 與 CSS 使用。

```tsx
import type { ReactNode } from 'react';
import { useMoeTheme, type Theme } from 'moe-ui';

declare module 'moe-ui' {
  interface ComponentThemeMap {
    'galgame.workCard': { corner?: ReactNode | null };
  }
}

export const teaTime = {
  id: 'tea-time',
  label: 'Tea time',
  components: {
    'galgame.workCard': { corner: <img src="/assets/teacup.webp" alt="" /> },
  },
} satisfies Theme;

function GameCardCorner({ decoration }: { decoration?: ReactNode | null }) {
  const { theme } = useMoeTheme();
  const corner = decoration === undefined
    ? theme.components?.['galgame.workCard']?.corner
    : decoration;

  return corner == null ? null : (
    <span data-moe-part="galgame-work-corner" aria-hidden="true">{corner}</span>
  );
}
```

GameCard 在適合的位置插入 `<GameCardCorner />`，並透過元件的 CSS 設定 `pointer-events: none`、角落定位與窄版縮放。元件內可替換這個裝飾，或用 `decoration={null}` 清空。外部 theme 作者以同一個 component key 提供素材，無需修改 core 的元件清單。M2 將驗證型別擴充、theme 作用範圍和沒有自訂欄位時的 fallback。

角色插槽與支援 layout 的元件沿用這個思路。已運作的進階外部 theme 可先參考 [Observatory Stage](../../site/examples/observatory/stage.tsx) 及 [它的 CSS](../../site/examples/observatory/stage.css)；正式 API 將整理其設定位置並保持既有可視化能力。

## 下一批擴充候選

| 優先使用情境 | 元件候選 |
| --- | --- |
| 一般操作、表單及導覽 | RadioGroup、Tooltip、DropdownMenu、Popover、Accordion、AlertDialog |
| 作品與社群資料展示 | Avatar、Progress、Skeleton、Pagination、Table |
| 側專案的複合需求 | GameCard、作品篩選面板、DataTable、導覽列等。先由實際使用端組合，再決定哪些值得進入共用元件庫 |

這些候選依 M3/M4 的使用經驗排序。v0.1 元件本身先建立穩定的 public parts、狀態、基礎樣式與裝飾／角色插槽契約，讓後續新增的元件與第三方 theme 可以直接使用同一個設計方法。
