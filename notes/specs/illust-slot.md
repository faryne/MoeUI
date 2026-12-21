# IllustSlot 規格

以 [illustSlot.ts](../../src/moe/illustSlot.ts)、[IllustSlot.tsx](../../src/moe/components/IllustSlot.tsx)、[illust-slot.css](../../src/moe/illust-slot.css) 及各元件的公開介面為準。相關文件與互動範例見 [共用型別](https://faryne.github.io/MoeUI/docs/types.html#type-IllustSlot) 與 [Card](https://faryne.github.io/MoeUI/docs/card.html#IllustSlotGallery)。

## 素材與呈現

`IllustSlot` 包含 `src`、選用的 `alt`、`label`、原始圖檔像素 `width`／`height`、`presentation`、`responsive`。width／height 用於載入前預留比例；label 供作者與編輯工具辨識素材，alt 提供替代文字。

```tsx
<Card illustSlot={{
  src: '/my-art/guide.webp',
  width: 600,
  height: 900,
  presentation: {
    mode: 'overlay',
    anchor: 'top-right',
    size: 140,
    offset: { x: 8, y: -36 },
    overflow: 'visible',
    reserveSpace: true,
  },
  responsive: { base: null, sm: { mode: 'overlay', anchor: 'top-right', size: 140 } },
}} />
```

| mode | 呈現 | 專用選項 |
| --- | --- | --- |
| flow | 行內、側欄、上下排列、橫幅 | layout（inline、side、stack、banner） |
| overlay | 角落、框內外圖層、探出、依附 | overflow、visibleRatio、reserveSpace、layer |
| background | 背景、浮水印、漸隱、平鋪、輪廓 | scrim、mask、repeat |
| stage | 角色與主要面板並置 | overflow |
| slot | 取代元件提供的圖示或指示器 | target（icon、indicator、leading、trailing） |
| anchor | 跟隨元件狀態定位 | target（progress-value、current-page、active-item）、overflow |

共通 `IllustSlotAppearance` 支援 anchor、size、width、height、maxWidth、maxHeight、fit、focalPoint、offset、opacity、rotation、flip。具體選項以 discriminated union 約束。各元件只承接結構適用的 slot／anchor。

## Theme、實例與多圖層

- `undefined` 沿用 Theme 預設，`null` 清空整組插圖。
- 單一物件合併 Theme 的第一層，保留其餘圖層。切換 src 時，未提供的新素材描述與原始尺寸會清除舊值。
- 陣列覆寫整組圖層；新增的布局圖層若與既有 flow、stage、slot 或 legacy 占位衝突，解析器將後續占位層轉成 overlay。
- `presentation: null` 回到預設呈現。舊 `characterArt`、`CharacterArt`、`DialogCharacterArt.side` 保留相容，標示 deprecated。新介面使用 `illustSlot` 與對應型別。
- 主題可只提供外觀與 placement，實例提供新素材。素材 URL 由消費端或示範網站自行提供。

## 響應式、層級及載入狀態

斷點為 base、sm（36rem）、md（54rem）、lg（72rem）、xl（90rem），配置從較小斷點沿用，`responsive` 的 null 表示該區間隱藏圖層，後續有效配置可恢復。

圖層 CSS 負責呈現，內容節點與操作狀態維持穩定。Provider 的 surface 插圖以 float／前後區塊放入，保留呼叫端直接 children；overlay reserveSpace 使用 Provider padding 與量測 probe。embedded Provider 停用自身插圖。Card 與 Dialog 有自己的布局與內容區。

圖片以 lazy loading 提供，已知原始尺寸時預留比例。圖片 404 後隱藏失敗圖層；Dialog 的 legacy 欄位及替換 indicator 的 fallback 依目前斷點啟用圖層處理。換成不同 src 或重新載入成功時清除失敗狀態，含 hydration 前已失敗的情況。背景 pattern／mask 使用 CSS 資源。

背景及沒有 alt 的圖層視為裝飾；插圖不攔截 pointer。元件語意、focus 管理、可閱讀性、對比及 reduced-motion 仍須驗證。

## 已知後續改善

[Issue #1](https://github.com/faryne/MoeUI/issues/1) 已由 PR #2、#3 修正並關閉，尚留待評估（未另開 issue） responsive 多區間的重複 DOM，以及所有 reserveSpace 情況下的失敗空間收回。Pagination 多角色左右呈現及更進階跨框、懸掛構圖依後續使用需求研議。

歷史推演與 19 種呈現方式試驗見 [M5e 設計紀錄](../archive/MOE_UI_CHARACTER_ART_PLAN.md)。
