# Card

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

使用語意化 article 容器，透過可組合的區塊、可選裝飾與角色素材呈現資料。標題的 heading level 由呼叫端按頁面語意決定。

## 用法

```tsx
import { Button, Card, ThemeProvider } from '@faryne/moe-ui';

<ThemeProvider>
  <Card artwork={{ src: '/assets/guide.webp', alt: '作品收藏的向導' }}>
    <Card.Cover><img src="/assets/cafe.webp" alt="" /></Card.Cover>
    <Card.Header><h2>放學後的咖啡香</h2></Card.Header>
    <Card.Body>日常作品</Card.Body>
    <Card.Footer>
      <Card.Actions><Button variant="quiet">檢視</Button></Card.Actions>
    </Card.Footer>
  </Card>
</ThemeProvider>
```

每個區塊皆可選用，排列由呼叫端決定。Card 也可單純包住 children。

## Props 與部位

| 元件／Prop | 說明 |
| --- | --- |
| `Card` | 接受原生 article props 與 ref，部位 `card` |
| `Card.Header` | `card-header`，標題及上方內容 |
| `Card.Cover` | `card-cover`，基礎裁切與封面輪廓 |
| `Card.Body` | `card-body`，詳細資料 |
| `Card.Footer` | `card-footer`，底部內容 |
| `Card.Actions` | `card-actions`，操作列，可換行 |
| `decoration` | `card-decoration`，theme 或實例的 inert 裝飾插槽 |
| `artwork` | `card-artwork`，`Artwork` 物件或 `null`，可用於角色圖；root 帶 `data-has-artwork` |

子區塊接收 div 的原生 props、className、style 及 ref。兩個插槽省略時採 `theme.components.card` 的預設，指定 `null` 可清空。

```tsx
<Card artwork={null} decoration={null}>
  <Card.Body>清空選用的角色及裝飾插槽。</Card.Body>
</Card>
```

## 多層主題外框

Theme 可以提供 `components.card.decoration`，其中放入多個自訂裝飾節點，再以 CSS 定位在 Card 外框。基礎樣式保留可辨識的內容及操作區，裝飾層為 inert 且不接收 pointer events。

```css
[data-moe-owner='magical'][data-moe-part='card'] {
  border: 3px double var(--moe-border);
  border-radius: 2rem .25rem;
}

[data-moe-owner='magical'][data-moe-part='card-cover'] {
  border-radius: 1rem .1rem;
}
```

實際的角色及清空插槽範例見 [M2aExamples](../../../site/examples/components/M2aExamples.tsx)。
