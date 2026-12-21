# 產品規格

## 目標與使用對象

Moe UI 是讓 React 開發者製作兼具實務操作能力與萌系視覺辨識度的 UI 元件庫。首位使用者為 Faryne，優先服務 galgame.tv 等既有 side projects、ACG 社群與作品管理情境。

同一組元件在不同 Theme 下可調整色彩、輪廓、裝飾、字體、佈局、動效及插圖。第三方作者可在自己的專案定義與分享 Theme，並利用公開介面擴充新元件。

## v0.1 範圍

- React、TypeScript、Radix Primitives、CSS custom properties。
- [31 個視覺元件家族](components.md)、Theme 基礎設施與可選的 [IllustSlot](illust-slot.md)。
- 內建 Slice of life、Gothic lolita 樣式 Theme；Base 為核心基礎。示範站另載入 Observatory、Observatory Stage、Starlight，共六種選項。
- 第三方 Theme 作者指南與可下載範本、逐元件靜態 HTML 文件、可操作範例及 TSX／HTML。
- Galgame 作品清單作為完整使用情境，涵蓋資料載入、錯誤重試、搜尋與篩選、Grid／List、新增／編輯／刪除及通知。
- 現有 galgame.tv 的切換式唯讀 preview 用於實際整合驗證。保留既有路由、頁面尺寸及查看原版的能力。
- MUI／RJSF 相容性是 M1 整合成本比較項目，依實際專案需求評估個別 adapter。後續擴充以 Radix 路線為基礎。
- 視覺編輯器、Theme 市集、角色事件／表情系統、Live2D、通用表單引擎及完整網站建置器列為未規劃功能。

## 視覺準則

| Theme | 視覺語言 |
| --- | --- |
| Slice of life | 奶油底色、粉彩、手帳及紙張裝飾、柔和輪廓 |
| Gothic lolita | 黑紫色、銀飾、對稱幾何與切角 |
| Observatory／Stage | 星象主題、異形控制項、多層裝飾、角色與面板並置 |
| Starlight | 第三方作者範本、公開 parts、星星裝飾與巢狀 Theme |

參考 [M0 設計稿](../archive/design/m0/)，用同一份內容檢驗風格差異。拿掉插圖及主要配色後仍需具辨識度。圖片來源由使用者或網站提供，依 MIT 授權的例外規則處理。

## 驗收

- 主要流程在不同 Theme 下維持相同操作語意、表單資料、焦點與原生互動。
- 鍵盤導覽、accessible name、focus、錯誤提示、必要狀態對比依 WCAG AA 要求驗證。支援 reduced-motion。
- 測試桌面、手機、長中日英文字、長錯誤訊息、可捲動內容及 portal。
- 插圖與裝飾可新增、切換、清除，內容與操作優先。
- 元件提供公開 props、型別、至少兩至三個互動範例及擴充說明。文件由靜態 HTML 產生。
- 可獨立安裝、編譯及載入 Theme。發佈條件見 [組建與發佈](release.md)。

工作進度見 [ROADMAP](../ROADMAP.md)。
