# Tabs

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

使用 Radix Tabs 的複合元件，可自行配置標籤與每個 panel，並透過 theme 選擇水平 tabs 或回應視窗寬度的垂直導覽。

## 用法

```tsx
import { Tabs, ThemeProvider } from '@faryne/moe-ui';

<ThemeProvider>
  <Tabs.Root defaultValue="intro">
    <Tabs.List aria-label="作品資訊">
      <Tabs.Trigger value="intro" label="簡介" />
      <Tabs.Trigger value="characters" label="角色" count={3} />
      <Tabs.Trigger value="locked" label="隱藏資料" disabled />
    </Tabs.List>
    <Tabs.Content value="intro">作品簡介</Tabs.Content>
    <Tabs.Content value="characters">角色清單</Tabs.Content>
    <Tabs.Content value="locked">尚未開放</Tabs.Content>
  </Tabs.Root>
</ThemeProvider>
```

如需 controlled 模式，改用 `value={status}` 與 `onValueChange={setStatus}`。`orientation="horizontal"` 或 `orientation="vertical"` 可覆寫 theme 預設。若 theme 的 `components.tabs.layout` 為 `rail`，54rem 以上使用垂直導覽，較窄時改為水平，Radix 鍵盤方向也跟著調整。

## Props 與公開部位

| 元件 | `data-moe-part` | 常用 props |
| --- | --- | --- |
| `Tabs.Root` | `tabs` | `defaultValue`、`value`、`onValueChange`、`orientation`、`activationMode`、`dir` |
| `Tabs.List` | `tab-list` | `aria-label` 或 `aria-labelledby`、`loop`、`asChild` |
| `Tabs.Trigger` | `tab` | `value`、`disabled`、`label`、`count`、`children`、`asChild` |
| `Tabs.Content` | `tab-panel` | `value`、`forceMount`、`asChild` |

各 part 保留對應 Radix 原生 props 與 ref。使用 `forceMount` 可保留非選中 panel 的 mounted state，core 基礎樣式會收起 inactive panel。`activationMode='manual'` 可讓鍵盤導覽與選中分開。

Trigger 的 `label` 提供可讀名稱，也讓 theme 的 `renderLabel` 接收 `{ value, label, count }`。呼叫端可透過 children 指定標籤內容；設定 `label` 時亦可由 `aria-label` 覆寫 accessible name。

## Theme

```tsx
import type { Theme } from '@faryne/moe-ui';

const theme = {
  id: 'work-rail', label: 'Work rail',
  components: {
    tabs: {
      layout: 'rail',
      renderLabel: ({ label, count }) => <span>{label} {count}</span>,
    },
  },
} satisfies Theme;
```

```css
[data-moe-owner='work-rail'][data-moe-part='tab'][aria-selected='true'] {
  border: 1px solid var(--moe-accent);
  background: var(--moe-tint);
}
```

Root 上的 `data-layout` 為實際生效的 `horizontal` 或 `vertical`。也可利用 Radix 的 `data-state`、`data-disabled`、`data-orientation` 選擇器客製化。Radix 負責 focus、箭頭鍵及 Home／End 等行為；選中 panel 的 layout、label 與裝飾由 theme 控制。 [Radix Tabs](https://www.radix-ui.com/primitives/docs/components/tabs)

具作品數標籤、垂直 rail 及跨框選中裝飾的實際範例見 [Observatory Stage](../../../site/examples/observatory/stage.tsx) 和 [M2aExamples](../../../site/examples/components/M2aExamples.tsx)。
