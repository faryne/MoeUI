# Moe UI 獨立 React 驗證專案

使用安裝自本機 tarball 的 `moe-ui`，包含 20 個元件家族、內建 Theme、消費端自訂 Theme、獨立角色素材與 `ComponentThemeMap` 擴充範例。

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

`package.json` 指向 `../../artifacts/moe-ui-0.1.0-alpha.0.tgz`。若修改套件後重新打包相同版本，在此專案重新執行 `npm install ../../artifacts/moe-ui-0.1.0-alpha.0.tgz` 更新安裝內容及 lockfile。

入口只匯入 `moe-ui`、`moe-ui/themes`、套件公開的 CSS 與圖片素材。Vite 設定沒有 alias，`theme.tsx` 和 `theme.css` 位於消費端。
