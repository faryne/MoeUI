# Moe UI

Moe UI 是以 React、Radix Primitives 與 TypeScript 實作的可自訂 UI 元件庫，支援第三方 Theme 和共通 IllustSlot 插圖插槽。
目前版本為 `0.1.0-alpha.0`，共 31 個元件家族。

[元件文件](https://faryne.github.io/MoeUI/docs/) · [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html) · [示範站](https://faryne.github.io/MoeUI/)

## 元件

每個元件頁面包含使用方式、可操作範例與原始碼、屬性表、相關型別及樣式擴充方式。

| 分類 | 元件 |
| --- | --- |
| 基礎 | [Button](https://faryne.github.io/MoeUI/docs/button.html)、[IconButton](https://faryne.github.io/MoeUI/docs/icon-button.html)、[Card](https://faryne.github.io/MoeUI/docs/card.html)、[Tabs](https://faryne.github.io/MoeUI/docs/tabs.html)、[Dialog](https://faryne.github.io/MoeUI/docs/dialog.html) |
| 表單 | [Field](https://faryne.github.io/MoeUI/docs/field.html)、[Input](https://faryne.github.io/MoeUI/docs/input.html)、[Textarea](https://faryne.github.io/MoeUI/docs/textarea.html)、[Select](https://faryne.github.io/MoeUI/docs/select.html)、[Checkbox](https://faryne.github.io/MoeUI/docs/checkbox.html)、[Switch](https://faryne.github.io/MoeUI/docs/switch.html) |
| 回饋 | [Alert](https://faryne.github.io/MoeUI/docs/alert.html)、[Badge](https://faryne.github.io/MoeUI/docs/badge.html)、[EmptyState](https://faryne.github.io/MoeUI/docs/empty-state.html)、[Loading](https://faryne.github.io/MoeUI/docs/loading.html)、[Progress](https://faryne.github.io/MoeUI/docs/progress.html)、[Skeleton](https://faryne.github.io/MoeUI/docs/skeleton.html)、[Toast](https://faryne.github.io/MoeUI/docs/toast.html) |
| 導覽與標記 | [Avatar](https://faryne.github.io/MoeUI/docs/avatar.html)、[BottomNavigation](https://faryne.github.io/MoeUI/docs/bottom-navigation.html)、[Breadcrumbs](https://faryne.github.io/MoeUI/docs/breadcrumbs.html)、[Chip](https://faryne.github.io/MoeUI/docs/chip.html)、[DropdownMenu](https://faryne.github.io/MoeUI/docs/dropdown-menu.html)、[Link](https://faryne.github.io/MoeUI/docs/link.html)、[Pagination](https://faryne.github.io/MoeUI/docs/pagination.html)、[Popover](https://faryne.github.io/MoeUI/docs/popover.html)、[Tooltip](https://faryne.github.io/MoeUI/docs/tooltip.html) |
| 排版 | [Container](https://faryne.github.io/MoeUI/docs/container.html)、[Grid](https://faryne.github.io/MoeUI/docs/grid.html)、[List](https://faryne.github.io/MoeUI/docs/list.html)、[Stack](https://faryne.github.io/MoeUI/docs/stack.html) |

另見 [快速開始](https://faryne.github.io/MoeUI/docs/getting-started.html)、[Theme 與 CSS tokens](https://faryne.github.io/MoeUI/docs/theme.html)、[型別說明](https://faryne.github.io/MoeUI/docs/types.html)，以及 [IllustSlot 呈現方式](https://faryne.github.io/MoeUI/docs/card.html#IllustSlotGallery)。

## 安裝與使用

發佈至 GitHub Packages 後，請在 React 19 專案的 `.npmrc` 設定：

```ini
@faryne:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

在環境中提供有 `read:packages` 權限的 GitHub classic PAT（包含公開套件），再安裝：

```sh
npm install @faryne/moe-ui
```

```tsx
import { Button, ThemeProvider } from '@faryne/moe-ui';
import { sliceOfLife } from '@faryne/moe-ui/themes';
import '@faryne/moe-ui/styles.css';
import '@faryne/moe-ui/themes.css';

export default function App() {
  return <ThemeProvider theme={sliceOfLife}>
    <Button variant="primary">收藏作品</Button>
  </ThemeProvider>;
}
```

## 本機開發

需要 Node.js 22（與 CI 相同）。

```sh
npm ci
npm run dev        # 產生 docs/ 並啟動示範站開發環境
npm run build      # 型別檢查，產生示範站與元件文件
npm run preview    # 預覽 dist/，元件文件位於 /docs/index.html
```

本機套件可使用 `npm run pack:lib` 建立 tarball，再依 [consumer](./examples/consumer/) 說明驗證。

### 產生元件說明網站

```sh
npm run docs:build
```

產出的 `docs/` 是純靜態網站，可直接用瀏覽器開啟 `docs/index.html`，不需啟動伺服器。`npm run build` 會另外將同一份文件放入 `dist/docs/`，與示範站一起部署。

`docs/` 與 `dist/` 都是組建產物，不納入版本控制。修改文件請編輯 [site/documentation](./site/documentation/)：

- `content.ts` — 各元件的說明、屬性表與範例清單。
- `examples/` — 可操作範例，頁面上的 TSX 原始碼由此擷取。
- `author-guide.ts` — Theme 作者指南。

### 目錄

- `src/` — 元件庫與內建 Theme。
- `site/` — 示範站、文件原始碼與展示範例。
- [examples/consumer](./examples/consumer/) — 獨立 React 消費端。
- [examples/theme-template](./examples/theme-template/) — 第三方 Theme 範本。
- [開發規格與工作紀錄](./notes/README.md) — 架構、元件、IllustSlot、發佈流程及里程碑。

## 授權

程式碼與文件採 [MIT](./LICENSE) 授權。角色立繪、作品封面及其他展示圖片保留原權利，不包含在 MIT 授權範圍內。內建 Theme 與下載範本均可在沒有角色圖片的情況下使用；可從自己的專案傳入 illustSlot 圖片。

## 發佈

- **網站**：推送至 `main` 或手動執行 [Pages workflow](./.github/workflows/pages.yml) 時，組建 `dist/` 並部署至 GitHub Pages。首次使用前，需在 repo Settings → Pages 將 Source 設為 GitHub Actions。
- **套件**：建立與 package.json version 一致的 `v*` tag 時，[release workflow](./.github/workflows/release.yml) 驗證套件並發佈至 GitHub Packages。
