# Dialog

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

使用 Radix Dialog 管理焦點及視窗語意，內部 portal 自動進入最近一層 ThemeProvider。Dialog 的角色圖、位置及跨框呈現可由 theme 或個別視窗指定。

## 用法

```tsx
import { Button, Dialog, ThemeProvider } from '@faryne/moe-ui';

<ThemeProvider>
  <Dialog.Root>
    <Dialog.Trigger asChild><Button variant="primary">編輯作品</Button></Dialog.Trigger>
    <Dialog.Content closeLabel="關閉視窗" artwork={{ src: '/assets/guide.webp' }} artworkSide="left">
      <Dialog.Title>編輯作品</Dialog.Title>
      <Dialog.Description>修改作品資料。</Dialog.Description>
      <Dialog.Actions>
        <Dialog.Close asChild><Button>取消</Button></Dialog.Close>
      </Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>
</ThemeProvider>
```

`Dialog.Root` 支援 `defaultOpen` 非控制式與 `open` + `onOpenChange` 控制式模式，預設 modal。一般使用 Trigger 開啟時，Escape 或 Close 關閉會將焦點送回 Trigger。由多個外部控制項共同開啟視窗時，可使用 `onCloseAutoFocus` 自行處理回焦點目標，作品清單採用這個流程。

## Props 與部位

| 元件／部位 | 介面 |
| --- | --- |
| `Dialog.Root` | Radix Root props（open、defaultOpen、onOpenChange、modal） |
| `Dialog.Trigger` | Radix Trigger，支援 `asChild`、`data-moe-dialog-trigger`；原生按鈕使用 `dialog-trigger` part |
| `Dialog.Content` | 使用 portal 與 overlay，panel 部位 `dialog`；提供 Radix content 的 ref、focus／Escape／outside-interaction 事件、aria attrs 及 className／style |
| `Dialog.Title` | `dialog-title`，提供 accessible name |
| `Dialog.Description` | `dialog-description`；`visuallyHidden` 可只供輔助技術閱讀 |
| `Dialog.Actions` | `dialog-actions`，底部操作區 |
| `Dialog.Close` | Radix Close，支援 `asChild`、`data-moe-dialog-close`；原生控制項使用 `dialog-action-close` part |

`Dialog.Content` 封裝固定的 accessible panel 與藝術版型，公開上述 props。需維持 Dialog.Title；可省略可見說明，或使用 `visuallyHidden`。完全省略 Dialog.Description 時配合 Radix 設定 `aria-describedby={undefined}`。 [Radix Dialog API](https://www.radix-ui.com/primitives/docs/components/dialog)

| `Dialog.Content` 追加 Props | 型別 | 行為 |
| --- | --- | --- |
| `artwork` | Artwork 或 null | `undefined` 採 theme，指定圖片覆寫，`null` 清空欄位 |
| `artworkSide` | `'left'` 或 `'right'` | 先採實例設定，其次 theme，最後 `right` |
| `presentation` | `'standard'` 或 `'stage'` | `standard` 基本版型；`stage` 在寬高足夠時可讓立繪跨出外框並讓內容獨立捲動 |
| `closeLabel` | string | 預設 `Close dialog`，可指定本地化名稱 |
| `showClose` | boolean | 預設 true，顯示右上角 Close |

Artwork 使用 `{ src, alt?, label? }`，alt 省略時作為純裝飾。窄版內縮角色圖，清空時表單內容可回收圖像欄寬。其角色圖部位 `dialog-artwork`、排版 `dialog-layout`、內容 `dialog-content`、遮罩 `dialog-overlay`、右上角關閉 `dialog-close` 可獨立自訂。Layout 上提供 `data-has-artwork` 及 `data-artwork-side`，panel 上提供 `data-presentation`。

## Theme 與實例覆寫範例

```tsx
import type { Theme } from '@faryne/moe-ui';

const theme = {
  id: 'guide-stage', label: 'Guide stage',
  components: {
    dialog: {
      artwork: { src: '/assets/guide.webp' },
      artworkSide: 'left',
      presentation: 'stage',
    },
  },
} satisfies Theme;
```

```tsx
<Dialog.Content artwork={null} presentation="standard">
  <Dialog.Title>確認移除</Dialog.Title>
  <Dialog.Description>這個視窗使用完整內容區。</Dialog.Description>
  <Dialog.Actions><Dialog.Close asChild><Button>取消</Button></Dialog.Close></Dialog.Actions>
</Dialog.Content>
```

上述實例須放在 Dialog.Root 下。切換 artwork 與 theme 不變更 Root 或 Content 的 key，可保留表單內容與互動狀態。角色插槽明確覆寫範例見 [M2aExamples](../../../site/examples/components/M2aExamples.tsx)，巢狀 theme 的 portal 範例見 [ThemeExtension](../../../site/examples/components/ThemeExtension.tsx)。
