# Moe UI

Moe UI 是以 React、Radix Primitives 與 TypeScript 實作的可自訂 UI 元件庫，支援第三方 Theme 和共通 IllustSlot 插圖插槽。

[元件文件](https://faryne.github.io/MoeUI/docs/) · [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html) · [示範站](https://faryne.github.io/MoeUI/)

## 安裝與使用

目前可從原始碼建立套件，並在獨立 React 19 專案安裝。

```sh
npm ci
npm run pack:lib
```

在 React 專案內使用 npm 安裝產生的 `artifacts/moe-ui-0.1.0-alpha.0.tgz`。

```tsx
import { Button, ThemeProvider } from 'moe-ui';
import { sliceOfLife } from 'moe-ui/themes';
import 'moe-ui/styles.css';
import 'moe-ui/themes.css';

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

靜態文件產生於 `docs/`，整合示範站產生於 `dist/`（包含 `dist/docs/`）。

- `src/` — 元件庫與內建 Theme。
- `site/` — 示範站、文件原始碼與展示範例。
- [examples/consumer](./examples/consumer/) — 獨立 React 消費端。
- [examples/theme-template](./examples/theme-template/) — 第三方 Theme 範本。

## 授權

程式碼與文件採 [MIT](./LICENSE) 授權。角色立繪、作品封面及其他展示圖片保留原權利，不包含在 MIT 授權範圍內。
