# Moe UI — 產品規劃草案 v0.1

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

狀態：提案，待產品擁有者確認。Moe UI 為暫定代號，尚未確認套件名稱及商標。
日期：2026-12-17

## 產品願景

讓 Web 應用不必穿著西裝打領帶。將日系廢萌動畫、美少女遊戲、女僕與哥德蘿莉等視覺文化，重新詮釋為原創、可重用且能滿足實務需求的 Web Design System。

**功能上極度正經，視覺上極度不正經。**

目標不是建立另一個通用 CSS 引擎或複製既有遊戲，而是讓開發者可以快速做出有辨識度、可操作、可維護的萌系網站。第一個使用者就是作者自己；先服務現有 side projects（例如 galgame.tv、neko.maid.tw），再決定是否開源、發布套件或進一步產品化。

## 產品邊界

- 類型：主題化的前端 UI 元件庫、設計規範、元件展示站。
- 主要對象：熟悉 React 的獨立開發者、ACG 社群網站作者、有意做出非企業化介面的開發者。
- 核心價值：更換主題不只改顏色，也能改造輪廓、裝飾、字體配置、動效和角色表達，且不改變操作語意。
- 不做：自研 CSS 框架、表單引擎、完整網站建置器、遊戲引擎、後端、MCP、AI 整合、商業化機制；不重製現有作品的專有素材或介面。
- 所有插畫與圖示使用原創、自己擁有權利或明確授權的素材。核心元件不依賴特定 IP。

## 首要決策：到底萌在哪裡？

| 主題（暫定） | 設計方向 |
|---|---|
| slice-of-life | 奶油底色、清爽粉彩、手繪感、文具與日常小物 |
| maid-cafe | 茶點、蕾絲節奏、蝴蝶結、奶油白與莓果色 |
| gothic-lolita | 黑紫色、銀飾、玫瑰、對稱幾何裝飾 |
| magical-girl | 寶石、星星、柔和光澤、輕量動效 |
| academy | 紙張、標籤、學園色、筆記本 |
| cyber-idol | 霓虹、高對比、科技介面 |

v0.1 僅做 slice-of-life 與 gothic-lolita 兩種差異足夠大的主題來驗證抽象層，之後按需求擴充。這是建議而非硬性決策。可用 galgame.tv 內容展示與一個正經的資料管理示範驗證風格，而非直接修改正式網站。

## 技術方案（待確認）

優先 React + TypeScript，利用既有元件行為基礎，避免做出難維護的完整框架。

A. 以 Headless primitives（例如 Radix UI）搭配 Tailwind/CSS variables，控制視覺結構與主題，適合高度差異的主題及獨立產品。
B. 以 MUI 為基礎做 theme、樣式 override、少數原創複合元件，適合現有 React/MUI/RJSF 專案漸進導入。

先做對照 spike：同一份小型頁面，分別驗證帶裝飾的 Button、Card、Dialog、TextField、Tabs 能否切換兩個主題。評估改造成本、RJSF 相容性、可及性、CSS/JS 體積與 API 穩定性，再擇一。不要同時建立兩套長期維護的架構。正式選定前確認當下的相依套件版本、授權與瀏覽器支援。

三層拆分：
1. Tokens：semantic colors、typography、spacing、shape、shadow、motion、focus、decoration。
2. Primitives/Components：行為、狀態及可及性不隨主題變動。
3. Theme/Assets：視覺變化透過 CSS custom properties、明確的樣式層及可選裝飾插槽，不在各元件散布主題判斷。

裝飾與內容分離；裝飾不得攔截指標事件或遮蓋內容。支援中日英文字排版及 reduced-motion。

## MVP

1. Design tokens + ThemeProvider + theme switcher。
2. 基礎元件：Button、IconButton、Input、Textarea、Field、Select、Checkbox、Switch、Badge、Card、Tabs。排版與展示元件包含 Container、Stack、Grid / Grid.Item、List / ListItem。
3. 狀態元件：Dialog、Toast/Alert、Loading、EmptyState。
4. Showcase：元件狀態展示（default/hover/focus/disabled/error/loading）、主題切換、桌面及手機佈局、可複製使用範例。
5. 一個真實使用情境：Galgame 作品清單或通用管理頁面（篩選、資料清單、編輯對話框、空白/錯誤狀態）。
6. Mascot system 先做可選的原創角色插槽，之後才考慮事件與表情系統；不做 Live2D、對話 AI 或常駐角色框架。

## 驗收

- 同一套元件 API 在至少兩個主題下有足夠清晰的辨識度，且內容/功能一致。
- 主要互動可用鍵盤完成，焦點清楚；Dialog 的焦點管理正確。依 WCAG AA 檢查文字對比及狀態提示。
- 支援手機與桌面；長中文、日文、英文、錯誤訊息不破版；裝飾不遮住表單與控制項。
- reduced-motion 下仍保留功能，非必要動畫可停用。
- 以原創素材建構完整示範，沒有外部角色圖仍可使用。
- 提供可重複測試、明確的元件介面及安裝方式。初期不設未經測量的體積/效能數字目標。

## 開發里程碑

- M0 設計探索：定義兩種主題、視覺參考板和 tokens 草圖。
- M1 技術 spike：比較兩條技術路線，用五個元件驗證同 API 跨主題。
- M2 MVP：完成基礎、回饋、排版與清單元件，以及可及性與驗收。
- M3 示範站：元件 gallery 與真實使用情境，實機與響應式驗證。
- M4 試用：挑一個現有 side project 在非正式分支導入，整理缺口；再決定是否打包及開源。

不在 M0/M1 就建立 monorepo、發布 npm、接入 MCP、或大規模預建所有主題。用最少工程工作確認獨特視覺語言與實用性。

## Codex 下一步任務（規劃模式）

讀取本文件，將其視為待確認的初始需求，不直接寫產品程式。
1. 確認專案目錄與是否有既有 Git repo；不要修改正式 side projects。
2. 與產品擁有者討論產品名稱、首位使用者、主題優先順序、與 MUI/RJSF 的相容性需求，以及是否要日後作為 npm 套件。
3. 整理架構決策記錄、視覺設計準則、MVP component matrix 與明確驗收測試。
4. 提出低成本 prototype 探索計畫，讓擁有者確認後才初始化實作。

重要決策：以作者使用情境與設計辨識度為首要，先確定產品有自己的美學，再擴充工程能力。
