# Moe UI M1 spike

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

此頁保留 M1 期間的比較紀錄與試用方式。M2a 採用 Radix Primitives，現行的元件入口及試用方式見 [元件文件](https://faryne.github.io/MoeUI/docs/index.html)。

## 本機試用

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

用 Node.js 22.12+。開啟 [作品清單](http://127.0.0.1:5173/) 後，右上角的「主題」包含 `Slice of life`、`Gothic lolita` 和第三方範例 `Observatory`。「實作路線」可切換 Headless · Radix 與 MUI，也可直接開啟 [MUI + Observatory](http://127.0.0.1:5173/?route=mui&theme=observatory)。

打開任一張作品卡的「編輯」，在「角色立繪」選擇跟隨主題、換成其他角色或不顯示。Dialog 內的「預覽主題」可切換整頁主題，保留尚未儲存的表單資料。清空角色後，表單會撐滿 Dialog。窄版把角色縮到標題旁。

試用資料暫存在頁面記憶體。切換實作路線或重新整理會回到三部範例作品，便於重跑同一組案例。

## 外部 theme

[`examples/observatory`](../../site/examples/observatory/) 自帶 theme 定義、CSS 和角色 WebP。複製這個資料夾，換掉 `id`、`label` 和素材，在應用端載入新的定義並交給 `ThemeProvider`。示範頁在 [`src/main.tsx`](../../site/main.tsx) 註冊可選主題，選單會從註冊項目列出可替換的角色。

- `[data-moe-theme='<id>']` 是主題 CSS 的作用範圍。`--moe-*` tokens 控制排版、色彩、輪廓、陰影、動效及角色欄寬。
- `data-moe-part` 標示可自訂的部位，例如 `button`、`card`、`tab`、`dialog`、`dialog-title`、`dialog-artwork`。按鈕可用 `data-variant`，Tab 選中樣式可用 `aria-selected`，Dialog 版面可用 `data-has-artwork`。
- Dialog 的 `artwork` 省略時採 `theme.dialogArtwork`，傳入素材會覆寫該實例，傳 `null` 會清空並取消預留欄。提供 `alt` 可傳達圖像資訊，省略時作為裝飾。

## 路線與 RJSF 整合

| | Headless · Radix | MUI |
| --- | --- | --- |
| 五個元件 | Radix 處理 Tabs 與 Dialog，Button 和 Card 由 HTML、CSS 組成，TextField 走 RJSF core | MUI 提供 Button、Card、Tabs、Dialog 與欄位，透過 adapter 標記同一組公開部位 |
| 套用 theme | 共用 CSS 與專用部位即可處理五個元件。Dialog Portal 指向 `ThemeProvider` 範圍 | 同一份 theme CSS 能使用。RJSF 內的欄位另外用 MUI `styleOverrides` 接 tokens，下拉選單也要指定 portal 容器 |
| RJSF | `@rjsf/core` 原生欄位直接沿用代表性 schema、驗證與表單流程，依預設欄位標記套樣式 | `@rjsf/mui` 的 TextField 和 Select widgets 直接沿用同一份 schema，保留其 MUI 控制項與 labels |
| 每條路線首次載入的 JS | 約 688 kB，gzip 227 kB | 約 924 kB，gzip 298 kB |

體積加總 `npm run build` 的入口、共用 RJSF 相關 chunk 與該路線的 JS chunk。兩條路線另外共用約 16.5 kB CSS，gzip 4.3 kB，封面與立繪另外載入。比較使用 React 19.3.1、Vite 7.3.8、Radix Dialog 1.3.5／Tabs 1.2.5、MUI 7.3.11、RJSF 6.11.1。React、Vite、Radix、MUI 套件為 MIT，RJSF 為 Apache-2.0。

**建議 M2 採 Headless。** 兩路都可完成原創角色和外部 theme 的需求。Headless 的主題部位直接由專案控制，RJSF 欄位樣式需要的橋接較少，也少約 71 kB gzip。MUI 的優勢是可利用現有 `@rjsf/mui` widgets，若要整合某個既有專案，可帶該專案的 schema 和既有 widgets 再估遷移成本。

## 驗收

- `npm run build` 通過 TypeScript 與 production build。
- Chrome 於 1280px、360px 與 reduced-motion 模式跑兩條路線。驗證搜尋、狀態 Tabs 鍵盤導覽、空清單與清除篩選、既有資料及新增預設值、required 錯誤、下拉選單與儲存。
- Dialog 驗證第一次開啟先聚焦作品名稱，Tab 留在 Dialog，Escape 關閉並回到觸發點。也驗證跟隨主題、換立繪、移除並回收欄寬，切換三個主題時保留輸入及目前焦點。
- 另外從消費端掛載 Observatory，與主頁 theme 同頁並存，確認兩套 CSS 各自生效，外部 theme 的 Dialog portal 也留在自己的範圍。
- 取樣比較主要文字、次要文字、主要按鈕文字、表單邊框與 focus ring 的 token 對比。實際瀏覽器涵蓋 Chrome，Safari、Firefox 和完整 WCAG 稽核留給後續驗收。

## 圖像來源

三張封面與三張角色立繪使用內建 ImageGen，以 [M0 Dialog 草圖](./design/m0/galgame-theme-dialog-artwork.png) 為參考，輸出後分割並壓成 WebP。封面在 [`src/catalog/covers`](../../site/catalog/covers/)，內建角色在 [`src/themes/artwork`](../../site/artwork/)，Observatory 角色隨第三方範例放置。

<details>
<summary>ImageGen prompts</summary>

**封面**

Create one wide asset strip for the exact three fictional Galgame works in the provided UI reference. Output 3 landscape illustrations side by side in exactly three equal-width vertical thirds, each artwork flush to its third with no borders, divider lines or gaps. The entire canvas is filled. The THREE original visual-novel backgrounds in order: warm sunset at a cozy Japanese café from outside, a blue rainy Japanese station and empty train platform at night, and a warmly lit bookshop under a deep violet starry sky. Match the corresponding cover thumbnails in the reference in composition, environment, color, and detailed hand-painted anime background style. The middle station has no people or lettering. Everything is artwork. Do not reproduce the UI, typography, decoration, brands, text or watermarks. Moderate contrast and excellent readability at thumbnail size. Wide image, each third will be cropped independently.

**角色**

Asset sheet on a genuine transparent background for three original adult anime visual novel characters to use as interchangeable Dialog portraits. Wide canvas, exactly three equal vertical columns. Each character is completely inside its own third with generous clearance left and right, same visual scale, similar baseline at the bottom, waist-up through entire head and hair; three separate alpha silhouettes. No backgrounds, typography, shadows outside bodies, captions or UI. First third: match the adult café clerk from left Dialog of the reference, short warm chestnut brown bob, strawberry hair pin, amber eyes, pink gingham apron over cream puff-sleeve blouse, sage green ribbon, cradles a ceramic coffee cup. Second third: match the adult gothic librarian from right Dialog of the reference, long cool silver-lavender hair, quiet smile, dark violet gothic lolita outfit, silver rose hair clip, dark berry ribbon, holds a little black book. Third third: new adult midnight observatory curator, dark teal bob haircut, golden star barrette, midnight indigo fitted vintage jacket with pale gold astral embroidery, small brass telescope held at waist, warm confident smile. All are distinctly different. Each is angled a little toward the left, same crisp polished modern Japanese Galgame line art with balanced light cel shading and strong contrast at small sizes. Genuine alpha, no white fill. Entire hair silhouette inside frame.

</details>
