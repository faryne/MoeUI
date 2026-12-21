# Moe UI 開發規格與工作紀錄

本目錄供專案開發、維護及審查使用。公開元件文件的原始碼位於 [site/documentation](../site/documentation/)，由文件組建流程產生靜態網站。

## 現行規格

| 文件 | 內容 |
| --- | --- |
| [產品規格](specs/product.md) | 產品目標、範圍、主題方向與 v0.1 驗收 |
| [架構與 Theme](specs/architecture.md) | 技術選型、目錄、公開介面、CSS、Theme 與第三方擴充 |
| [元件規格](specs/components.md) | 31 個元件家族、擴充方式與新增元件驗收 |
| [IllustSlot 規格](specs/illust-slot.md) | 六種呈現方式、素材配置、響應式、相容性及已知限制 |
| [組建與發佈](specs/release.md) | 本機開發、獨立 consumer、素材授權、GitHub Actions 與發佈設定 |
| [工作進度與待辦](ROADMAP.md) | M0–M5 實作狀況、審查修正及公開發佈準備 |

公開 API 以 [元件匯出](../src/moe/index.ts)、[Theme 型別](../src/moe/theme.tsx)、[IllustSlot 型別](../src/moe/illustSlot.ts) 及其產生的文件為準。規格記錄架構契約與維護原則。

## 歷史紀錄

- [初始產品規劃](archive/MOE_UI_PRODUCT_BRIEF.md)、[首版規劃及里程碑驗收紀錄](archive/MOE_UI_WORK_PLAN.md)
- [M1 技術 spike](archive/M1_SPIKE.md)、[M1 進階客製化 spike](archive/M1_ADVANCED_SPIKE.md)
- [M2 元件與擴充規劃](archive/MOE_UI_COMPONENT_PLAN.md)、[M5e 插圖設計推演](archive/MOE_UI_CHARACTER_ART_PLAN.md)
- [原始視覺設計稿](archive/design/)、[M2 舊版 Markdown API 文件](archive/legacy-docs/README.md)
- [IllustSlot 早期互動 review](archive/reviews/character-art.html)，在根目錄執行 `npm run docs:build` 後可用瀏覽器開啟本機 HTML。

歷史文件保留當時的 API、測試結果與取捨。涉及後續工程請查閱上方現行規格及工作進度。
