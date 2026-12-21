# Button

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

原生 HTML `button` 的封裝。可在一般表單、Card 或 Radix 的 `asChild` Trigger／Close 中使用。

## 用法

```tsx
import { Button, ThemeProvider } from '@faryne/moe-ui';

<ThemeProvider>
  <Button variant="primary" leading="＋" onClick={() => console.log('add')}>新增作品</Button>
  <Button variant="secondary">取消</Button>
  <Button variant="quiet" size="sm">檢視</Button>
  <Button variant="destructive">刪除</Button>
  <Button type="submit" loading>儲存中</Button>
  <Button disabled>暫時無法使用</Button>
</ThemeProvider>
```

## Props

| Prop | 型別 | 預設與說明 |
| --- | --- | --- |
| `variant` | `primary`、`secondary`、`quiet`、`destructive` | `secondary` |
| `size` | `sm`、`md`、`lg` | `md` |
| `loading` | boolean | `false`；顯示 spinner，使用 `aria-busy` 與 native disabled 阻止重複操作 |
| `leading`、`trailing` | ReactNode | 文字前後的視覺 accessory；設為 `leading` 的圖示在 loading 時由 spinner 取代 |
| `decoration` | ReactNode | 省略時採 `theme.components.button.decoration`；`null` 清空裝飾 |
| `type` | HTML button type | `button`，表單提交明確指定 `submit` |

其餘 native button props、`disabled`、`aria-*`、`onClick`、`className`、`style`、ref 皆可使用。Accessible name 來自按鈕文字或適用的 aria-label。前後 accessory 為視覺元素。

## Theme 部位與狀態

| `data-moe-part` | 說明 |
| --- | --- |
| `button` | Root，另有 `data-variant`、`data-size`、`data-loading` |
| `button-content` | 按鈕內容 |
| `button-leading`、`button-trailing` | 前後 accessory |
| `button-spinner` | Loading indicator |
| `button-decoration` | Theme 或實例的裝飾插槽，為 inert 視覺層 |

以 `:hover`、`:focus-visible`、`:disabled`、`[data-loading='true']` 標記互動狀態。以下讓某個 theme 的主要按鈕有獨特輪廓。

```css
[data-moe-owner='magical'][data-moe-part='button'][data-variant='primary'] {
  border-radius: 2rem 0 2rem 0;
  border: 2px solid var(--moe-accent);
}
```

異形按鈕可讓裝飾層使用 clip-path，保留 root 的鍵盤焦點顯示與 hit area。實際範例見 [M2aExamples](../../../site/examples/components/M2aExamples.tsx) 與 [Observatory Stage](../../../site/examples/observatory/stage.tsx)。
