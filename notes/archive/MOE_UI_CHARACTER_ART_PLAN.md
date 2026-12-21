# IllustSlot 呈現方式 review

> 歷史紀錄：保留當時提案及驗收資訊。現行規格與進度見 [開發文件索引](../README.md)。

2026-12-20 · M5e 設計試驗

[互動比較頁](./reviews/character-art.html) 包含 19 組呈現方式以及可調整錨點、尺寸、透明度、位移、露出比例、旋轉、裁切和遮罩的試驗區。可使用六套現有 Theme、三個既有角色素材或本機圖片，切換 Dialog／Card／Alert／Pagination 樣品與 320px 窄容器。樣品中的表單、收藏操作及分頁可正常操作。此頁的 TSX 為 API 設計草稿，正式 API 使用 IllustSlot，型別與互動範例見 [共用型別](https://faryne.github.io/MoeUI/docs/types.html#type-IllustSlot) 與 [實際元件呈現試驗](https://faryne.github.io/MoeUI/docs/card.html#IllustSlotGallery)。

## 1. 可行呈現方式

以六種呈現模式描述角色和內容的佈局關係，每種模式可組合錨點、尺寸、位移、透明度與裁切等配置。

| 模式 | 具體效果 | 實作條件 |
| --- | --- | --- |
| `flow` | 行內角色、左右側欄、上下排列、橫幅裁切 | 以 Flexbox／Grid 分配實際空間，支援方向、對齊、圖片比例與窄版配置 |
| `overlay` | 角落徽飾、框內探出、跨框立繪、上緣懸掛、下緣依附 | 以獨立定位的圖層呈現，使用錨點、位移、露出比例與裁切邊界，必要時保留內容安全區 |
| `background` | 浮水印、滿版背景、側邊漸隱、角色輪廓遮罩、平鋪圖案 | 內容位於角色圖層上方；以 opacity、object-fit、object-position、mask、repeat 和內容遮罩控制閱讀對比 |
| `stage` | 舞台型側屏、面板外立繪 | 外層負責角色與面板的總寬高，內容捲動、焦點與角色佈局分開 |
| `slot` | 替代原有視覺指示器、角色圖示按鈕 | 由元件提供可替換的視覺部位，例如 Loading indicator、Alert icon 或 IconButton 的圖像；保留文字及原生互動語意 |
| `anchor` | 角色跟隨 Progress 目前值、目前選取的項目、特定公開部位 | 元件提供動態錨點及狀態，角色定位與元件原本的值同步 |

多層角色組合使用同一套模式。可同時有淡色背景、前景小角色及側欄立繪，也可配置兩張不同角色圖。角色數量、排列順序和各層占用空間需要明確規則，例如同一個元件只接受一個 flow／stage 佈局角色，其餘圖層以 overlay 或 background 呈現，避免多張圖同時搶占內容軌道。

角色是否出現、素材依不同狀態切換、GIF／WebP 動效、Hover／Focus 顯示及 reduced-motion，屬於獨立於呈現模式的配置。頁面級固定、Sticky 看板娘可由 Container／ThemeProvider surface 或明確的獨立角色容器承接；Portal 浮層仍需受到視窗碰撞及 safe-area 約束。

## 2. 共通 API

保留已公開的 `src`、`alt`、`label`，將版型集中於 `illustSlot.presentation`。位置、尺寸、透明度等設定相依於角色素材，可從 Theme 預設值取得並由單一實例覆寫。

```tsx
<Dialog.Content
  illustSlot={{
    src: guide,
    alt: '',
    presentation: {
      mode: 'background',
      anchor: 'right-center',
      size: '55%',
      opacity: 0.22,
      fit: 'contain',
      scrim: 0.35,
    },
  }}
>
  {/* 既有 Dialog 標題、表單及操作 */}
</Dialog.Content>

<Card
  illustSlot={{
    src: guide,
    presentation: {
      mode: 'overlay',
      anchor: 'top-right',
      size: 140,
      offset: { x: 8, y: -36 },
      overflow: 'visible',
      reserveSpace: true,
    },
  }}
/>
```

建議以 discriminated union 定義各 mode 的有效屬性，避免無效組合。

| 配置 | 內容 |
| --- | --- |
| `mode` | flow／overlay／background／stage／slot／anchor |
| `layout` | flow 使用 inline／side／stack／banner |
| `anchor` | 九個實體錨點（例如 top-left、left-center、center、bottom-right），可延伸邏輯 inline-start／end、block-start／end |
| `size` | CSS 長度或 px；進階可控制 width、height、maxWidth、maxHeight |
| `fit` | contain、cover、fill 等圖片適配，搭配焦點位置 object-position |
| `offset` | x、y 位移，CSS 長度或 px |
| `visibleRatio` | 以 0～1 表示 overlay 圖像留在元件邊界內的比例，配合裁切策略 |
| `overflow` | clip 或 visible；裁切角色圖層本身 |
| `reserveSpace` | overlay 是否需保留內容安全區，適用於能明確計算安全區的元件 |
| `opacity`、`scrim` | 角色透明度與內容遮罩強度，0～1 |
| `mask`、`repeat` | 角色背景的漸隱、輪廓遮罩或平鋪；更複雜的遮罩由公開 CSS parts 提供 |
| `rotation`、`flip` | 裝飾用途的旋轉、鏡像，配合適合的原始姿勢素材 |
| `target` | slot／anchor 經由各元件公開的視覺部位與動態錨點 |

`mode` 是版型契約。浮水印、角落徽飾、倒掛、側邊漸隱等具體效果可由配置組合得到，進一步讓 Theme 定義自己偏好的樣式。

### 預設與覆寫

1. `illustSlot={undefined}` 沿用 Theme；`illustSlot={null}` 明確清除整組角色。
2. 實例替換 `src` 時，未指定的 presentation 沿用該元件的 Theme 呈現配置；新素材的 alt／label 由實例提供，避免沿用另一張圖的替代文字。
3. 允許僅覆寫 presentation，來源由 Theme 提供；若沒有有效 src，角色圖層不渲染。
4. `presentation: null` 可清除 Theme 的呈現覆寫並回到元件預設版型。切換 mode 時採用新模式的適用預設值，只合併語意一致的共通屬性。
5. 保留現有 DialogCharacterArt.side 作為相容輸入，正規化成 flow 的錨點；Dialog stage 既有呼叫方式亦須兼容。各元件在省略 presentation 時使用目前的呈現方式。
6. 多層配置使用 `illustSlot?: IllustSlotInput | null`。顯式陣列覆寫整組，單一物件合併第一層並保留其餘圖層。具識別的單層合併可於後續擴充。

### 響應式及可及性

Responsive 的既有斷點可用於尺寸、位置、顯示與 mode 切換，例如 desktop 的 stage 到手機改為 flow。維持穩定的 DOM 及 React state，優先使用 CSS media queries。裝飾角色的 alt 預設空字串，必要資訊提供等價文字；遮罩、平鋪及背景模式預設視為裝飾。角色圖層本身不攔截 pointer，原本的 focus-visible、表單、選單鍵盤行為及 Dialog 焦點管理須持續有效。角色跨出邊界時檢查實際 viewport、scroll、Portal 及固定導覽區。

## 3. 元件支援範圍

所有視覺元件家族均提供 illustSlot 的選用配置。各元件依自身結構提供適用的 mode、預設配置及錨點，使用者可透過公開 CSS 部位延伸樣式。

| 元件家族 | 優先通用呈現 | 特定配置及限制 |
| --- | --- | --- |
| Container、Stack、Grid、Grid.Item、List、ListItem | flow、overlay、background、stage | 保留排版語意與列／欄、gap 設定；角色圖層與 ul／ol／li 的結構分開 |
| Card、Dialog | flow、overlay、background、stage | 保留整張 Card.ActionArea 與獨立動作；Dialog 懸掛、跨框及 stage 在 Portal 可視範圍內處理 |
| Button、IconButton、Link、Badge、Chip | flow（行內）、overlay、background、slot | 文字名稱及點擊面積優先；Chip 移除鍵與主操作各自獨立 |
| Field、Input、Textarea、Checkbox、Switch、Select、Tabs | flow（行內／容器邊）、overlay、background | 原生輸入、勾選、拖曳、焦點及文字閱讀；Select.Content 及 Tabs.Trigger 可有各自角色部位 |
| Avatar、Pagination、Breadcrumbs、BottomNavigation | flow、overlay、background、slot／anchor（適用部位） | Pagination 左右、上下版型；Avatar 的主要身分圖片維持 src；目前頁／選取項目可作為錨點 |
| DropdownMenu、Popover、Tooltip | flow、overlay、background | Portal、定位碰撞與鍵盤導覽；Tooltip 保留簡短內容，跨邊界需驗證碰撞範圍 |
| Alert、Loading、EmptyState、Toast | flow、overlay、background、slot | 角色可與語意圖示、載入指示器搭配，保留 live region 與 Toast 焦點行為 |
| Progress、Skeleton | flow、overlay、background、anchor（Progress） | Progress 保留原生 ARIA 語意，角色可跟隨 fill；Skeleton 角色呈現不改變佔位尺寸 |

## 4. 實作安排

| 工作 | 完成條件 |
| --- | --- |
| 共通設定與圖層 | 定義 IllustSlotPresentation、覆寫規則、公開 CSS parts；先驗證 flow、overlay、background、stage |
| 現有元件逐一導入 | 所有視覺元件接受 illustSlot，維持預設外觀、DOM 語意；保留現有主題與角色相容性 |
| 進階與響應式 | Slot、動態錨點、多層組合、露出比例、裁切、跨框及窄版策略。用 Dialog、Pagination、Progress 及小型控制項實際驗證 |
| 文件與實際網站 | 每個元件說明支援的呈現模式及範例；Theme 作者指南與型別更新，用六套 Theme 及 galgame.tv preview 驗收 |

初版視覺試驗位於 notes/archive/reviews/character-art.html、character-art-review.css 與 character-art-review.js，作為本機試驗紀錄保留。

## M5e 實作

- 正式命名為 illustSlot，保留舊 characterArt 輸入及型別供相容遷移。CSS part、token 採用 illust-slot。
- 支援六種 mode、單張與多圖層、Theme 預設與覆寫、響應式 null 隱藏。提供自訂元件共用的 resolveIllustSlot、IllustSlotFrame、IllustSlotLayers。
- 動態 anchor 支援 Progress、Pagination、BottomNavigation；各元件可使用其他通用模式。
- 各元件文件附實際互動範例，Card 提供完整通用呈現試驗及多圖層組合。
