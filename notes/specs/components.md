# 元件規格與擴充

v0.1 已完成 M2、M5 新增及改善的 31 個元件家族。各元件完整 props、型別、CSS parts 與互動範例由 [文件來源](../../site/documentation/) 產生，公開入口為 [src/moe/index.ts](../../src/moe/index.ts)。

## 元件清單

| 類別 | 元件 | 行為基礎與重點 |
| --- | --- | --- |
| 操作 | Button、IconButton | 原生 button，variant／size、disabled、loading、前後圖示、型別可推導的 as |
| 操作 | Link | 原生連結或路由元件、底線、停用、leading／trailing |
| 表單 | Input、Textarea、Field | 原生欄位、label、hint、error、required、ref、受控及非受控 value |
| 表單 | Select、Checkbox、Switch | Radix，鍵盤、焦點、選中值、indeterminate、表單提交語意 |
| 展示 | Badge、Chip | 語意 tone、尺寸、圖示、選取狀態及獨立移除操作 |
| 展示 | Card | Header／Cover／Body／Footer／Actions／ActionArea，圖像比例、變體及複合操作 |
| 展示 | Avatar | 身分圖片、形狀、fallback，主要圖片與 IllustSlot 分離 |
| 排版 | Container、Stack、Grid（含 Grid.Item） | CSS Flexbox／Grid、響應式欄列、留白、gap、跨距 |
| 清單 | List、ListItem | ul／ol／li、密度、圖示、分隔線與 trailing 操作；整份清單和項目皆可有插圖 |
| 導覽 | Tabs | Radix，水平／rail、count label renderer、選中與鍵盤 |
| 導覽 | Pagination、Breadcrumbs、BottomNavigation | 頁碼與真實 href、有序麵包屑、目前／選中項目、受控／非受控切換 |
| 疊層 | Dialog、DropdownMenu、Popover、Tooltip | Radix，portal、定位、關閉／焦點恢復、選單及子選單、選取、表單與提示 |
| 回饋 | Alert、Toast | tone、variant、ARIA 狀態提示、Toast Viewport 位置及關閉操作 |
| 回饋 | Loading、EmptyState | 大小、排列、角色與原生 fallback、空狀態動作 |
| 回饋 | Progress、Skeleton | 已知／不定進度、線性／環形、骨架形狀、佔位比例、reduced-motion |

ThemeProvider 與 `useMoeTheme`、`useMoePart` 為共用基礎設施。Grid.Item 等 compound parts 隨其元件家族一起維護。

## 公開契約

- 依元件需求提供 variant、size、disabled、value、defaultValue、事件、ref、className、style 及原生屬性。
- Radix 與原生 HTML 處理互動、焦點及鍵盤；CSS 與 Theme 提供視覺表達。
- 複合元件保留獨立可組合的語意 parts。外部 Theme 以公開 CSS 標記控制外觀。
- 每個視覺元件保留選用 `illustSlot` 能力，採共通 [IllustSlot 呈現、覆寫與清空契約](illust-slot.md)。各部位支援的 slot 與 anchor 由元件定義。
- 裝飾使用可選 ReactNode，避免干擾點擊、focus ring 及閱讀順序。

## 新增元件與自訂應用端元件

新的 core 元件先定義互動、可及性、Theme options 與公開 parts。若引入 Radix primitive，需評估相依與既有 API；加入 `ComponentThemeMap` 及 [公開入口](../../src/moe/index.ts)，套用基礎 CSS，並補上使用文件與互動範例。引入元件以實際需求為依據。

應用端可以組合已存在的元件，再補上自訂設定。以下為可直接套用的 module augmentation 範式：

```tsx
import type { ReactNode } from 'react';
import { Card, Button, useMoePart, useMoeTheme, type Theme } from '@faryne/moe-ui';

declare module '@faryne/moe-ui' {
  interface ComponentThemeMap {
    'galgame.workCard': { corner?: ReactNode };
  }
}

export const myTheme = {
  id: 'tea-time',
  label: 'Tea time',
  components: {
    'galgame.workCard': { corner: '✧' },
  },
} satisfies Theme;

export function GameCard({ title, onEdit }: { title: string; onEdit: () => void }) {
  const { theme } = useMoeTheme();
  const cornerPart = useMoePart('galgame-work-corner');
  return <Card>
    <Card.Header>
      {title}
      <span {...cornerPart} aria-hidden="true">{theme.components?.['galgame.workCard']?.corner}</span>
    </Card.Header>
    <Card.Actions><Button onClick={onEdit}>編輯</Button></Card.Actions>
  </Card>;
}
```

若自訂元件需共通插圖呈現，使用 `resolveIllustSlot`、`IllustSlotFrame` 或 `IllustSlotLayers`，依既有元件結構套用 host props。參考 [IllustSlot 實作](../../src/moe/components/IllustSlot.tsx)、[第三方 Theme 範本](../../examples/theme-template/) 與 [Theme 作者指南](https://faryne.github.io/MoeUI/docs/theme-author.html)。

## 文件與驗收

- 每個元件一頁，包含用途、props、共用型別連結、至少兩至三組互動與對應 TSX／HTML，以及擴充方式。
- 驗證核心／第三方 Theme、實例覆寫、插圖新增與清除、keyboard／focus、disabled、長文字、窄版及 reduced-motion。
- 修改元件或共用 Theme 機制時，驗證實際 consumer 安裝、公開匯出、受影響的文件和真實操作情境。
- 開發過程若產生新設計取捨，更新 [架構規格](architecture.md)、本文件或 [IllustSlot 規格](illust-slot.md)。

M2 初期設計及 Accordion 構想保留於 [歷史元件規劃](../archive/MOE_UI_COMPONENT_PLAN.md)。
