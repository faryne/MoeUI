# 工作進度與待辦

2026-12-21 更新。現行規格見 [開發文件索引](README.md)，詳細歷史測試結果見 [首版工作紀錄](archive/MOE_UI_WORK_PLAN.md)。

## 已完成里程碑

| 階段 | 成果 |
| --- | --- |
| M0 | Slice of life 與 Gothic lolita 草圖，含 Dialog 角色與表單 |
| M1 | 同一作品清單比較 Radix 與 MUI，驗證第三方 Theme、角色替換及激進造型；選定 Radix |
| M2a–M2d | 20 個元件家族、Theme 機制、基礎樣式、排版與清單、靜態互動文件 |
| M3a–M3d | 本機 npm 套件、獨立 React consumer、示範站與文件整合、Theme 作者指南及完整驗收 |
| M4 | galgame.tv 的切換式唯讀 preview，整理既有網站整合缺口 |
| M5a | as 組合能力、Card／Button 改善、ThemeProvider embedded 與共用 tokens |
| M5b | Link、Pagination、Avatar、Chip |
| M5c | DropdownMenu、Popover、Tooltip、Breadcrumbs、BottomNavigation |
| M5d | Progress、Skeleton、Loading、Alert、EmptyState、Toast 的回饋能力 |
| M5e | 共通 IllustSlot、六種呈現模式、多圖層、responsive、型別與文件，31 個元件家族一致支援 |

## 審查修正

[Issue #1](https://github.com/faryne/MoeUI/issues/1) 的 [PR #2](https://github.com/faryne/MoeUI/pull/2) 及 [PR #3](https://github.com/faryne/MoeUI/pull/3) 已合併 main，Issue #1 已關閉。

- Provider 保留直接 children 與原本排版、輸入及焦點狀態，改善解析與重複 style 開銷。
- 素材比例、lazy loading、CSS reset、失敗圖層、responsive fallback 與 decoration clip 修正已通過驗收。
- 尚需評估 responsive 重複 DOM 與 overlay reserveSpace 的共通失敗收回等後續項目。

## 公開發佈準備

[Issue #4](https://github.com/faryne/MoeUI/issues/4)：Faryne 已確認套件名稱為 `@faryne/moe-ui`，先發佈 GitHub Packages，MIT 涵蓋程式碼與文件，展示圖像排除。

| PR | 內容 | 狀態 |
| --- | --- | --- |
| [#5](https://github.com/faryne/MoeUI/pull/5) | repo 目錄、靜態文件產出、MIT、CI／Pages | 已合併 main（8528063），CI 待恢復 |
| [#6](https://github.com/faryne/MoeUI/pull/6) | scoped package、素材隔離、ESM、Next.js、CD、開發規格整理 | 已合併 main（93b106a），CI 待恢復 |

本機已通過 64 組文件互動、六套 Theme × 桌面／手機 12 組作品清單操作、87 個套件檔案與下載範本的素材清單、React／Next.js consumer build，以及單獨匯入 Button 的 tree-shaking 驗證。GitHub Actions 因帳號付款或 spending limit 問題，兩個 PR 的 runner 均未啟動。

後續順序：

依 2026-12-21 確認的決策，2027-01-01 免費額度重置前以本機驗收先行合併。#5 與 #6 已依序合併，Issue #4 已關閉。

1. GitHub Actions 恢復後重跑 CI，處理審查問題。
2. 確認 GitHub Pages 的 Actions source 與實際部署結果。
3. 依專案擁有者決定的發佈版本建立相符 v* tag，驗證 GitHub Packages 正式安裝。

## 尚待排程

- [Issue #1](https://github.com/faryne/MoeUI/issues/1) 關閉後記錄的插圖效能與失敗空間改善，暫未另開 issue。
- v0.1 後的候選元件，例如 RadioGroup、Accordion、AlertDialog、Table，依真實導入需求評估。
- Pagination 左右多角色呈現、更進階跨框／懸掛配置及可能的 theme authoring 工具。
- npmjs 發佈安排。

新里程碑與功能順位由專案擁有者依使用需求決定。
