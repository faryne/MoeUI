# Next.js App Router 驗證

從 Moe UI 根目錄執行 `npm run pack:lib`，再到本目錄執行 `npm ci`、`npm run build`。
`npm run dev` 可開啟互動驗證。

Server Component 頁面直接渲染 ThemeProvider、Button 並傳入內建 Theme；
Dialog 等 compound API 和事件處理則位於 Client Component 中。
