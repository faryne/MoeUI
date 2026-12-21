# Theme

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

`ThemeProvider` 管理 React context、CSS token 作用範圍與疊層元件的 portal 容器。內建主題、外部自訂 theme 及應用自訂元件共用這個機制。

## 載入與切換

```tsx
import { useState } from 'react';
import { Button, ThemeProvider, baseTheme } from '@faryne/moe-ui';
import { gothicLolita, sliceOfLife } from '@faryne/moe-ui/themes';

const themes = [baseTheme, sliceOfLife, gothicLolita];

export function ThemePreview() {
  const [theme, setTheme] = useState<(typeof themes)[number]>(sliceOfLife);

  return (
    <ThemeProvider theme={theme}>
      <select aria-label="主題" value={theme.id}
        onChange={event => setTheme(themes.find(item => item.id === event.target.value) ?? sliceOfLife)}>
        {themes.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
      <Button variant="primary">主題預覽</Button>
    </ThemeProvider>
  );
}
```

`theme` 省略時使用 `baseTheme`。`ThemeProvider` 會產生一個 `div.moe-theme[data-moe-theme]`，可傳一般 div 的 `className`、`style` 及屬性。以新的 theme 物件更新 provider，元件狀態仍然由原本的 React component tree 維持。

## TypeScript 介面

| 名稱 | 說明 |
| --- | --- |
| `Theme.id` | CSS scope 與元件 owner 識別，為 theme 選擇唯一字串 |
| `Theme.label` | 給人看的主題名稱 |
| `Theme.tokens?` | `--moe-*` CSS custom properties，接受 string／number |
| `Theme.components?` | `Partial<ComponentThemeMap>`，提供個別元件的視覺預設值 |
| `useMoeTheme()` | 取得最近 provider 的 `{ theme, portal }`；需在 provider 內呼叫 |
| `useMoePart(part)` | 回傳 `data-moe-part` 和 `data-moe-owner`，供自訂元件公開樣式部位 |

`portal` 是 theme 的實際 DOM 範圍，第一次 mount 時可能為 `null`。自建 Radix Portal 時等容器建立後再傳 `container={portal}`。Moe UI Dialog 已經處理此流程。

## Tokens 與樣式

| 用途 | Tokens |
| --- | --- |
| 表面及文字 | `--moe-bg`、`--moe-surface`、`--moe-input`、`--moe-ink`、`--moe-muted` |
| 互動色 | `--moe-accent`、`--moe-on-accent`、`--moe-tint`、`--moe-danger`、`--moe-on-danger`、`--moe-error`、`--moe-focus` |
| 邊框、陰影與裝飾 | `--moe-border`、`--moe-soft-border`、`--moe-shadow`、`--moe-ornament`、`--moe-status` |
| 排版與輪廓 | `--moe-font-body`、`--moe-font-title`、`--moe-title-weight`、`--moe-control-radius`、`--moe-card-radius`、`--moe-cover-radius`、`--moe-dialog-radius` |
| 角色圖與疊層 | `--moe-artwork-width`、`--moe-stage-offset`、`--moe-dialog-z-index` |
| 動效 | `--moe-motion`、`--moe-ease`；`prefers-reduced-motion` 下停止必要部位的動畫與非必要 transition |

完整的預設值在 [`src/moe/base.css`](../../../src/moe/base.css)。主題可以用 CSS 或 TypeScript `tokens` 覆寫，provider 的 `style` 可進一步覆寫實例層的 CSS variables。長度 token 建議包含單位。

```tsx
import type { Theme } from '@faryne/moe-ui';

export const magical = {
  id: 'magical', label: 'Magical',
  tokens: {
    '--moe-bg': '#f7f2ff',
    '--moe-accent': '#6746a1',
    '--moe-on-accent': '#fff',
    '--moe-control-radius': '1rem',
  },
  components: {
    button: { decoration: <span className="magical-star">✦</span> },
    dialog: { artwork: { src: '/assets/magical-guide.webp', alt: '魔法向導' }, artworkSide: 'right' },
  },
} satisfies Theme;
```

將該 theme 使用的 CSS 隨 theme 模組匯入。基礎樣式位於 `moe-base` cascade layer，外部 theme CSS 可以直接依公開部位提供 overrides。

```css
[data-moe-theme='magical'] {
  --moe-card-radius: 1.5rem;
}

[data-moe-owner='magical'][data-moe-part='button'][data-variant='primary'] {
  border: 3px double var(--moe-accent);
}

[data-moe-owner='magical'][data-moe-part='button-decoration'] .magical-star {
  position: absolute;
  right: -.25rem;
  top: -.5rem;
  color: var(--moe-ornament);
}
```

`data-moe-theme` 標記 provider 根節點，`data-moe-owner` 標記每個元件的最近 theme。兩者搭配可支援同頁相鄰及巢狀的 ThemeProvider，並避免外層 theme 專屬 selector 套進內層元件。可公開的部位由各元件文件列出。自行寫複合元件時，為其公開節點呼叫 `useMoePart()`。

## 元件預設設定

| Key | 支援欄位 |
| --- | --- |
| `button` | `decoration` |
| `iconButton` | `decoration`，省略時沿用 Button 裝飾 |
| `card` | `decoration`、`artwork` |
| `tabs` | `layout`（horizontal、rail）、`renderLabel(option)` |
| `dialog` | `artwork`、`artworkSide`（left、right）、`presentation`（standard、stage） |

裝飾與角色設定的優先順序為元件實例、theme 預設、基礎呈現。 prop 是 `undefined` 時採 theme 預設，明確傳 `null` 會清空對應插槽。裝飾節點使用 `aria-hidden`、`inert` 與 pointer-events 限制，角色圖可用 `Artwork.alt` 提供有意義的替代文字。外框、輪廓等 CSS 樣式依主題保留。

## 元件作者的擴充

`ComponentThemeMap` 是可擴充的 interface。以下以應用自己的作品卡為例。

```tsx
import type { ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '@faryne/moe-ui';

declare module '@faryne/moe-ui' {
  interface ComponentThemeMap {
    'galgame.workCard': { corner?: ReactNode };
  }
}

export function GameCardCorner({ decoration }: { decoration?: ReactNode }) {
  const { theme } = useMoeTheme();
  const part = useMoePart('galgame-work-corner');
  const corner = decoration === undefined ? theme.components?.['galgame.workCard']?.corner : decoration;
  return corner == null ? null : <span {...part} aria-hidden="true" inert>{corner}</span>;
}
```

外部 theme 可用 `components: { 'galgame.workCard': { corner: ... } }` 提供設定。樣式透過 `data-moe-owner` 與 `data-moe-part` 作用在自訂部位。完整的型別擴充與巢狀 theme 範例見 [ThemeExtension.tsx](../../../site/examples/components/ThemeExtension.tsx)。現有 [Observatory Stage](../../../site/examples/observatory/stage.tsx) 則示範如何用同一套契約客製複雜的內建元件。
