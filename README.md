# Moe UI

Moe UI 是以 React、Radix Primitives 與 TypeScript 實作的可自訂 UI 元件庫，支援第三方 Theme 和共通 IllustSlot 插圖插槽。

[元件文件](https://faryne.github.io/MoeUI/docs/) · [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html) · [示範站](https://faryne.github.io/MoeUI/)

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

```sh
npm ci
npm run dev
npm run build
npm run preview
```

本機套件可使用 `npm run pack:lib` 建立 tarball，再依 [consumer](./examples/consumer/) 說明驗證。

靜態文件產生於 `docs/`，整合示範站產生於 `dist/`（包含 `dist/docs/`）。

- `src/` — 元件庫與內建 Theme。
- `site/` — 示範站、文件原始碼與展示範例。
- [examples/consumer](./examples/consumer/) — 獨立 React 消費端。
- [examples/theme-template](./examples/theme-template/) — 第三方 Theme 範本。
- [開發規格與工作紀錄](./notes/README.md) — 架構、元件、IllustSlot、發佈流程及里程碑。

## 授權

程式碼與文件採 [MIT](./LICENSE) 授權。角色立繪、作品封面及其他展示圖片保留原權利，不包含在 MIT 授權範圍內。內建 Theme 與下載範本均可在沒有角色圖片的情況下使用；可從自己的專案傳入 illustSlot 圖片。

## 發佈

以 GitHub Actions 部署 `dist/` 至 GitHub Pages（repo Settings → Pages 的 Source 選擇 GitHub Actions）。建立與 package.json version 一致的 `v*` tag 時，release workflow 驗證套件並發佈至 GitHub Packages。
