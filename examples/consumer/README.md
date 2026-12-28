# Moe UI 獨立 React 驗證專案

使用安裝自本機 tarball 的 `@faryne/moe-ui`，包含 20 個元件家族、內建 Theme、消費端自訂 Theme、 `ComponentThemeMap` 擴充範例。此專案不依賴角色圖片。

## 在本機執行

於 Moe UI 專案根目錄建立套件。

```sh
npm run pack:lib
```

切換至消費端專案後安裝與執行。

```sh
cd examples/consumer
npm ci
npm run dev
npm run build
```

`package.json` 指向 `../../artifacts/faryne-moe-ui-0.1.0-alpha.0.tgz`。若修改套件後重新打包相同版本，在此專案重新執行 `npm install ../../artifacts/faryne-moe-ui-0.1.0-alpha.0.tgz` 更新安裝內容及 lockfile，並在提交前移除 lockfile 中該 tarball 的 `integrity`（原因見 [組建與發佈規格](../../notes/specs/release.md)）。

入口只匯入 `@faryne/moe-ui`、`@faryne/moe-ui/themes`、套件公開的 CSS。Vite 設定沒有 alias，`theme.tsx` 和 `theme.css` 位於消費端。

Next.js App Router 的最小驗證位於 [next](./next/)。
