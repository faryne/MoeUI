# 架構與 Theme

## 已確認的架構決策

| 決策 | 規格 |
| --- | --- |
| 元件實作 | React 19、TypeScript、HTML 語意與 Radix Primitives。M1 兩輪 spike 選定此路線，保留實際使用端的 adapter 空間。 |
| 視覺層 | CSS custom properties、CSS layers、Theme 預設、公開 parts、可選裝飾及 IllustSlot。 |
| Theme | `Theme`、`ThemeProvider`、`ComponentThemeMap` 為內建與第三方作者共用契約。 |
| 文件 | 靜態 HTML、型別資料及實際可操作的 React 範例，來源與 build 輸出分離。 |
| 套件 | `@faryne/moe-ui`，ESM 與 TypeScript declarations，逐模組輸出及 client boundary。 |

[M1 選型與客製化紀錄](../archive/M1_ADVANCED_SPIKE.md) · [M1 相容性 spike](../archive/M1_SPIKE.md)

## Repo 結構

| 位置 | 職責 |
| --- | --- |
| [src/moe](../../src/moe/) | 元件、公開 API、Theme context、CSS 與共用排版／插圖機制 |
| [src/themes](../../src/themes/) | 內建 Theme 定義與 CSS |
| [site](../../site/) | 作品清單、展示 Theme、文件來源與網站專用素材 |
| [examples/consumer](../../examples/consumer/) | 獨立 Vite consumer，內含 Next.js App Router 驗證 |
| [examples/theme-template](../../examples/theme-template/) | 第三方 Theme 可下載範本 |
| [scripts](../../scripts/) | 文件產生、library 輸出整理及發佈檔案檢查 |
| [notes](../README.md) | 開發規格、工作進度與歷史資料 |
| `docs/`、`dist/`、`dist-lib/`、`artifacts/` | Git 忽略的組建產物 |

## Theme 契約

以 [theme.tsx](../../src/moe/theme.tsx) 為準。

- `Theme.id` 用於 CSS scope，`label` 為顯示名稱，`tokens` 是 `--moe-*` 命名的 CSS custom properties，`components` 提供可選的 typed `ComponentThemeMap`。
- `ThemeProvider` 預設使用 Base。surface 模式提供區塊樣式及圖層，embedded 模式適用於現有網站並停用 Provider 層插圖。
- Provider 保留 children 的直接 DOM 關係及 React state。插圖新增、移除與 Theme 切換須維持輸入、焦點、原生排版與 portal 行為。
- 元件採最近 Provider 的設定。Dialog、Select、Toast、Popover 等浮層使用該 Provider 的 portal 容器及樣式作用範圍。
- 公開 CSS 標記為 `data-moe-theme`、`data-moe-owner`、`data-moe-part`，互動狀態使用 Radix／HTML 語意。元件樣式以公開部位和 tokens 為契約。
- Theme 預設由元件在執行時讀取，實例可覆寫；允許明確清除的插圖及裝飾以 `null` 表示。
- decoration 為視覺裝飾層，指標事件穿透。Theme 可設定 `--moe-decoration-overflow: clip` 控制跨界顯示，預設允許溢出。
- 所有 Theme 皆能在沒有插圖的情況下正常使用。網站在內建 Theme 的定義外加上自己持有權利的展示圖片。

## 第三方擴充

第三方 Theme 使用相同的公開 API、自有 CSS 和素材。以 TypeScript module augmentation 擴充 `ComponentThemeMap`，使用 `useMoeTheme` 讀取設定、`useMoePart` 定義公開樣式部位。自訂元件須保留原生語意、事件、focus 路徑、disabled 狀態及合理的 fallback。

參考 [元件擴充規格](components.md)、[Starlight 範本](../../examples/theme-template/) 與 [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html)。圖像呈現與覆寫規則見 [IllustSlot 規格](illust-slot.md)。

## Server／Client 邊界

公開 library 入口與互動元件以 `"use client"` 標示。內建 Theme 是可序列化的設定資料，可從 Server Component 引入後傳給 ThemeProvider。複合元件的靜態成員（如 Dialog.Root）及事件處理在 Client Component 使用。以 [Next consumer](../../examples/consumer/next/) 檢查此契約。

套件匯出與 CI／CD 見 [組建與發佈](release.md)。
