# Moe UI 元件文件

> 歷史 API 文件：M2 期間的介面紀錄。現行元件介面見 [元件規格](../../specs/components.md) 與 [正式文件](https://faryne.github.io/MoeUI/docs/)。

M2a · React 19 + TypeScript + Radix Primitives。

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

[作品清單](http://127.0.0.1:5173/) · [可操作的元件範例](http://127.0.0.1:5173/?view=components) · [進階主題的元件範例](http://127.0.0.1:5173/?view=components&theme=observatory-stage)

`@faryne/moe-ui` 是目前工作區設定的 TypeScript 與 Vite import alias，入口為 `src/moe/index.ts`。內建 theme 從 `@faryne/moe-ui/themes` 匯入。直接匯入 core 即載入共用 CSS。

```tsx
import { ThemeProvider, Button } from '@faryne/moe-ui';
import { sliceOfLife } from '@faryne/moe-ui/themes';

export function App() {
  return (
    <ThemeProvider theme={sliceOfLife}>
      <Button variant="primary" onClick={() => console.log('save')}>儲存</Button>
    </ThemeProvider>
  );
}
```

## 元件與主題

| 文件 | 內容 |
| --- | --- |
| [Theme](./theme.md) | ThemeProvider、tokens、元件設定、擴充型別及 portal |
| [Button](./button.md) | 操作按鈕、尺寸、狀態、圖示及裝飾 |
| [IconButton](./icon-button.md) | 圖示按鈕、accessible name、toggle 及 loading |
| [Card](./card.md) | Header、Cover、Body、Footer、Actions、裝飾及角色圖 |
| [Tabs](./tabs.md) | Controlled／uncontrolled、水平／垂直導覽及標籤 renderer |
| [Dialog](./dialog.md) | Modal、焦點、內容與角色插槽、theme portal |

所有元件都可在同一個 ThemeProvider 裡組合，並接受適用的 HTML 或 Radix props。若要在應用端自訂元件，使用 `useMoePart()` 標記公開部位，可讓內建與外部 theme 透過相同選擇器存取。

## 可執行範例

- [M2aExamples.tsx](../../../site/examples/components/M2aExamples.tsx) — 以上五個元件的整合示範，由本機元件範例頁直接執行。
- [ThemeExtension.tsx](../../../site/examples/components/ThemeExtension.tsx) — 用 module augmentation 增加自訂作品卡設定，示範巢狀 theme 與 Dialog portal。
- [進階外部主題](../../../site/examples/observatory/stage.tsx) — 異形按鈕、多層卡片裝飾、垂直 Tabs 與跨框角色 Dialog。

範例與應用程式均納入 `npm run build` 的 TypeScript 檢查。元件庫 core 位於 `src/moe/`，作品清單的 RJSF schema 與資料操作位於 `src/catalog/`。目前為工作區內的 source library，套件封裝與公開名稱在後續里程碑確認。

## M2a 驗收結果

2026-12-18 已通過 TypeScript 及 production build。使用 Chrome 在桌面與 360px 寬度驗證 Button、IconButton、Card 插槽、Tabs 鍵盤及響應式方向、Dialog controlled／uncontrolled、Escape 與關閉後回焦點、角色替換及移除、切換 theme 保留輸入，並驗證自訂元件型別、巢狀 theme 的 tokens／樣式與 portal 範圍。原作品清單的篩選、RJSF 表單驗證與新增／編輯流程也已回歸通過。
