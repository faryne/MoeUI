# Moe UI 首版工作規劃

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

2026-12-17 · 討論稿 · 依 [產品規劃草案](./MOE_UI_PRODUCT_BRIEF.md) 整理

M0 已確認視覺方向，M1 已用可操作的作品清單比較兩條實作路線。2026-12-18 確認採用 React + Radix Primitives + TypeScript。M2a–M2d 已完成 theme 基礎與全部 20 個元件家族，現行公開介面見 [元件文件](https://faryne.github.io/MoeUI/docs/index.html)。M2d 依 [M2 元件與擴充規劃](./MOE_UI_COMPONENT_PLAN.md) 完成排版與清單元件。M3 已完成套件化、文件與驗收，M4 以 galgame.tv 實際導入，M5a 已完成第一批 API 改善，M5b 已新增 Link、Pagination、Avatar、Chip，M5c 完成導覽與選單元件，M5d 完成回饋元件的第一輪改善。

## 產品決策

| 項目 | 草案建議 | 何時確認 |
| --- | --- | --- |
| 名稱 | 沿用 Moe UI 作為工作代號 | 決定對外發布時再確認正式名稱與套件名稱 |
| 首位使用者 | Faryne。以 galgame.tv 類型的作品清單做獨立示範，用篩選與編輯流程測試實務操作 | M0 確認是否有更急著套用的 side project |
| 首對主題 | `slice-of-life` + `gothic-lolita`。用同一份內容看出輪廓、裝飾、字體配置與動效的差異 | M0 用同畫面並排確認 |
| 行為基礎 | React + Radix Primitives + TypeScript，搭配 HTML、CSS、CSS custom properties | 2026-12-18 已確認，作為 M2 基礎 |
| MUI / RJSF | M1 已完成比較。RJSF 的個別專案整合留待實際導入時評估 | 2026-12-17 已確認相容性列為成本比較項目 |
| 第三方 theme | v0.1 先驗證 React 開發者能用公開介面在自己的專案定義、載入和分享 theme | M1 驗證載入與造型能力，M3 提供可複製的作者範例 |
| npm | 先把公開元件 API 和 theme 載入方式寫成可複用範例 | M4 試用後決定是否發布 npm 與開源 |

## 架構決策記錄草案

**ADR-001 · 元件行為基礎 · 已決策（2026-12-18）。** 正式採用 React + TypeScript + Radix Primitives，原生 HTML 元素處理 Button、Input 等常規控制項，CSS custom properties 與可公開的元件部位控制樣式。M1 兩輪 spike 均完成需求，Radix 路線需要的 adapter 與複合元件容器覆寫較少。MUI 比較證據見 M1 紀錄，RJSF 依實際專案需求規劃 adapter。

| 決策證據 | 記錄方式 |
| --- | --- |
| 主題可塑性 | 逐項記錄哪些視覺差異可從共用 tokens、theme overrides 或裝飾插槽完成，哪些需要修改元件結構 |
| 元件 API 與維護 | 切主題時檢查呼叫端、表單狀態與可及性語意。記錄跨元件的重複設定，以及對 library 內部 selector 或 DOM 形狀的依賴 |
| RJSF 整合 | 兩條路線各用同一份代表性 schema 跑預設值、required、錯誤訊息和 submit。記錄現有 widgets/templates 的可重用程度與 adapter 成本。MUI 基底用同一欄表單驗證現有整合的保留程度 |
| 依賴與體積 | 正式選型前核對候選版本、授權、peer dependencies 與瀏覽器支援。以相同 build 設定記錄 production JS/CSS 體積，當作比較基線 |

上述比較已由 [M1](./M1_SPIKE.md) 與 [進階客製化 spike](./M1_ADVANCED_SPIKE.md) 完成。後續元件以選定路線實作，實作階段依實際引入的 Radix primitives 核對版本及支援範圍。

**ADR-002 · 主題介面 · M2a 已實作。** 內建和第三方 theme 共用同一份定義方式。主題作者可延伸既有 theme，或從基本樣式開始建立自己的 theme，將定義、CSS 和素材放在消費端專案，由 `ThemeProvider` 載入。正式介面使用 `Theme.components` 的 typed `ComponentThemeMap` 與 CSS tokens。`useMoePart` 標記 `data-moe-owner`，可依最近 provider 的 theme 存取元件部位，已驗證巢狀主題與自訂元件的型別擴充。

| 可調整的介面 | 第三方 theme 可做的事 |
| --- | --- |
| Semantic tokens | 定義整體字體與排版、色彩、間距、輪廓、陰影、focus 和 motion。未定義的值沿用所選基底 |
| 元件公開部位與狀態 | 用文件列出的部位與狀態選擇器自訂一個元件，例如修改 Button 的邊框形狀，以及 Dialog 標題、面板、裝飾位置。樣式以 theme 作用範圍為準，包含經過 portal 的 Dialog |
| 裝飾與角色素材 | 自帶圖像，設定個別元件的預設裝飾與角色呈現，例如 Dialog 使用角色立繪並設定其位置、大小及窄版配置 |

元件保有 DOM 語意、互動狀態、焦點管理和表單操作。內建主題也要使用與第三方相同的公開部位、狀態和插槽。M1 以獨立的 theme 定義、CSS 與資產資料夾驗證作者工作流程，M3 再整理成可複製的範例與文件。先從程式碼載入與分享方式開始，視覺編輯器和 theme 市集留作後續產品決策。

**ADR-003 · 元件角色插槽 · M2a 已實作。** Dialog 與 Card 已公開可選的 `characterArt` 插槽。應用端可以替單一實例指定或清空角色圖，theme 可以提供預設圖和呈現樣式。優先順序為實例設定（包括明確清空）、theme 預設，最後為空。內容、標題、關閉鍵和表單操作都由 Dialog 自己維持，後續延伸到 EmptyState 等元件。

Dialog 的第一個驗證版型用桌面右側立繪，窄版可縮成標題旁的小圖，純裝飾圖也可隱藏。角色圖避免覆蓋輸入、關閉鍵、內容捲動區和 focus ring，純裝飾圖不接收 pointer 或 keyboard focus。具資訊意義的圖像可提供替代文字，窄版以圖像縮小或保留等價文字處理。插槽為空時，原本分給圖像的空間回到內容區。

## 視覺設計準則

[M0 雙主題視覺草圖](./design/m0/galgame-theme-comparison.png)以同一組虛構作品、相同清單結構與編輯 Dialog 並排呈現兩種主題。[Dialog 角色立繪版](./design/m0/galgame-theme-dialog-artwork.png)展示左側表單與右側角色同框的版型。

- `slice-of-life` 用奶油底色、圓角、粉彩與紙張或手帳標籤。`gothic-lolita` 用黑紫色、切角或對稱外框、細銀飾和玫瑰線條。原創裝飾先集中在 Card 和 Dialog，讓表單維持清楚的閱讀及操作順序。
- 兩張對照稿用完全相同的資料與元件。輪廓、裝飾語彙、字體層級和互動回饋要能看出差異。檢視時也拿掉角色與主要配色，確認光靠輪廓和裝飾就有辨識度。
- 中、日、英各放一組長標題和表單訊息。指定各語言可用的字體 fallback，確認文字換行、內容密度及控制項留白。裝飾避開 hit area 與 focus ring，純裝飾資產跳過輔助科技。
- 動效主題可改 duration、easing 和進出場樣式。在 `prefers-reduced-motion: reduce` 下，狀態變化仍清楚可見。角色與主題視覺可各自換用，插槽留空時也能完成流程。

## MVP 元件矩陣

| 元件或能力 | 進入階段 | 驗收重點 |
| --- | --- | --- |
| Tokens、ThemeProvider、theme switcher | M1 → M2 | 切換內建和外部 theme。驗證外部 theme 可控制公開部位、狀態與角色素材，以及 portal 的作用範圍和切換時的狀態連續性 |
| Button、Card | M1 → M2 | Button 的 default、hover、focus、disabled、loading。Card 的標題、內容、操作區、可選邊框裝飾和長字換行 |
| Input、Textarea、Field、Tabs、Dialog | M1 → M2 | Field 組合 Input／Textarea 等欄位、label、hint、error。Tabs 驗證鍵盤導覽與選中狀態，Dialog 驗證初始焦點、焦點限制、Escape 關閉及回到觸發點。詳見 [元件規劃](./MOE_UI_COMPONENT_PLAN.md) |
| IconButton、Select、Checkbox、Switch | M2 | 驗證 accessible name、value 或 checked 狀態、focus、disabled、鍵盤操作與適用的表單回饋 |
| Badge、Toast、Alert、Loading、EmptyState | M2 | 資訊／成功／錯誤提示可辨識。Toast 與 Alert 各自驗證適當的狀態宣告，示範 loading、空清單和錯誤後重試 |
| Container、Stack、Grid / Grid.Item、List / ListItem | M2d | 驗證響應式排版、欄列跨距、主題間距、清單內容與操作區、長文字和 Grid／List 兩種作品清單呈現 |
| Dialog 角色插槽 | M1 → M2 | 驗證 theme 預設、實例替換、明確清空。覆蓋桌面、窄版、長表單與鍵盤操作 |
| 第三方 theme 作者範例 | M1 → M3 | M1 用消費端自建 theme 驗證公開介面，M3 提供可複製的 theme 定義與資產範例 |
| 元件 Showcase、Galgame 作品清單 | M3 | 呈現常用元件狀態、即時切換主題、複製範例，以及篩選、編輯、空清單和錯誤重試 |

## M3 工作規劃（建議拆分）

M2a–M2d 的 20 個元件家族、Theme 基礎及主要操作範例已實作。靜態文件已有 23 頁、64 組範例。Galgame 作品清單已具備卡片與列表檢視、篩選、新增／編輯、欄位驗證及通知。M3 將既有成果整理成可由其他 React 專案實際使用的元件庫，完成示範與跨主題驗收。

| 階段 | 工作 | 完成條件 |
| --- | --- | --- |
| M3a 本機套件化（已完成） | 建立獨立 library build、ESM、TypeScript 宣告、CSS 與內建 Theme 資產的匯出入口；區隔示範站與 library 依賴 | 可在乾淨的 React 專案安裝本機套件，使用 `import { Button, ThemeProvider } from 'moe-ui'`、載入內建 Theme 與 CSS，並正常 build |
| M3b 示範站與文件（已完成） | 整合既有 Showcase、作品清單及靜態 docs 的導覽；補齊作品清單的載入、錯誤重試、空狀態及成功通知流程；補上安裝與快速開始指引 | 同一份作品資料可切換 Grid／List 與主題，完整走完篩選、編輯、欄位驗證和非同步狀態；HTML 文件與實際匯出 API 相符 |
| M3c Theme 作者範例（已完成） | 整理可複製的外部 Theme 範本（TypeScript 定義、CSS、角色素材）；示範 tokens、public parts、characterArt、decoration、巢狀 Theme、外部自訂元件型別擴充 | 從 M3a 的乾淨專案載入外部 Theme，內外兩個 Theme 與 portal 內容的樣式皆正確；作者可依文件建立自己的 Theme |
| M3d 整體驗收（已完成） | 依現有驗收矩陣檢查桌面／手機、鍵盤焦點、HTML 表單、長中日英文字、對比、reduced-motion、角色顯示與隱藏、主題切換 | 保留各情境的手動驗收紀錄，修正阻礙實際使用的缺陷，文件、示範站與 library build 皆成功 |

M3a 驗證紀錄（2026-12-18）

- `npm run build:lib` 產生獨立 ESM、TypeScript 型別、核心 CSS、內建 Theme CSS 與角色 WebP 素材至 `dist-lib/`。`npm run pack:lib` 產生 `artifacts/moe-ui-0.1.0-alpha.0.tgz`（約 206 kB），套件維持 private。
- [獨立 React 消費端範例](../../examples/consumer/) 透過 tarball 安裝，無原始碼 alias 或 workspaces 依賴。將範例及 tarball 複製到工作區之外的暫存目錄，執行全新 `npm install`、TypeScript `Bundler` 與 `NodeNext` 型別檢查及 Vite production build，均成功。React／ReactDOM 由消費端提供，六個 Radix runtime dependencies 正常解析，RJSF 留在開發依賴。
- Chrome 已於獨立專案的 Vite dev 與 production preview 驗證 20 個元件家族的匯入、核心與內建 Theme CSS、WebP 素材、內建 Theme 切換、自訂 Theme 與 module augmentation、Dialog portal、Toast、表單互動及窄版排版。元件庫、原示範站與靜態文件 build 亦成功。

M3b 驗證紀錄（2026-12-18）

- `npm run build` 產生整合網站 `dist/index.html` 與 `dist/docs/`；`docs/` 仍可作為獨立靜態文件開啟。作品清單、既有元件示範、文件總覽與 [快速開始](https://faryne.github.io/MoeUI/docs/getting-started.html) 可相互導覽，共用 Theme 偏好。文件共 24 頁、65 組範例。
- 作品清單使用可取消的本機模擬請求及 sessionStorage 示範資料。已實作初始 Loading、載入失敗與重試、空清單、搜尋無結果、遊玩狀態／類型篩選、Grid／List、欄位驗證、新增／編輯／刪除、寫入失敗重試、成功 Toast，以及還原初始作品。
- Chrome 已驗證正式 build 的完整上述流程、主題切換時表單內容保留、文件往返資料保留與 360px 窄版版面。開發站亦驗證連續載入取消及 Dialog 焦點恢復，靜態文件驗證離線互動及停用 JavaScript 後的基本呈現。示範站、docs 及 library build 均成功。

M3c 驗證紀錄（2026-12-18）

- [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html) 提供完整靜態 HTML 使用流程，連結既有型別說明與各元件公開 parts。新增 Starlight 範本、三組互動範例及對應 TSX／HTML，文件共 25 頁、68 組範例。示範站與其他元件文件亦可選用 Starlight。
- [外部 Theme 原始碼](../../examples/theme-template/) 包含 Theme 定義、CSS、自訂 WorkLabel 與 module augmentation、Demo 及兩張角色立繪；docs 可逐一下載檔案或下載 [完整範本](https://faryne.github.io/MoeUI/docs/assets/moe-ui-theme-template.tar.gz)。
- 從 docs 的壓縮檔解壓至工作區外全新 React 19 專案，使用 M3a npm tarball 安裝，TypeScript Bundler／NodeNext 與 production build 均成功。Chrome 驗證角色預設、替換、清空、裝飾、自訂元件型別設定、巢狀 Theme 切換後表單狀態，以及 Dialog／Select／Toast portal 的作用範圍。另驗證 360px 手機版面、靜態與整合網站 docs、離線互動、下載及停用 JavaScript 的基本呈現。

M3d 驗收紀錄（2026-12-18）

環境為 macOS Chrome，使用 1280px 桌面與 360px 手機 viewport，搭配一般及 `prefers-reduced-motion: reduce`，於 production preview、開發站、`file://` 靜態文件及安裝 npm tarball 的獨立 React 19 專案執行。六個網站 Theme 為 Base、Slice of life、Gothic lolita、Observatory、Observatory · Stage、Starlight。

| 驗收範圍 | 實際操作 | 結果 |
| --- | --- | --- |
| 排版與基礎元件 | Container、Stack、Grid／Grid.Item、List／ListItem、Button、IconButton、Card、Tabs、Dialog 的尺寸、欄列跨距、密度、選取、角色插槽、裝飾及 disabled/loading | 通過 |
| 表單元件 | Field、Input、Textarea、Select（簡易及 Compound）、Checkbox（包含 mixed）、Switch，required、disabled、readOnly、錯誤與 aria-describedby，Select 鍵盤切換、FormData 提交及原生 reset | 通過 |
| 回饋元件 | Badge、Alert、Loading、EmptyState、Toast 的各 tone、尺寸、自訂圖示、角色立繪、通知開關、復原與重試 | 通過 |
| 文件 | 25 頁、68 組範例、63 個公開型別；六 Theme × 兩種寬度，共 816 次範例呈現檢查、276 組頁面互動驗收；HTML、下載檔、連結及素材與 production docs 一致 | 通過 |
| 作品清單 | 六 Theme × 兩種寬度，共 12 組完整流程；初始 Loading、讀取失敗／重試、清單空白、Grid／List、狀態／類型／搜尋篩選、無結果、必填／長度驗證、新增／編輯／刪除、取消、儲存及刪除失敗重試、成功通知、重新載入及重設資料 | 通過 |
| Theme 與角色 | 同頁／巢狀 Theme、實例覆寫與 null 清空、七種立繪插槽、Dialog 左／右、standard／stage、切換 Theme 保留表單與焦點、Dialog／Select／Toast portal、自訂元件型別與樣式 | 通過 |
| 文字、焦點與動效 | 長中日英混合文字及無空格英文、長錯誤訊息、Dialog 捲動、鍵盤 Tabs 與 focus trap、Escape 與焦點恢復、reduced-motion；獨立專案 12 組壓力情境 | 通過 |
| 對比 | 六 Theme 抽查實際 token、主要文字、操作配色與 focus／控制項邊界，採一般文字 4.5:1、非文字 3:1 門檻；抽查的文字組合與必要標記均通過，另外修正 Gothic lolita 選取標記 | 通過 |
| 套件化與文件 | `npm run build`、`npm run build:lib`（由 pack 執行）、`npm run pack:lib`、重新安裝 tarball、Bundler／NodeNext、獨立專案 production build、作者範本下載、離線文件與停用 JavaScript 的基本呈現 | 通過 |

本輪修正內容

- Observatory · Stage 的按鈕在 decoration 替換或清空後保留底色與邊框，Button 文件新增 `decoration={null}` 範例，作者指南補充相關樣式處理。
- Gothic lolita 的選取 Tabs、ListItem、Select 標記、Checkbox／Switch 邊框、Loading 與 EmptyState 圖示改善對比。
- Button、Card、Tabs 的長內容支援換行，Stage 的 Tabs 標籤也可換行，避免無空格文字撐開手機版面。
- Observatory · Stage 的相對 import 支援 TypeScript NodeNext；重新打包 `moe-ui@0.1.0-alpha.0` 並更新 `consumer-example` lockfile，獨立安裝及重測成功。

視覺檢查留存 [桌面作品清單](./design/m3d/1280-catalog-sheet.png)、[桌面 Dialog](./design/m3d/1280-dialog-sheet.png)、[手機作品清單](./design/m3d/360-catalog-sheet.png)、[手機 Dialog](./design/m3d/360-dialog-sheet.png)。本輪驗收以 Chrome、代表性對比組合及鍵盤操作為範圍；Safari／Firefox 實機與完整 WCAG 一致性稽核尚未涵蓋。M3 已完成，保留本機 npm tarball 供後續 M4 導入與發布準備。

M3a 為本機可安裝套件及乾淨消費端驗證。M4 才導入既有 side project，依實際導入經驗決定下一批元件、npm 發布及開源方式。角色立繪的額外出現比例、上下位置與倒掛等版型仍屬待研議的設計議題。

## M4／M5 實際導入與改善（2026-12-19）

M4 選定 galgame.tv，以本機唯讀 preview 在既有 React／MUI 網站導入 Moe UI，透過 Header 的開關即時切換，保留原始路由、資料、欄數與排版。

| 階段 | 工作 |
| --- | --- |
| M5a（已完成） | Card、Button、IconButton 的組合能力，ThemeProvider 嵌入模式、元件預設值及共用密度／樣式 tokens |
| M5b（已完成） | Link、Pagination、Avatar、Chip，四個元件共用 characterArt 插槽語意 |
| M5c（已完成） | DropdownMenu、Popover、Tooltip、Breadcrumbs、BottomNavigation，使用共通角色插槽語意 |
| M5d（已完成） | Progress、Skeleton、Loading、Alert、EmptyState、Toast 的實作及 API 改善 |
| M5e（已實作 IllustSlot） | [IllustSlot 呈現方式設計](./MOE_UI_CHARACTER_ART_PLAN.md)、共通機制，以及整體文件與實際導入驗收 |

### M5a 驗收紀錄

- Button、IconButton 與 Card.ActionArea 支援型別可推導的 `as`，可直接傳入 React Router Link 與其路由屬性。保留 disabled、loading 及原生 button 表單行為，卡片內的獨立收藏操作與主連結可分開設置。
- Card 新增 elevated／outlined／flat、根節點與各內容區 padding、Cover 的 aspectRatio／fit，以及垂直／水平 ActionArea。Theme 可指定 Button、IconButton 及 Card 的預設值。
- ThemeProvider 提供 `mode="embedded"`，與既有 UI 共存並保留宿主排版，Dialog、Select、Toast 可透過 portal z-index tokens 配合宿主的浮層。補齊控制項高度、按鈕、Card、欄位與 Badge 的尺寸及樣式 tokens。
- [Button](https://faryne.github.io/MoeUI/docs/button.html)、[IconButton](https://faryne.github.io/MoeUI/docs/icon-button.html)、[Card](https://faryne.github.io/MoeUI/docs/card.html)、[Theme](https://faryne.github.io/MoeUI/docs/theme.html)、[型別](https://faryne.github.io/MoeUI/docs/types.html)及 [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html) 已更新 API、TSX／HTML 及互動範例。共 25 個靜態 HTML 頁面、73 個公開型別，元件與作者指南 74 組範例。
- 新增 API 在六個 Theme × 1280／360px viewport 共 12 組 Chrome 驗收通過。既有文件共 888 次範例呈現、276 組互動檢查通過。套件、靜態文件及獨立 React 專案的 production build 通過，Bundler／NodeNext 型別檢查成功。
- galgame.tv preview 改用實際的 Moe Card.ActionArea／Cover／Body、Button 與 IconButton；原有影片卡 MUI 組合及 Provider 排版覆寫已移除。1280px 時兩模式的 main／Grid／卡片寬度均為 1200／1152／273px，390／360／320px 兩模式寬度亦一致且無水平捲動。Chrome 驗證路由導覽、橫式相關影片卡、時間篩選、搜尋草稿、開關偏好及深色模式。

### M5b 驗收紀錄

- [Link](https://faryne.github.io/MoeUI/docs/link.html) 提供型別可推導的 as、底線樣式、停用與圖示插槽，可直接使用 React Router Link。
- [Pagination](https://faryne.github.io/MoeUI/docs/pagination.html) 支援受控與非受控頁碼、邊界／鄰近頁數、省略號、首尾操作、停用、可翻譯 accessible name，以及 getPageHref 真實連結。與 onPageChange 組合可維持 SPA 操作及修飾鍵開啟連結。
- [Avatar](https://faryne.github.io/MoeUI/docs/avatar.html) 支援 CSS 尺寸、三種形狀、圖片失效替代內容，角色圖與主頭像裁切各有獨立公開部位。[Chip](https://faryne.github.io/MoeUI/docs/chip.html) 支援語意色、選取、停用及移除；主操作與移除鍵使用獨立原生 button。
- 四個元件提供一致的 CharacterArt / null 及 decoration，皆可從 typed Theme 預設值取得、由實例替換或明確清空。公開 *-character-art parts 與 --moe-*-character-art-size tokens 允許自訂 CSS。後續其他視覺元件也採用同一 characterArt 選用能力，進階位置、尺寸與跨界版型留待 M5d 之後的共通機制設計。Pagination 的 left／right 角色位置需求已記錄，M5d 保留現有配置。
- 靜態 docs 新增四頁、12 組互動範例，現共 29 頁、85 個公開型別。六個 Theme × 1280／360px 共 12 組新 API 操作驗收通過，包含角色替換與清空後保留分頁／Chip 狀態、Avatar 失效及復原、鍵盤導覽與移除操作。套件、docs、獨立 React 專案 build 與 Bundler／NodeNext 型別檢查通過。
- galgame.tv preview 採用 Link（首頁及麵包屑）、Avatar（品牌頭像）、Chip（時間篩選及影片標籤）、Pagination（實際 URL 頁碼）。既有三姐素材分別用於首頁品牌連結、選取的時間篩選、頁碼列與品牌詳情頭像。唯讀 preview 首頁每頁顯示 8 筆，讓既有 11 筆 fixture 可實際操作兩頁；兩種外觀使用相同分頁資料。
- Chrome 在 1280／390／360／320px 驗證兩模式 main／Grid／卡片寬度及 Header 高度一致，無水平溢位；頁碼 URL、鍵盤啟用、篩選重設、搜尋草稿、品牌及麵包屑導覽、深色模式及重整後的開關偏好均通過。

### M5c 驗收紀錄

- [DropdownMenu](https://faryne.github.io/MoeUI/docs/dropdown-menu.html) 以 Radix 為基礎，支援受控／非受控狀態、鍵盤、連結項目、停用、核取與單選項目、群組、分隔線及子選單；[Popover](https://faryne.github.io/MoeUI/docs/popover.html) 提供可互動內容、定位、modal 模式與聚焦／關閉管理；[Tooltip](https://faryne.github.io/MoeUI/docs/tooltip.html) 提供簡易與 compound API、共用延遲設定及滑鼠／鍵盤提示。
- [Breadcrumbs](https://faryne.github.io/MoeUI/docs/breadcrumbs.html) 使用 nav 與有序清單語意、可自訂分隔符號；[BottomNavigation](https://faryne.github.io/MoeUI/docs/bottom-navigation.html) 使用 nav 與原生連結或 button，支援受控／非受控選取、路由元件與個別項目角色插槽。固定頁底位置由應用程式控制。
- 五個元件均提供 `characterArt?: CharacterArt | null`，可自 Theme 預設取得、實例替換或清空，提供公開角色部位及 CSS 尺寸 token。Popup 內容定位於最近 ThemeProvider 的 portal，新增 menu／popover／tooltip z-index，沿用宿主浮層基準。選單及 Popover 的預設圓角取自 Card token，能與採膠囊控制項的 Theme 共存。
- docs 新增五個靜態頁面及 15 組互動範例，共 34 頁、117 個公開型別，並更新 Theme 作者指南及浮層 HTML 檢視。六個 Theme × 1280／360px 共 12 組新增元件互動驗收通過，包含角色替換／清空、鍵盤導覽、焦點恢復、選單及子選單、Popover 表單、Tooltip 與底部導覽選取。獨立 React 專案安裝、Bundler／NodeNext 型別與 production build 均通過。既有文件 276 組互動、888 次範例呈現檢查及 M5b 的 12 組跨主題驗收亦通過。
- galgame.tv preview 將桌面及手機投稿選單接上 DropdownMenu、語系選擇接上 Popover、登入及影片操作提示接上 Tooltip、麵包屑接上 Breadcrumbs、手機底部導覽接上 BottomNavigation。五個元件沿用現有三姐角色素材及既有應用程式路由、語系與開關。登入後頭像選單也已接上 DropdownMenu，但唯讀匿名 fixture 未涵蓋登入後操作。Chrome 於 1280／390／360／320px 驗證兩模式的 main／Grid／卡片寬度及 Header 高度一致，無水平溢位；手機底部導覽保留 56px 高度，投稿路由、語系切換與復原、Tooltip、麵包屑、Escape、焦點恢復、深色模式及切換偏好皆通過。

### M5d 驗收紀錄（2026-12-20）

- [Progress](https://faryne.github.io/MoeUI/docs/progress.html) 提供線性／環形、已知／不定進度、value／max、尺寸、tone、可自訂數值標籤及 progressbar ARIA 語意。[Skeleton](https://faryne.github.io/MoeUI/docs/skeleton.html) 提供文字／矩形／圓角矩形／圓形、尺寸與 aspectRatio、pulse／wave／none，尊重 reduced-motion。兩者皆沿用 Theme、實例覆寫及 null 清空的角色插槽。
- [Alert](https://faryne.github.io/MoeUI/docs/alert.html) 與 [Toast](https://faryne.github.io/MoeUI/docs/toast.html) 新增 soft／outlined／filled、size 與 Theme 預設值；Toast.Viewport 支援 top／bottom × start／center／end 六種位置及寬度與邊界留白。[Loading](https://faryne.github.io/MoeUI/docs/loading.html) 新增 stacked／inline、spinner／dots／bar 與 padding。[EmptyState](https://faryne.github.io/MoeUI/docs/empty-state.html) 新增 stacked／inline、outlined／surface／plain、尺寸、padding 與自訂 children。回饋元件沿用 Theme 字體、色彩與公開 CSS 部位。
- docs 新增兩個靜態頁面及 14 組範例，共 36 頁、135 個公開型別。六個 Theme × 1280／360px 共 12 組回饋元件互動驗收通過，確認進度語意、數值上下限、角色替換／清空、Skeleton 比例與 reduced-motion、Alert filled 文字對比及 Toast 六種位置。既有文件 276 組互動、984 次範例呈現回歸檢查通過。套件與獨立 React 專案安裝、Bundler／NodeNext 型別及 production build 通過。
- galgame.tv 匿名唯讀 preview 在影片清單請求期間顯示 Loading、indeterminate Progress 與四張 Skeleton 卡片；原有 16:9 封面及響應式欄數保留。僅 preview fixture 的列表請求增加 500ms 延遲，方便實際觀察待載入畫面。無結果用 EmptyState，讀取失敗用 compact outlined Alert 並提供原查詢的重試操作。語系切換成功顯示 Toast，手機通知區域避開固定底部導覽。
- characterArt 的共通配置、位置、比例及跨邊界能力依本輪決策留到 M5d 之後統一處理。

## 低成本 prototype 與驗收

M1 實作入口、試用步驟和路線比較見 [M1 spike 紀錄](./M1_SPIKE.md)。

進階元件客製化與 adapter 實測成本見 [M1 第二輪客製化 spike](./M1_ADVANCED_SPIKE.md)。

1. **M0，約半天。** 先做兩張同畫面的視覺草圖與一份 token 草圖。畫面包含 Tabs 分類、作品卡、篩選欄位及編輯 Dialog，使用虛構資料與簡單原創裝飾。確認兩個主題的輪廓和裝飾差異後進 M1。
2. **M1，估一到一天半。** 共用 fixture 與驗收清單。兩條路線各約三小時，剩餘時間做外部 theme、Dialog 角色插槽、RJSF fixture、build 比較及決策記錄。比較五個元件（Button、Card、Dialog、TextField、Tabs）。外部 theme 集中跑 Button、Card 和 Dialog，以一張原創角色圖驗證插槽。時間到時記錄各路線卡在哪個步驟與還缺的證據，再決定是否補一個限時驗證。
3. **過關條件。** 在同一呼叫端只切換 theme，兩主題都跑完下表。自訂主題範例也須能沿用同一組元件和操作。以手動驗收清單記錄環境、步驟及結果。

| 驗收項目 | 操作與預期 |
| --- | --- |
| 第三方 theme | 從消費端資料夾以公開介面載入一個自建 theme。以基本樣式為起點，自帶字體設定、Button 輪廓、Card 裝飾、Dialog 角色圖和位置規則。驗證匯入別的示範頁即可重用，portal 內容和同頁另一個主題區塊各自套用正確的樣式 |
| 角色插槽 | 同一個 Dialog 分別使用 theme 的預設角色、由實例指定另一張圖，以及明確清空。測試 360px 與 1280px、長欄位錯誤和表單捲動，確認圖像、內容與控制項的版面及焦點行為 |
| 切換狀態 | 輸入篩選值、選 Tabs、開啟 Dialog 並填欄位。從 Dialog 裡的測試用主題選單在內建和自建 theme 之間切換，確認輸入、選中狀態及焦點保留，Dialog 也套用新的主題 |
| 鍵盤與焦點 | 從鍵盤進入 Tabs、切換分頁、前往篩選欄位、開啟 Dialog。Tab 焦點留在 Dialog 內，Escape 關閉後回到觸發點。兩個主題都可辨識 focus 與 disabled 狀態 |
| 響應式與內容 | 在 360px 和 1280px 寬度，以中、日、英長文字疊加欄位錯誤訊息測試。控制項可操作、文字完整可讀，裝飾與版面無重疊或非預期水平捲動 |
| 對比與動效 | 依 WCAG AA 核對兩個主題的文字對比與必要視覺提示。錯誤與選中狀態有顏色以外的線索。開啟 reduced motion 後，主題切換、Tabs 和 Dialog 流程仍可完成 |
| 使用情境 | 篩選能得到有資料及空清單兩種結果。編輯會展示欄位錯誤，修正後成功更新卡片。模擬載入錯誤後可重試。關閉裝飾與角色圖後重跑同流程 |

最後一列先由 M1 覆蓋篩選與編輯主路徑，其他狀態在 M2/M3 補齊。M2a–M2c 完成矩陣中的基礎與回饋元件，M2d 補齊排版與清單元件，M3 完成 Showcase 和作品清單，整理安裝方式、元件範例及驗收結果。M4 再挑一個既有 side project 於非正式分支試用，據導入成本決定發佈方式。

### M5e 共通插圖機制

- API 改為 illustSlot，保留 characterArt 相容輸入及舊型別，CSS 部位與 token 改用 illust-slot。
- 六種呈現模式、Theme 與實例合併、responsive 隱藏及恢復、單張及多圖層；提供自訂元件共用解析與圖層工具。
- 32 個元件／Theme 頁面加入模式切換範例，Card 包含 17 種實際配置及獨立多圖層試驗；共用型別集中於 types 文件。
- 驗收：64 組新版互動範例（桌面與 360px）、六套 Theme 的多圖層與響應式 stage、17 種 Card 設定的雙尺寸、原作品清單新增／編輯／刪除及回饋元件回歸、獨立 consumer tarball 安裝與建置。
- galgame.tv preview 使用既有品牌角色素材，實際導覽、分頁、篩選、通知、載入與空結果等情境使用 flow、overlay、background、slot；原版切換比對 1280／390／360／320px 的主區、網格、卡片與 Header 尺寸，均維持一致。
