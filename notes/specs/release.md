# 組建與發佈規格

依 [Issue #4](https://github.com/faryne/MoeUI/issues/4) 及 2026-12-21 已確認的發佈與授權決策整理。實作合併狀態見 [ROADMAP](../ROADMAP.md)。

## 本機開發

根目錄執行：

```sh
npm ci
npm run dev          # 產生 docs 並啟動網站開發環境
npm run build        # TypeScript、示範站、文件
npm run preview      # 開啟 production build
npm run docs:build   # 單獨產生靜態 HTML 文件
npm run build:lib    # library ESM、型別、CSS
npm run pack:lib     # 透過 prepack 組建 npm tarball
npm run verify:public-assets
```

組建後 `git status --porcelain` 應為空。文件與範例原始碼在 `site/`，內部 review 位於 `notes/archive/`，公開網站不部署內部 review 頁面。

## 套件公開契約

- 名稱 `@faryne/moe-ui`。版本基準為 `0.1.0-alpha.0`。
- `module` 與 `exports` 指向未壓縮、以 preserveModules 輸出的 ESM；公開入口與互動元件保留 client directive。
- React、ReactDOM 由消費端提供，Radix 為 runtime dependencies。RJSF 依賴供示範使用。
- `files` 白名單為 dist-lib；`sideEffects` 保留 CSS。
- 公開入口為 `@faryne/moe-ui`、`@faryne/moe-ui/themes`、`@faryne/moe-ui/styles.css`、`@faryne/moe-ui/themes.css` 與 package.json。
- 透過 `npm run pack:lib` 產生 `artifacts/faryne-moe-ui-0.1.0-alpha.0.tgz`，獨立 consumer 透過 file dependency 安裝實際 tarball。兩份 consumer lockfile 不記錄這個本機 tarball 的 `integrity`：雜湊會隨 README、原始碼及作業系統的 gzip 實作改變，寫死後 `npm ci` 會在 CI 失敗。`npm install` 會重新寫入該欄位，提交前請移除。

以 [Vite consumer](../../examples/consumer/) 驗證匯入、Theme、CSS、Bundler／NodeNext 型別及 production build；以 [Next.js consumer](../../examples/consumer/next/) 驗證 Server Component 頁面與 Client Component 互動。額外支援版本依實際驗證結果處理。

## 授權與素材隔離

程式碼與文件採 MIT，角色立繪、作品封面及其他展示圖片保留原權利，詳見 [LICENSE](../../LICENSE)。

內建 Theme 提供樣式與設定。網站使用自己準備的圖片，放在 site 並隨示範網站產出；npm package 僅含程式碼、CSS、型別與必要公開檔案。下載 Theme 範本使用明確檔案白名單，逐檔及 tar.gz 皆只有 TSX、CSS、README、LICENSE。使用者自行提供合法素材。

`verify:public-assets` 檢查 npm pack 檔案清單與兩種 Theme 範本下載格式，須於 CI、Pages 與 release 執行。

## GitHub Actions

| Workflow | 觸發及驗收 |
| --- | --- |
| [CI](../../.github/workflows/ci.yml) | PR、main push、release reuse。TypeScript、build、library、pack、素材檢查、兩個 consumer 及乾淨工作區 |
| [Pages](../../.github/workflows/pages.yml) | main push 或手動觸發，build、素材檢查後 upload-pages-artifact 與 deploy-pages。repo Settings → Pages → Source 選 GitHub Actions |
| [Release](../../.github/workflows/release.yml) | push `v*` tag，先核對 tag 與 package.json version，再使用 CI 同組檢查，透過 GITHUB_TOKEN 與 packages: write 發佈到 npm.pkg.github.com |

套件首次發佈後的安裝方式見 [README](../../README.md)。GitHub Packages 的 scoped registry 為 `https://npm.pkg.github.com`，消費端使用有 `read:packages` 的 classic PAT 和 scope 設定。npmjs 發佈列入後續決策。

帳務及發佈權限由專案擁有者管理；實際發佈前確認 CI 與 Pages 設定，依版本建立 tag。
