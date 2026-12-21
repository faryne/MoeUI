# M1 第二輪客製化 spike

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

此頁保留兩條路線的 M1 實測紀錄。現行 M2a 以 Radix 實作，進階 theme 使用方式見 [元件文件](https://faryne.github.io/MoeUI/docs/index.html)。

2026-12-18 · **四種進階客製化在 Headless 與 MUI 均通過。** 這次用實際 DOM、adapter 改動量和 build 體積比較。在目前需求下，MUI 也有足夠的造型自由度，但 Tabs 的內部容器仍需額外處理。

## 試用

- [Headless · Radix + Observatory Stage](http://127.0.0.1:5173/?route=headless&theme=observatory-stage)
- [MUI + Observatory Stage](http://127.0.0.1:5173/?route=mui&theme=observatory-stage)

右上角可換實作路線及其他 theme。進階主題選 `Observatory · Stage`。點任一作品的「編輯」，用「立繪位置」切換左右，並試試換角色或清空。可在 Dialog 開啟時切換 theme，輸入值與焦點保留。作品資料仍為頁面記憶體的共用 fixture。

[進階作品清單截圖](./design/m1-advanced/stage-catalog.png) · [Headless 左側立繪](./design/m1-advanced/headless-dialog-left.png) · [MUI 右側立繪](./design/m1-advanced/mui-dialog-right.png)

## 四種客製化的實作方式

| 測項 | 實際效果 | Headless | MUI |
| --- | --- | --- | --- |
| 左右立繪與跨框 Dialog | 可從 theme 指定預設方向，實例選擇左右、換圖或移除。桌面角色圖跨出框線，窄版縮成標題旁小圖，低高度時仍可捲動表單 | 在 Radix Content 標記 presentation，插入共用 DialogBody，以 CSS Grid 排列 | Paper slot 標記 presentation，插入同一個 DialogBody。留意 Paper 與容器的 overflow |
| 異形 Button | 不規則切角、多層底色與邊線、末端菱形。按鈕保有可見的 focus outline | HTML Button 中插入 theme 的裝飾 | MUI Button 內插入同樣的裝飾，沿用先前關閉 ripple 與 elevation 的設定 |
| 多層 Card | 外層描邊、內框、角落徽飾與跨出卡片的角線 | Article 可直接插入三層 theme 裝飾 | MUI Card 可插入同樣的三層，沿用 M1 的 overflow 覆寫 |
| 特殊 Tabs | 桌面垂直導覽、手機水平導覽，外部 theme 自訂標籤、作品數以及延伸至標籤外的選中菱形。鍵盤方向隨版型轉換 | Root 與 List 直接組合，設定 orientation | 另有 root 與 scroller 兩層，使用 slotProps 標記 `list`、`scroller`，並覆寫垂直時 scroller 的 inline overflow |

進階 theme 從消費端的 [stage.tsx](../../site/examples/observatory/stage.tsx) 與 [stage.css](../../site/examples/observatory/stage.css) 載入，沿用 Observatory 角色素材。Theme 可提供 Button、Card 裝飾節點、Tab label renderer、Tabs rail layout、Dialog presentation 與預設立繪方向。裝飾插槽包在 `aria-hidden`、不可接收 pointer events 的視覺層，Tab label renderer 保留可讀標籤及可及性語意。第三方樣式只經公開 `data-moe-*` 部位、狀態和 CSS tokens 套用，MUI 專有 slot 的對接集中於 adapter。

## 最明顯的差異

![Tabs 選中裝飾實測對照](./design/m1-advanced/rail-comparison.png)

中間是實際在瀏覽器把 MUI scroller 還原到修正前 `overflow: hidden` 的畫面，右方是使用 `slotProps.scroller.style` 修正後的結果。這個問題在加入跨框菱形時出現；MUI 自帶的 scroller 有 inline 樣式，原先只覆寫 CSS 仍會裁掉菱形外側。Radix List 可直接使用這個造型。 [Radix Tabs API](https://www.radix-ui.com/primitives/docs/components/tabs) · [MUI Tabs slots](https://mui.com/material-ui/api/tabs/)

## 實測成本

| 指標 | Headless · Radix | MUI |
| --- | ---: | ---: |
| 本輪 adapter 總行數 | 64 → 66 | 124 → 135 |
| adapter diff 新增／刪除行數 | +11／−9 | +24／−13 |
| Tabs List 到共用 layout 的中介 DOM 層數 | 0 | 2 |
| Dialog 到 theme 容器的中介 DOM 層數 | 0 | 2 |
| 主要 Button 的 descendant 元素數 | 5 | 5 |
| 作品 Card 的 descendant 元素數 | 17 | 17 |
| Tabs List 的 descendant 元素數 | 15 | 15 |
| 每路線首次載入 JS（gzip） | 227.9 kB | 298.6 kB |

行數從本輪開始前的兩份 adapter source 與最終版本實際 diff，包含格式與註解。共用元件、外部主題 CSS、示範控制項及瀏覽器驗收工夫為兩路共用工作，沒有納入這兩欄。JS 加總入口、共用 chunk 與各路線 chunk，另有共用 CSS 約 5.7 kB gzip、另行載入的封面與立繪。這次沒有做獨立開發者的計時比較。

**結果。** 這四項需求都能由兩條路線實現。異形 Button、多層 Card、Dialog 角色位置的差距很小，因為公共插槽和 CSS 已涵蓋需求。複合元件的內部結構更容易遇到差異，Tabs 的 overflow 問題就是具體案例。在這輪 diff 中，MUI adapter 淨增加 11 行，Headless 淨增加 2 行；MUI 的 JS 另多約 70.7 kB gzip。

仍建議 Moe UI M2 採 Headless。對元件結構、主題作者 API 與跨部位裝飾的控制需求，直接由專案持有這些結構會比較好維護。MUI 依然是可行路線，尤其當既有 MUI 或 RJSF widgets 的重用價值較高時。

## 驗收結果

- `npm run build` 通過。
- Chrome 1280×900 驗證兩條路線的異形按鈕、多層裝飾、完整顯示的選中 Tabs 跨框菱形、垂直式鍵盤導覽。
- Dialog 驗證初始焦點、左右交換、跨框位置、換圖、清空後表單擴張、切換主題保留輸入與焦點、Escape 回焦點及 1280×420 的捲動。
- 360px 手機寬度下 Tabs 轉水平，鍵盤左右鍵可切換。Dialog 左右縮圖跟隨位置，作品可成功編輯與儲存，頁面無水平溢出。
- 原 M1 的兩路 RJSF schema、驗證、選單、搜尋、空清單、儲存與外部 theme 範圍隔離回歸驗收全部通過。
- 這次驗收用 Chrome 及 reduced-motion 模式，完整跨瀏覽器和 WCAG 稽核後續再做。
