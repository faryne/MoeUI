# IconButton

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

以 Button 建立的方形圖示按鈕，支援相同的互動、主題與狀態。適用於收藏、關閉、設定等有明確名稱的操作。

## 用法

```tsx
import { useState } from 'react';
import { IconButton, ThemeProvider } from '@faryne/moe-ui';

function Favorite() {
  const [liked, setLiked] = useState(false);
  return <IconButton icon={liked ? '♥' : '♡'} aria-label="收藏作品"
    aria-pressed={liked} onClick={() => setLiked(value => !value)} />;
}

<ThemeProvider><Favorite /></ThemeProvider>
```

## Props 與狀態

| Prop | 說明 |
| --- | --- |
| `icon` | ReactNode，圖示內容 |
| `aria-label` | 必填，可讓輔助技術辨識操作 |
| `variant` | 沿用 Button，預設 `quiet` |
| `size`、`disabled`、`loading` | 與 Button 相同 |
| `decoration` | 優先使用實例及 `theme.components.iconButton.decoration`，省略時由 Button 預設裝飾接手，`null` 清空 |

支援 native button props 和 ref。切換型操作可配合 `aria-pressed`，loading 時以 spinner 取代圖示。

## Theme 部位

Root 延用 `data-moe-part='button'`，另有 `data-moe-icon-button` 屬性，可定義單獨的圖示按鈕樣式。`icon-button-icon` 是圖示部位，其餘部位見 [Button](./button.md)。

```css
[data-moe-owner='magical'][data-moe-part='button'][data-moe-icon-button] {
  border-radius: 50%;
}

[data-moe-owner='magical'][data-moe-part='button'][data-moe-icon-button][aria-pressed='true'] {
  color: var(--moe-accent);
}
```

可操作的收藏範例見 [M2aExamples](../../../site/examples/components/M2aExamples.tsx)。
