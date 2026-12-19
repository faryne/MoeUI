export interface Page {
  slug: string;
  name: string;
  category: string;
  description: string;
  usage: string;
  props: string;
  examples: [string, string, string][];
  parts: string;
  theme: string;
  extension: string;
  css: string;
}

const size = 'size|ControlSize (sm / md / lg)|md|視覺尺寸。';
const buttonSize = 'size|ButtonSize (sm / md / lg)|Theme / md|視覺尺寸。';
const decoration = 'decoration|ReactNode|Theme|裝飾內容，傳入 null 可取消。';
const characterArt = 'characterArt|CharacterArt / null|Theme|自訂角色立繪或吉祥物圖像，傳入 null 可取消。';
const tone = (value: string) => `tone|FeedbackTone|${value}|neutral / info / success / warning / danger。`;
const native = (tag: string) => `其他屬性|React.ComponentPropsWithRef<"${tag}">|—|承接原生 HTML 屬性、事件、ARIA 及 ref。`;
const control = `invalid|boolean|Field|錯誤狀態，與 Field 的錯誤合併。\n${size}\n${decoration}`;
const checked = (type: string) => `checked / defaultChecked|${type}|— / false|受控或非受控的選取狀態。\nonCheckedChange|(value: ${type}) => void|—|狀態變更時呼叫。\nname / value / form|string|—|原生表單提交。\nrequired / disabled|boolean|Field|必要欄位與停用狀態。`;
const textControl = `value / defaultValue|string / number|—|受控或非受控值。\nonChange|ChangeEventHandler|—|輸入值變更。\nname / form / placeholder|string|—|表單名稱、關聯及提示文字。\nrequired / disabled / readOnly|boolean|Field / false|欄位限制。\nclassName / style|string / CSSProperties|—|外層容器樣式。\ncontrolClassName / controlStyle|string / CSSProperties|—|實際輸入元素樣式。\nref|Ref|—|指向原生輸入元素。`;
const feedback = (value: string) => `${tone(value)}\nicon|ReactNode|Theme|自訂語意圖示，null 隱藏。\n${characterArt}\n${decoration}`;
const e = (exportName: string, title: string, detail: string): [string, string, string] => [exportName, title, detail];

export const pages: Page[] = [
  {
    slug: 'dropdown-menu', name: 'DropdownMenu', category: '導覽與標記', description: '呈現操作選單，支援鍵盤導覽、選取項目、群組及巢狀選單。基於 Radix Dropdown Menu。', usage: 'Root 管理開關狀態，Trigger 建立觸發點，Content 透過 ThemeProvider 的 portal 呈現。Item 的 onSelect 支援滑鼠及鍵盤，使用 asChild 可接原生連結或 RouterLink。CheckboxItem、RadioItem 與 Sub 提供複合操作。',
    props: `Root.open / defaultOpen|boolean|— / false|受控與非受控開關狀態。\nRoot.onOpenChange|(open: boolean) => void|—|開關狀態變更。\nRoot.modal / dir|boolean / ltr 或 rtl|true / ltr|Modal 模式與文字方向。\nTrigger.asChild / disabled|boolean|false|組合自訂觸發元件或停用。\nContent.side / align|top / right / bottom / left；start / center / end|bottom / start|浮層方向與對齊。\nContent.sideOffset / alignOffset|number|5 / 0|與觸發點的位移。\nContent.avoidCollisions / collisionPadding|boolean / number 或各側數值|true / 8|碰撞避免及可用空間。\nContent.characterArt|CharacterArt / null|Theme|角色插槽，null 清空。\nContent.decoration|ReactNode|Theme|裝飾插槽。\nContent.showArrow|boolean|Theme / false|顯示浮層箭頭。\nContent 事件|DropdownMenuContentProps|—|Escape、外部互動、關閉焦點、循環導覽等 Radix 屬性。\nItem.asChild / disabled|boolean|false|接自訂節點或停用。\nItem.onSelect|(event: Event) => void|—|啟用項目；preventDefault 可維持選單開啟。\nItem.textValue|string|文字內容|自訂鍵盤字首搜尋文字。\nCheckboxItem.checked / onCheckedChange|boolean 或 indeterminate / callback|false|核取狀態與變更。\nRadioGroup.value / onValueChange|string / callback|—|單選值及變更。\nRadioItem.value / disabled|string / boolean|必填 / false|單選選項。\nSub.open / defaultOpen / onOpenChange|DropdownMenuSubProps|—|子選單開關狀態。\nSubTrigger / SubContent|DropdownMenuSubTriggerProps / DropdownMenuSubContentProps|—|子選單觸發、浮層及角色覆寫。\nGroup / Label / Separator|DropdownMenuGroupProps / DropdownMenuLabelProps / DropdownMenuSeparatorProps|—|群組、標題、分隔線與原生屬性。`,
    examples: [e('DropdownMenuActions','作品操作選單','操作、連結、停用與鍵盤。'),e('DropdownMenuOptions','核取、單選與子選單','切換篩選、排序及檢視。'),e('DropdownMenuCharacterArt','角色選單','設定預設、替換與清空後開啟選單。')],
    parts: 'dropdown-menu-trigger dropdown-menu dropdown-menu-layout dropdown-menu-items dropdown-menu-item dropdown-menu-item-indicator dropdown-menu-group dropdown-menu-label dropdown-menu-separator dropdown-menu-character-art dropdown-menu-decoration dropdown-menu-arrow',
    theme: 'dropdownMenu: { characterArt: { src: "./assets/cafe-character.webp" }, showArrow: true }', extension: 'Content 及 SubContent 共用主題插槽，可分別覆寫。使用 data-highlighted、data-disabled、data-state 與 data-item-kind 自訂狀態。--moe-menu-z-index、--moe-menu-radius、--moe-menu-min-width、--moe-menu-padding、--moe-menu-item-padding、--moe-menu-character-art-size 可覆寫；觸發器 asChild 接受可轉傳 ref 與事件的單一元件。', css: '[data-moe-owner="my-theme"][data-moe-part="dropdown-menu-character-art"] { width: 4rem; }'
  },
  {
    slug: 'popover', name: 'Popover', category: '導覽與標記', description: '在觸發器附近顯示可互動的浮層，例如快速編輯、篩選或選項面板。', usage: 'Root 控制開關與 modal 模式，Trigger 可接 Button，Content 可放入表單及操作元件，Close 關閉浮層。Anchor 可指定獨立的定位基準。',
    props: `Root.open / defaultOpen|boolean|— / false|開關狀態。\nRoot.onOpenChange|(open: boolean) => void|—|開關狀態變更。\nRoot.modal|boolean|false|是否限制焦點於浮層內。\nTrigger.asChild / Anchor.asChild / Close.asChild|boolean|false|組合原生或 React 元件。\nContent.side / align|top / right / bottom / left；start / center / end|bottom / center|浮層方向及對齊。\nContent.sideOffset / alignOffset|number|6 / 0|與定位基準的位移。\nContent.avoidCollisions / collisionPadding|boolean / number 或各側數值|true / 8|碰撞避免。\nContent.onOpenAutoFocus / onCloseAutoFocus|event callback|—|自訂開啟／關閉時的焦點。\nContent.onEscapeKeyDown / onInteractOutside|event callback|—|Escape 與外部互動事件。\nContent.aria-label / aria-labelledby|string|—|互動浮層的可及性名稱。\nContent.characterArt|CharacterArt / null|Theme|角色插槽。\nContent.decoration|ReactNode|Theme|裝飾插槽。\nContent.showArrow|boolean|Theme / true|顯示箭頭。\n其他屬性|PopoverContentProps / PopoverRootProps / PopoverTriggerProps / PopoverAnchorProps / PopoverCloseProps|—|承接 Radix 及原生屬性。`,
    examples: [e('PopoverForm','快速編輯','編輯欄位、儲存與取消。'),e('PopoverPlacement','定位及 Modal','切換定位方向、箭頭與 modal 浮層。'),e('PopoverCharacterArt','角色面板','設定角色後開啟面板。')],
    parts: 'popover-trigger popover popover-layout popover-body popover-character-art popover-decoration popover-arrow popover-close', theme: 'popover: { characterArt: { src: "./assets/curator.webp" }, showArrow: true }', extension: '浮層內可使用任何 Moe UI／原生表單元件。Content 的角色插槽與內容區獨立，使用 --moe-popover-z-index、--moe-popover-radius、--moe-popover-padding、--moe-popover-character-art-size 調整呈現。', css: '[data-moe-owner="my-theme"][data-moe-part="popover-character-art"] { width: 5rem; }'
  },
  {
    slug: 'tooltip', name: 'Tooltip', category: '導覽與標記', description: '在滑鼠移入或鍵盤聚焦時顯示簡短提示，支援簡易與 compound API。', usage: '簡易 Tooltip 以 content 提供文字、children 放置單一可聚焦觸發元件。多個提示可使用 Tooltip.Provider、Root、Trigger、Content 共用延遲行為。Tooltip 用於簡短說明，互動表單使用 Popover。',
    props: `content|ReactNode|必填|簡易 API 的提示內容。\nchildren|ReactElement|必填|單一可轉傳 ref、事件及 ARIA 的觸發器。\nopen / defaultOpen|boolean|— / false|開關狀態。\nonOpenChange|(open: boolean) => void|—|狀態變更。\ndelayDuration|number|700（Radix）|滑鼠移入後的延遲毫秒。\ndisableHoverableContent|boolean|false|移入提示內容時是否維持開啟。\nside / align|top / right / bottom / left；start / center / end|top / center|提示方向及對齊。\nsideOffset / alignOffset|number|6 / 0|定位位移。\navoidCollisions / collisionPadding|boolean / number 或各側數值|true / 8|碰撞避免。\ncharacterArt|CharacterArt / null|Theme|角色插槽，null 清空。\n${decoration}\nshowArrow|boolean|Theme / true|顯示箭頭。\nProvider.delayDuration / skipDelayDuration|number|700 / 300|compound 模式共用延遲及快速切換區間。\nRoot / Trigger / Content|TooltipRootProps / TooltipTriggerProps / TooltipContentProps|—|compound 介面繼承 Radix 屬性。`,
    examples: [e('TooltipBasic','滑鼠與鍵盤提示','滑鼠移入或 Tab 聚焦。'),e('TooltipCompound','共用延遲設定','共用 Provider，調整浮層位置及箭頭。'),e('TooltipCharacterArt','角色提示','切換角色，再移入按鈕或聚焦。')],
    parts: 'tooltip-trigger tooltip tooltip-body tooltip-character-art tooltip-decoration tooltip-arrow', theme: 'tooltip: { characterArt: { src: "./assets/cafe-character.webp" }, showArrow: true }', extension: '不要將必要的 icon button accessible name 只放在 Tooltip。透過 --moe-tooltip-background、--moe-tooltip-color、--moe-tooltip-radius、--moe-tooltip-character-art-size 及 --moe-tooltip-z-index 調整提示的配色、尺寸與疊層。', css: '[data-moe-owner="my-theme"][data-moe-part="tooltip-character-art"] { width: 2.5rem; }'
  },
  {
    slug: 'breadcrumbs', name: 'Breadcrumbs', category: '導覽與標記', description: '呈現目前頁面的階層式導覽路徑，保留 nav 與有序清單語意。', usage: '直接在 Breadcrumbs 中放入 Link 或文字節點，每個有效子節點自動建立 li 與分隔符號。目前頁面可在末項內加 aria-current="page"。可透過 aria-label 設定導覽名稱。',
    props: `children|ReactNode|—|依序排列的連結與目前頁內容。\nseparator|ReactNode|Theme / /|分隔符號，傳入 null 隱藏。\n${characterArt}\n${decoration}\n${native('nav')}`,
    examples: [e('BreadcrumbsBasic','階層導覽','首頁、作品、目前頁。'),e('BreadcrumbsSeparator','分隔符號與長文字','切換分隔符號並觀察長標題換行。'),e('BreadcrumbsCharacterArt','角色導覽','設定、替換及清空角色。')],
    parts: 'breadcrumbs breadcrumbs-list breadcrumbs-item breadcrumbs-separator breadcrumbs-character-art breadcrumbs-decoration', theme: 'breadcrumbs: { separator: "›", characterArt: { src: "./assets/cafe-character.webp" } }', extension: '每個子節點與分隔符號均有公開部位。--moe-breadcrumbs-gap、--moe-breadcrumbs-character-art-size 可控制間距與角色尺寸。Link 本身可透過 as 組合路由。', css: '[data-moe-owner="my-theme"][data-moe-part="breadcrumbs-character-art"] { width: 2em; }'
  },
  {
    slug: 'bottom-navigation', name: 'BottomNavigation', category: '導覽與標記', description: '適合窄版螢幕的主要頁面導覽，支援路由連結、一般操作按鈕、選取外觀及角色。', usage: '以 BottomNavigation.Item 組成導覽。value 或 defaultValue 控制目前項目，每個 Item 可使用 as={RouterLink} 或原生 button。選取項目具 aria-current="page"；不帶 value 的操作項目不會變更選取值。固定於頁底的位置由宿主排版控制。',
    props: `value / defaultValue|string|—|受控與非受控選取值。\nonValueChange|(value: string) => void|—|有效項目選取時呼叫。\nshowLabels|boolean|Theme / true|false 時非選取項目的文字視覺隱藏，仍保留可及性名稱。\n${characterArt}\n${decoration}\n${native('nav')}\nItem.as|ElementType|button|可組合連結或路由元件。\nItem.value / selected|string / boolean|— / 依 Root|目前項目值或實例覆寫選取狀態。\nItem.icon / children|ReactNode|—|圖示與文字標籤。\nItem.disabled|boolean|false|停用項目。\nItem.characterArt|CharacterArt / null|Theme|項目專用角色圖像。\nItem.decoration|ReactNode|Theme|項目裝飾。\nItem 其他屬性|BottomNavigationItemProps / ActionElementProps|—|依 as 承接原生及路由元件參數。`,
    examples: [e('BottomNavigationControlled','選取導覽','受控狀態與原生按鈕。'),e('BottomNavigationLinks','連結與操作','路由／連結、停用，以及不改變目前頁的操作按鈕。'),e('BottomNavigationCharacterArt','角色與個別項目','導覽列與個別項目各有角色插槽。')],
    parts: 'bottom-navigation bottom-navigation-items bottom-navigation-item bottom-navigation-icon bottom-navigation-label bottom-navigation-character-art bottom-navigation-item-character-art bottom-navigation-decoration bottom-navigation-item-decoration', theme: 'bottomNavigation: { showLabels: true, characterArt: { src: "./assets/curator.webp" } }, bottomNavigationItem: { characterArt: null }', extension: '以 data-selected、data-disabled、data-show-labels 設定選取與顯示樣式。--moe-bottom-navigation-height、--moe-bottom-navigation-character-art-size、--moe-bottom-navigation-item-character-art-size 支援主題密度與角色配置。', css: '[data-moe-owner="my-theme"][data-moe-part="bottom-navigation-item-character-art"] { width: 1.6rem; }'
  },
  {
    slug: 'link', name: 'Link', category: '導覽與標記', description: '提供具原生連結語意的文字導覽，支援路由元件與角色圖像。', usage: '預設產生 HTML anchor；使用 as 傳入 React Router Link 或其他轉傳 ref、ARIA 及事件的元件。停用時阻止一般連結啟用，並從 Tab 順序移除。',
    props: `as|ElementType|a|可組合的根節點，依 as 推導 props 與 ref。\nhref / to|string / 路由屬性|—|原生連結目標或自訂路由元件的屬性。\nunderline|LinkUnderline|Theme / always|always、hover 或 none。\nleading / trailing|ReactNode|—|前後方圖示或裝飾，輔助科技略過。\ndisabled|boolean|false|停用連結啟用。\n${characterArt}\n${decoration}\n其他屬性|ActionElementProps|—|依 as 承接原生屬性、事件、ARIA 與 ref。`,
    examples: [e('LinkStyles','文字連結與狀態','底線、前後圖示及 disabled。'),e('LinkNavigation','連結啟用事件','使用原生 href 並處理 click。'),e('LinkCharacterArt','角色立繪','在 Theme 預設、實例替換與清空之間切換。')],
    parts: 'link link-label link-leading link-trailing link-character-art link-decoration', theme: 'link: { underline: "hover", characterArt: { src: "./assets/cafe-character.webp" } }', extension: '透過 --moe-link-color、--moe-link-gap、--moe-link-character-art-size 調整色彩、間距及立繪大小。角色部位可獨立套用 CSS，自訂 theme 須用 data-moe-owner 限定作用範圍。', css: '[data-moe-owner="my-theme"][data-moe-part="link-character-art"] { width: 2em; }'
  },
  {
    slug: 'pagination', name: 'Pagination', category: '導覽與標記', description: '提供頁碼、前後頁與省略號的分頁導覽，支援受控、非受控與 URL 連結模式。', usage: 'count 是總頁數，page 搭配 onPageChange 由呼叫端控制，或使用 defaultPage。getPageHref 可產生實際 href；同時提供 onPageChange 時，一般點擊交由呼叫端導覽，修飾鍵點擊保留連結行為。count 為 0 時不顯示。',
    props: `count|number|必填|總頁數（非資料筆數）。\npage / defaultPage|number|— / 1|目前頁碼，自 1 起算，顯示時限制於有效範圍。\nonPageChange|(page: number) => void|—|切換至不同有效頁碼時呼叫。\ngetPageHref|(page: number) => string|—|產生每個可用頁碼的連結 URL。\ngetItemLabel|(type: PaginationItemType, page: number) => string|英文|自訂 accessible name 與語系。\nsiblingCount / boundaryCount|number|Theme / 1|目前頁左右及首尾固定頁碼數。\nshowFirstLast|boolean|Theme / false|顯示第一頁與最後一頁按鈕。\ndisabled|boolean|false|停用全部頁碼操作。\nsize|ControlSize|Theme / md|分頁尺寸。\n${characterArt}\n${decoration}\n${native('nav')}`,
    examples: [e('PaginationControlled','受控分頁','操作頁碼、首尾、前後頁與狀態。'),e('PaginationVariants','不同分頁密度與連結','非受控、真實 href 與停用狀態。'),e('PaginationCharacterArt','分頁角色立繪','切換角色時保留當前頁碼。')],
    parts: 'pagination pagination-list pagination-item pagination-ellipsis pagination-character-art pagination-decoration', theme: 'pagination: { size: "sm", siblingCount: 1, characterArt: { src: "./assets/curator.webp" } }', extension: '每個操作項目有 data-type，當前頁有 aria-current="page"；使用 CSS tokens 調整 --moe-pagination-item-size、--moe-pagination-gap、--moe-pagination-character-art-size。nav 的 aria-label 可自行翻譯。', css: '[data-moe-owner="my-theme"][data-moe-part="pagination-character-art"] { width: 3rem; }'
  },
  {
    slug: 'avatar', name: 'Avatar', category: '導覽與標記', description: '呈現使用者、品牌、作品頭像及圖片失效時的替代內容，並支援附加角色圖像。', usage: 'src 為主要頭像來源，alt 提供替代文字，fallback 自訂無圖片或圖片讀取失敗的內容。角色圖像使用額外部位，可由 Theme 控制其位置及大小。',
    props: `src / alt|string|— / 空字串|主要頭像來源及替代文字。\nfallback|ReactNode|alt 首字元或 ●|沒有有效圖片時的替代內容。\nimageProps|ComponentPropsWithRef<"img">|—|主要圖片的原生屬性、事件與 ref，src、alt 由 Avatar 控制。\nsize|LayoutLength|Theme / --moe-avatar-size|CSS 尺寸或數字 px。\nshape|AvatarShape|Theme / circle|circle、rounded、square。\n${characterArt}\n${decoration}\n${native('span')}`,
    examples: [e('AvatarShapes','尺寸與形狀','顯示三種頭像外框。'),e('AvatarFallback','圖片失效與替代內容','按下按鈕模擬圖片失效，再更換回原圖。'),e('AvatarCharacterArt','角色立繪與頭像','頭像與角色圖像使用獨立部位。')],
    parts: 'avatar avatar-media avatar-image avatar-fallback avatar-character-art avatar-decoration', theme: 'avatar: { size: 64, shape: "rounded", characterArt: { src: "./assets/cafe-character.webp" } }', extension: 'avatar-media 負責裁切主要圖片，角色圖像可獨立定位，預設在右下角。--moe-avatar-size、--moe-avatar-radius、--moe-avatar-background、--moe-avatar-character-art-size 可全域覆寫。', css: '[data-moe-owner="my-theme"][data-moe-part="avatar-character-art"] { inset-inline-end: 0; inset-block-end: 0; width: 40%; }'
  },
  {
    slug: 'chip', name: 'Chip', category: '導覽與標記', description: '呈現類別標籤、可選取篩選條件及可移除項目。', usage: 'children 放置標籤內容。onClick 啟用原生 button，selected 可綁定選取狀態。onRemove 額外產生獨立的移除按鈕，removeLabel 提供可及性名稱。',
    props: `children|ReactNode|—|標籤文字或內容。\nvariant|ChipVariant|Theme / outlined|filled 或 outlined。\ntone|FeedbackTone|Theme / neutral|語意色。\nsize|ControlSize|Theme / md|尺寸。\nselected|boolean|—|選取外觀，具有 onClick 時映射至 aria-pressed。\nonClick|MouseEventHandler<HTMLButtonElement>|—|啟用主操作按鈕。\nonRemove|MouseEventHandler<HTMLButtonElement>|—|顯示獨立移除按鈕，交由呼叫端更新資料。\nremoveLabel|string|Remove|移除操作的可及性名稱。\ndisabled|boolean|false|停用主操作與移除。\nleading|ReactNode|—|前置圖示。\n${characterArt}\n${decoration}\n${native('span')}`,
    examples: [e('ChipVariants','標籤外觀','尺寸、語意色、選取與停用。'),e('ChipActions','選取與移除','獨立主操作、移除按鈕及狀態。'),e('ChipCharacterArt','角色篩選標籤','角色更換與清空時保留選取狀態。')],
    parts: 'chip chip-content chip-label chip-leading chip-remove chip-character-art chip-decoration', theme: 'chip: { size: "sm", variant: "filled", characterArt: { src: "./assets/cafe-character.webp" } }', extension: 'Chip 主操作與移除 button 是兄弟元素。需要連結式標籤時，可將純展示 Chip 放入 Link，保留原生連結語意。使用 data-selected、data-variant、data-tone、data-size 或 data-disabled 自訂狀態，並以 --moe-chip-radius、--moe-chip-height-sm/md/lg、--moe-chip-character-art-size 調整尺寸。', css: '[data-moe-owner="my-theme"][data-moe-part="chip-character-art"] { width: 2em; }'
  },
  {
    slug: 'container', name: 'Container', category: '排版元件', description: '限制內容區域的寬度，提供水平留白與置中排版。', usage: '使用 maxWidth 指定寬度上限，fluid 可取消上限。padding 控制水平留白，支援 Theme spacing token、CSS 長度及數字 px。',
    props: `maxWidth|ContainerWidth|lg|最大寬度，sm / md / lg / xl 對應 Theme 寬度 token，none 取消上限。\nfluid|boolean|false|使用完整的可用寬度，仍保留 padding。\npadding|Spacing|md|水平留白。\nchildren|ReactNode|—|容器內容。\n${native('div')}`,
    examples: [e('ContainerCentered','限制內容寬度','限定寬度並水平置中。'),e('ContainerFluid','流動容器','切換 fluid，觀察寬度及留白。'),e('ContainerTheme','Theme 預設排版','由自訂 Theme 提供最大寬度及間距。')],
    parts: 'container', theme: 'container: { maxWidth: "md", padding: "lg" }', extension: 'Theme 可透過 components.container 設定 maxWidth、fluid 及 padding，亦可覆寫 --moe-container-sm、--moe-container-md、--moe-container-lg、--moe-container-xl 及 spacing tokens。CSS 可使用 data-fluid 選取流動容器。', css: '[data-moe-owner="my-theme"][data-moe-part="container"] {\n  --moe-container-max-width: 60rem;\n  --moe-container-padding: clamp(1rem, 3vw, 2rem);\n}'
  },
  {
    slug: 'stack', name: 'Stack', category: '排版元件', description: '使用 Flexbox 組合一維的內容排列、間距及對齊。', usage: 'direction 支援單一方向或 Responsive 斷點物件，gap 支援 spacing token 與 CSS 長度。使用 align、justify、wrap 調整內容排列。',
    props: `direction|Responsive<StackDirection>|column|水平、垂直或反向方向，可依斷點切換。\ngap|Spacing|md|子元素之間的距離。\nalign|CSSProperties["alignItems"]|stretch|交叉軸對齊。\njustify|CSSProperties["justifyContent"]|flex-start|主軸的排列方式。\nwrap|boolean|false|是否允許換行。\nchildren|ReactNode|—|子元素。\n${native('div')}`,
    examples: [e('StackDirectionExample','水平與垂直排列','點擊按鈕切換方向。'),e('StackResponsiveExample','響應式工具列','寬度低於 sm 時垂直排列，較寬時改為水平。'),e('StackWrapExample','換行與間距','切換 wrap，觀察窄容器內的操作鈕。')],
    parts: 'stack', theme: 'stack: { gap: "lg", direction: { base: "column", sm: "row" } }', extension: 'Theme 可定義預設方向、間距與對齊方式。方向透過 CSS media queries 生效，無需在瀏覽器重新渲染元件。data-wrap 表示是否允許換行。可在 CSS 覆寫 --moe-stack-gap、--moe-stack-align、--moe-stack-justify 及 --moe-stack-direction（含 -sm、-md、-lg、-xl 後綴）。', css: '[data-moe-owner="my-theme"][data-moe-part="stack"] { --moe-stack-gap: var(--moe-space-lg); }'
  },
  {
    slug: 'grid', name: 'Grid', category: '排版元件', description: '使用 CSS Grid 形成響應式欄列、可依容器寬度自動排列的作品網格及跨距版型。', usage: '可用 columns 指定固定或響應式欄數，minItemWidth 則依容器可用寬度自動排列。當同層同時提供 columns 與 minItemWidth 時優先使用 columns。Grid.Item 可控制欄列跨距。',
    props: `columns|Responsive<number>|1|固定欄數或斷點欄數，正整數。\nminItemWidth|LayoutLength|—|自動欄數的最小項目寬度；未指定 columns 時生效。\ngap|Spacing|md|欄列共同間距。\nrowGap / columnGap|Spacing|gap|分別覆寫列與欄的間距。\nalign|CSSProperties["alignItems"]|stretch|項目垂直方向對齊。\njustify|CSSProperties["justifyItems"]|stretch|項目水平方向對齊。\nGrid.Item.colSpan|Responsive<number / "full">|auto|欄跨距；full 佔據完整一列，可依斷點設定。\nGrid.Item.rowSpan|Responsive<number>|auto|列跨距，可依斷點設定。\n其他屬性|ComponentPropsWithRef<"div">|—|Grid 與 Grid.Item 均承接原生 HTML 屬性、事件與 ref。`,
    examples: [e('GridResponsiveExample','響應式欄數','隨螢幕寬度變為一、二或三欄。'),e('GridAutoExample','依可用寬度自動排列','縮小 Container，Grid 自動重新排列。'),e('GridSpansExample','欄列跨距','切換焦點作品的欄跨距，並展示 rowSpan 與 full。')],
    parts: 'grid grid-item', theme: 'grid: { columns: { base: 1, sm: 2, lg: 3 }, gap: "lg" }, gridItem: { colSpan: 1 }', extension: '可透過 components.grid 與 components.gridItem 提供預設欄數、間距與跨距。Responsive 使用 base、sm（36rem）、md（54rem）、lg（72rem）、xl（90rem）斷點。省略斷點沿用上一個值。data-layout 為 columns 或 auto；CSS 可自訂 --moe-grid-gap、--moe-grid-columns 等變數。', css: '[data-moe-owner="my-theme"][data-moe-part="grid"] { --moe-grid-gap: var(--moe-space-lg); }'
  },
  {
    slug: 'list', name: 'List', category: '排版元件', description: '以原生清單語意呈現多筆作品、設定或其他資料，搭配 ListItem 組合內容及操作。', usage: '預設使用 ul，可指定 as="ol" 取得有序清單。ListItem 的 leading、children 與 trailing 分別放置圖示、內容及操作。可點擊項目使用 Button 或連結，selected 可表達選取外觀。characterArt 可在整份清單旁顯示角色立繪。',
    props: `as|ul / ol|ul|原生清單元素。\ndensity|ListDensity|comfortable|項目的間距密度，compact 較緊湊。\ndivider|boolean|false|在項目之間顯示分隔線。\ngap|Spacing|none|項目之間的距離。\nmarkers|boolean|ul: false / ol: true|顯示原生清單項目符號或序號。\n${characterArt}\nListItem.leading|ReactNode|—|前方圖示、封面或自訂內容。\nListItem.trailing|ReactNode|—|尾端標記或操作。\nListItem.selected|boolean|false|顯示選取外觀，不改變 li 的原生語意。\nListItem.decoration|ReactNode|Theme|自訂裝飾，null 可取消。\nListItem.children|ReactNode|—|主要內容。\n其他屬性|ListProps / ListItemProps|—|List 承接 ul 或 ol 屬性與 ref，ListItem 承接 li 屬性與 ref。`,
    examples: [e('ListBasicExample','作品清單與插槽','使用 leading 封面、內容及 trailing 狀態。'),e('ListMarkersExample','有序清單與密度','切換有序、無序及密度，保留原生清單語意。'),e('ListSelectionExample','選取狀態與操作','使用 Button 管理選取狀態並呈現 selected 外觀。'),e('ListCharacterArtExample','清單角色立繪','切換 Theme 預設立繪、實例角色與無立繪狀態。')],
    parts: 'list-layout list list-character-art list-item list-item-layout list-item-leading list-item-content list-item-trailing list-item-decoration', theme: 'list: { density: "compact", divider: true, gap: "xs", characterArt: { src: "./assets/curator.webp" } }, listItem: { decoration: <span>✦</span> }', extension: '透過 components.list 設定清單密度、分隔線、間距、標記與角色立繪，components.listItem 可提供純視覺裝飾。list-layout 管理清單與立繪排列，list-character-art 是角色圖部位。未指定 characterArt 時沿用 Theme，null 取消立繪。原生 ul 或 ol 仍接收 ref、className、style 及其他屬性。利用 data-has-character-art、data-density、data-divider、data-markers、data-selected 及公開 parts 改變外觀。', css: '[data-moe-owner="my-theme"][data-moe-part="list-item-layout"] { border-radius: 1.25rem; }\n[data-moe-owner="my-theme"][data-moe-part="list-item"][data-selected="true"] > [data-moe-part="list-item-layout"] { outline: 1px solid var(--moe-accent); }'
  },
  {
    slug: 'button', name: 'Button', category: '基礎元件', description: '觸發操作、提交表單或前往其他介面。', usage: '以 variant 表達操作的重要程度，使用 loading 表示處理中並自動停用操作。使用 as="a" 或 as={RouterLink} 產生具連結語意的按鈕，接受對應根節點的 props 與 ref。',
    props: `as|ElementType|button|根節點，可使用 a 或自行匯入的 Router Link。\nvariant|ButtonVariant (primary / secondary / quiet / destructive)|Theme / secondary|操作的視覺層級。\n${buttonSize}\nloading|boolean|false|顯示 spinner 並設定 aria-busy，停用目前操作。\nleading / trailing|ReactNode|—|文字前後的圖示。\n${decoration}\ntype|button / submit / reset|button|原生 button 根節點的預設類型。\ndisabled|boolean|false|原生 button 使用 disabled；其他根節點設定 aria-disabled、移出 Tab 順序並阻止啟用。\nchildren|ReactNode|—|按鈕內容。\n其他屬性|ActionElementProps<T>|—|由 as 推導根節點的屬性，如 href、to、ref 和事件。`,
    examples: [e('ButtonVariants','操作層級','四種 variant 依照操作語意呈現。'),e('ButtonSizes','尺寸與裝飾','前後圖示、尺寸、實例裝飾及清空裝飾。'),e('ButtonStates','處理中與停用','點選收藏可切換狀態。'),e('ButtonLinks','使用連結作為根節點','可操作的連結會增加次數，disabled 與 loading 連結皆不會執行事件。'),e('ButtonThemeDefaults','Theme 預設外觀與密度','以 ButtonOptions、IconButtonOptions 與尺寸 tokens 提供預設值，實例可以覆寫。')],
    parts: 'button button-content button-leading button-trailing button-spinner button-decoration', theme: 'button: { variant: "primary", size: "sm", decoration: <span>✦</span> }', extension: 'ButtonOptions 提供 variant、size、decoration 的 Theme 預設值。以 --moe-control-height-*、--moe-button-padding-*、--moe-button-font-size-* 控制尺寸。as 採用根節點的語意，第三方元件須轉傳 ref、ARIA、data attributes 及事件。停用連結使用 data-disabled，設定樣式時亦可對應 :disabled。', css: 'border-radius: 2rem; letter-spacing: .04em;'
  },
  {
    slug: 'icon-button', name: 'IconButton', category: '基礎元件', description: '用圖示提供收藏、編輯、關閉等精簡操作。', usage: '每個 IconButton 都需要 aria-label，切換型操作可搭配 aria-pressed。可用 as 指定具連結語意的根節點。',
    props: `as|ElementType|button|實際根節點。\nicon|ReactNode|必填|按鈕圖示。\naria-label|string|必填|可存取的操作名稱。\nvariant|ButtonVariant (primary / secondary / quiet / destructive)|Theme / quiet|操作層級。\n${buttonSize}\nloading / disabled|boolean|false|處理中或停用。\n${decoration}\n其他屬性|ButtonProps<T>|—|繼承 Button（排除 children、leading、trailing），依 as 推導連結屬性與 ref。`,
    examples: [e('IconButtonActions','圖示操作','收藏、編輯與刪除。'),e('IconButtonToggle','收藏開關','以 aria-pressed 表達切換狀態。'),e('IconButtonSizes','尺寸與狀態','三種尺寸、loading 與 disabled。'),e('IconButtonLink','圖示連結與停用','使用原生連結，保留 aria-label 與停用行為。')],
    parts: 'button icon-button-icon button-content button-spinner button-decoration', theme: 'iconButton: { variant: "secondary", size: "sm", decoration: <span>✧</span> }', extension: 'IconButtonOptions 提供 variant、size、decoration 預設值。未設定尺寸及裝飾時沿用 Button 的 Theme 預設值，variant 預設 quiet。可透過 data-moe-icon-button 區別一般按鈕。', css: 'border-radius: 50%;'
  },
  {
    slug: 'card', name: 'Card', category: '基礎元件', description: '將作品封面、資訊、操作與角色插圖組成一個區塊。', usage: '依需求組合 Card.Header、Cover、Body、Footer、Actions。使用 Card.ActionArea 讓封面與內容成為一個可操作的區域，獨立收藏按鈕等互動元件放在 ActionArea 的同層。padding="none" 搭配 Cover 及 Body 可建立滿版封面。',
    props: `variant|CardVariant|Theme / elevated|elevated、outlined、flat 的框線與陰影外觀。\npadding|Spacing|Theme / --moe-card-padding|外框留白，none 取消 padding。\n${characterArt}\n${decoration}\nchildren|ReactNode|—|卡片內容。\n${native('article')}\nCard.Header / Body / Footer.padding|Spacing|--moe-card-section-padding|個別區塊的留白。\nCard.Cover.aspectRatio|CSSProperties["aspectRatio"]|—|封面比例，如 16 / 9。\nCard.Cover.fit|CSSProperties["objectFit"]|cover|封面圖片填滿或保留完整內容。\nCard.ActionArea.as|ElementType|button|整個區塊的根節點，可為 a 或路由連結。\nCard.ActionArea.layout|CardActionLayout|vertical|垂直／水平排列封面與內容。\nCard.ActionArea.disabled|boolean|false|停用操作，遵循 ActionElementProps。\nCard.ActionArea 其他屬性|CardActionAreaProps<T>|—|依 as 推導根節點的屬性。\nCard.Header / Cover / Body / Footer / Actions 其他屬性|ComponentPropsWithRef<"div">|—|原生 div 的屬性、style、ref 與事件。`,
    examples: [e('CardCover','作品封面','以封面、作品資訊及狀態組成卡片。'),e('CardActions','資訊與操作','將操作放在 Actions 區域。'),e('CardCharacterArt','角色插圖','以 characterArt 插入原創角色。'),e('CardVariants','封面與版型選項','Theme 預設 outlined 與 padding none，實例可覆寫 variant、padding、封面比例及 fit。'),e('CardInteractive','整張卡片可操作','點擊卡片可瀏覽作品，收藏是獨立的同層操作；停用卡片不執行連結。')],
    parts: 'card card-header card-cover card-body card-footer card-actions card-action-area card-character-art card-decoration', theme: 'card: { variant: "outlined", padding: "none", characterArt: { src: "./assets/curator.webp" }, decoration: <span>✦</span> }', extension: 'CardOptions 設定 variant、padding 及視覺插槽。使用 --moe-card-padding、--moe-card-section-padding、--moe-card-shadow、--moe-card-border、--moe-cover-radius 調整卡片。ActionArea 提供 data-layout 及 data-disabled，可另外調整連結的 hover 與 focus-visible。', css: 'border-width: 2px; border-radius: 1.25rem;'
  },
  {
    slug: 'tabs', name: 'Tabs', category: '基礎元件', description: '在同一區域切換不同分類或資訊面板。', usage: 'Root 管理選取值，List 放置 Trigger，各 Content 以 value 對應觸發項目。',
    props: `Root.value / defaultValue|string|—|受控或初始選取值。\nRoot.onValueChange|(value: string) => void|—|切換回呼。\nRoot.orientation|horizontal / vertical|Theme|版型方向。\nRoot.activationMode|automatic / manual|automatic|鍵盤焦點是否立即啟用。\nRoot.dir|ltr / rtl|—|文字方向。\nList.loop|boolean|true|鍵盤焦點循環。\nTrigger.value|string|必填|對應面板。\nTrigger.label|string|—|交由 Theme 渲染的標籤。\nTrigger.count|number|—|交由 Theme 渲染的數量。\nTrigger.children|ReactNode|—|自訂標籤內容。\nTrigger.disabled|boolean|false|停用分頁。\nContent.value|string|必填|對應 Trigger。\nContent.forceMount|true|—|保持面板掛載。\n其他屬性|Radix Tabs props|—|各部件繼承對應 primitive 的 props（含 asChild、ref）。`,
    examples: [e('TabsBasic','狀態分類','切換作品分類，外部 Theme 可渲染 count。'),e('TabsControlled','受控分頁','以 state 或外部按鈕切換。'),e('TabsCustom','自訂 Trigger','使用 children 與停用狀態。')],
    parts: 'tabs tab-list tab tab-panel', theme: 'tabs: { layout: "rail", renderLabel: ({ label, count }) => <span>✧ {label} {count}</span> }', extension: 'renderLabel 可改變每個標籤的結構。rail 於寬螢幕轉為直向分頁，狀態可用 data-state 選取。', css: '[data-moe-owner="my-theme"][data-moe-part="tab"][data-state="active"] { border-bottom: 3px solid currentColor; }'
  },
  {
    slug: 'dialog', name: 'Dialog', category: '基礎元件', description: '顯示表單、確認操作或帶有原創角色立繪的情境式對話框。', usage: '使用 Root、Trigger、Content、Title、Description 和 Actions 組合對話框。請保留可存取的標題。',
    props: `Root.open / defaultOpen|boolean|false|受控或初始開關。\nRoot.onOpenChange|(open: boolean) => void|—|開關狀態回呼。\nRoot.modal|boolean|true|模態行為。\nTrigger / Close.asChild|boolean|false|使用既有元件作為觸發或關閉按鈕。\nContent.characterArt|DialogCharacterArt / null|Theme|自訂角色立繪或吉祥物圖像，包含 side 位置設定；null 可取消。\nContent.presentation|DialogPresentation (standard / stage)|Theme / standard|預設或舞台風格。\nContent.closeLabel|string|Close dialog|關閉按鈕的可存取名稱。\nContent.showClose|boolean|true|是否顯示右上關閉按鈕。\nContent.onEscapeKeyDown / onPointerDownOutside / onInteractOutside|event handler|—|關閉互動事件。\nContent.onOpenAutoFocus / onCloseAutoFocus|event handler|—|焦點控制。\nDescription.visuallyHidden|boolean|false|保留語意而視覺隱藏。\nTitle / Description / Actions|ReactNode children|—|標題、說明與操作。\n其他屬性|Radix Dialog props|—|各部件繼承對應 primitive，Content 排除 asChild、forceMount。`,
    examples: [e('DialogDefault','Theme 預設立繪','開啟後可看到目前主題的角色與表單。'),e('DialogCharacterArt','替換角色與版型','以 characterArt 指定立繪與 side 位置，並使用 presentation 調整整體版型。'),e('DialogPlain','取消角色插圖','傳入 characterArt={null} 作為一般確認視窗。')],
    parts: 'dialog dialog-overlay dialog-layout dialog-content dialog-character-art dialog-title dialog-description dialog-close dialog-actions dialog-trigger dialog-action-close', theme: 'dialog: { characterArt: { src: "./assets/curator.webp", alt: "觀星館員", side: "left" }, presentation: "stage" }', extension: '可在 Theme 統一指定原創角色與立繪位置（characterArt.side），實例則可覆寫或取消。CSS 可調整 dialog-layout、dialog-character-art 與 dialog-overlay。Portal 由 ThemeProvider 管理。', css: '[data-moe-owner="my-theme"][data-moe-part="dialog-character-art"] { align-self: end; }'
  },
  {
    slug: 'field', name: 'Field', category: '表單元件', description: '組合欄位標籤、描述、錯誤資訊與控制項。', usage: 'Field 透過 context 將 id、aria-describedby、invalid、required、disabled 傳給內部的 Moe UI 控制項。',
    props: `label / description / error|ReactNode|—|標籤、提示與錯誤。\ncontrolId|string|自動產生|控制項 ID，與 label 關聯。\nrequired / disabled / invalid|boolean|false|欄位狀態，error 存在時自動 invalid。\nlayout|stacked / inline|stacked|上下或橫向排列。\n${decoration}\nchildren|ReactNode|—|輸入控制項。\n${native('div')}`,
    examples: [e('FieldBasic','標籤與提示','自動建立 label 和描述關聯。'),e('FieldError','驗證錯誤','error 會同步更新控制項無效狀態。'),e('FieldInline','橫向排列與停用','適用 Switch 等小型控制項。')],
    parts: 'field field-label field-required field-control field-description field-error field-decoration', theme: 'field: { decoration: <span>✦</span> }', extension: '自訂控制項可以呼叫 useFieldControl(props)，將回傳的 attributes 傳給實際可聚焦的 input 或 button，使用 invalid 套用視覺狀態。', css: '[data-moe-owner="my-theme"][data-moe-part="field-label"] { font-weight: 700; }'
  },
  {
    slug: 'input', name: 'Input', category: '表單元件', description: '單行文字、數字、日期等原生 input 的主題化外觀。', usage: '搭配 Field 提供標籤與驗證資訊。可直接使用 value、onChange、type 等原生屬性。',
    props: `${control}\nhtmlSize|number|—|原生 input.size 屬性。\nleading / trailing|ReactNode|—|前後內容。\ntype|string|text|原生輸入類型。\n${textControl}\n其他屬性|ComponentPropsWithRef<"input">|—|承接其餘原生屬性（size 除外）。`,
    examples: [e('InputBasic','搜尋輸入框','使用 leading 放置搜尋圖示。'),e('InputSizes','尺寸與後綴','三種大小與 trailing。'),e('InputControlled','即時驗證','輸入文字，查看長度及錯誤提示。')],
    parts: 'input input-control input-leading input-trailing input-decoration', theme: 'input: { decoration: <span>✧</span> }', extension: '外框與實際 input 分開標記，透過 input-control 設定字體、字色，外框可搭配 data-invalid、data-readonly 或 :focus-within。', css: 'border-radius: 1.5rem;'
  },
  {
    slug: 'textarea', name: 'Textarea', category: '表單元件', description: '供劇情筆記、作品心得等多行文字使用。', usage: '支援原生 textarea 的 rows、maxLength、resize 與 controlled value。',
    props: `${control}\nrows|number|3|可見行數。\ncols / maxLength / minLength|number|—|原生欄位限制。\n${textControl}\n${native('textarea')}`,
    examples: [e('TextareaBasic','多行心得','設定初始高度。'),e('TextareaStates','唯讀與停用','展示兩種不可編輯狀態。'),e('TextareaControlled','字數計算','輸入時即時更新字數。')],
    parts: 'textarea textarea-control textarea-decoration', theme: 'textarea: { decoration: <span>✧</span> }', extension: 'textarea-control 是原生 textarea，可覆寫 resize、line-height、min-height，外框則由 textarea 部位控制。', css: '[data-moe-owner="my-theme"][data-moe-part="textarea-control"] { resize: vertical; line-height: 1.8; }'
  },
  {
    slug: 'select', name: 'Select', category: '表單元件', description: '從選項清單中選取單一值，支援自訂下拉樣式與內容。', usage: '簡單需求使用 Select(options)，需要群組或自訂選項時使用 Root、Trigger、Content、Item 等組合介面。',
    props: `options|readonly SelectOption[]|必填|選項包含 value、label、disabled。\nvalue / defaultValue|string|—|受控或初始值。\nonValueChange|(value: string) => void|—|選取回呼。\nopen / defaultOpen|boolean|false|下拉開關控制。\nonOpenChange|(open: boolean) => void|—|下拉狀態回呼。\nname / form / dir / autoComplete|string|—|原生表單與文字方向。\nrequired / disabled|boolean|Field|必要及停用狀態。\nplaceholder|ReactNode|—|未選取提示。\nindicator|ReactNode|Theme / ⌄|下拉箭頭。\n${control}\nid / className / style / ref / ARIA|Native props|—|套用至 Trigger。\ncontentProps|SelectContentProps|—|Content 的位置及事件屬性。\nRoot / Trigger / Value|Radix props|—|分別管理狀態、觸發器及顯示值。\nContent.position / sideOffset / align|item-aligned / popper, number, alignment|popper / 5 / start|選單定位。\nItem.value / disabled / textValue|string / boolean / string|—|選項的值、狀態及搜尋文字。\nItem.leading / indicator|ReactNode|— / Theme|選項圖示及選取標記。\nGroup / Label / Separator|Radix props|—|選項分組、標題及分隔線。\n其他部件屬性|Radix Select props|—|承接對應 primitive，Trigger、Item 排除 asChild，Content 排除 asChild、forceMount。`,
    examples: [e('SelectBasic','選項陣列','直接用 options 建立選單。'),e('SelectControlled','受控值','切換語言並顯示選中的值。'),e('SelectCompound','分組與自訂選項','使用 compound API 插入圖示及分組。')],
    parts: 'select-trigger select-value select-indicator select-content select-viewport select-item select-item-text select-item-leading select-item-indicator select-group select-label select-separator select-scroll-up select-scroll-down select-decoration', theme: 'select: { indicator: "✧", itemIndicator: "♥", decoration: <span>✦</span> }', extension: 'Trigger 與下拉選單可分別調整，利用 data-highlighted、data-state、data-disabled 自訂選項樣式。下拉內容透過 ThemeProvider portal 保持主題。', css: 'border-radius: 1.25rem;'
  },
  {
    slug: 'checkbox', name: 'Checkbox', category: '表單元件', description: '表示可獨立複選的布林或部分選取狀態。', usage: '搭配 Field 的 inline 版型。使用 indeterminate 表示清單中只有部分項目被選取。',
    props: `${checked('boolean / "indeterminate"')}\n${control}\ncheckedIndicator|ReactNode|Theme / ✓|選取圖示。\nindeterminateIndicator|ReactNode|Theme / −|部分選取圖示。\n其他屬性|Radix Checkbox Root props|—|承接 ref、ARIA、事件等，排除 asChild、children。`,
    examples: [e('CheckboxBasic','複選欄位','展示未選取、已選取及停用。'),e('CheckboxMixed','部分選取','以 controlled state 處理三態。'),e('CheckboxIndicators','自訂指示符號','覆寫兩種狀態圖示並展示 invalid。')],
    parts: 'checkbox checkbox-indicator checkbox-check checkbox-mixed checkbox-decoration', theme: 'checkbox: { checkedIndicator: "♥", indeterminateIndicator: "✧", decoration: <span>✦</span> }', extension: '以 data-state="checked"、"unchecked"、"indeterminate" 配合自訂 indicator 實作不同外觀。', css: 'border-radius: 50%;'
  },
  {
    slug: 'switch', name: 'Switch', category: '表單元件', description: '立即切換設定的開關元件。', usage: '適合公開收藏、自動更新或顯示模式等二元設定，應搭配文字標籤。',
    props: `${checked('boolean')}\n${control}\nthumb|ReactNode|Theme|滑塊中的自訂內容。\n其他屬性|Radix Switch Root props|—|承接 ref、ARIA、事件等，排除 asChild、children。`,
    examples: [e('SwitchBasic','開關設定','非受控開關搭配 Field。'),e('SwitchControlled','自訂滑塊','依狀態切換日月圖示。'),e('SwitchSizes','尺寸及停用','三種尺寸與 disabled。')],
    parts: 'switch switch-thumb switch-decoration', theme: 'switch: { thumb: "✿", decoration: <span>✦</span> }', extension: '透過 switch-thumb 調整滑塊，data-state="checked" 控制選取後的樣式。', css: '[data-moe-owner="my-theme"][data-moe-part="switch-thumb"] { border-radius: 35%; }'
  },
  {
    slug: 'badge', name: 'Badge', category: '回饋元件', description: '顯示作品狀態、分類、標記或簡短提示。', usage: '根據語意使用 tone，各種尺寸可嵌入列表、卡片與文字。',
    props: `${tone('neutral')}\n${size}\nicon|ReactNode|Theme|前置圖示。\n${decoration}\nchildren|ReactNode|—|標籤內容。\n${native('span')}`,
    examples: [e('BadgeTones','語意色彩','五種 tone。'),e('BadgeSizes','尺寸與圖示','不同大小及語意圖示。'),e('BadgeDecoration','自訂裝飾','增加一個跨出邊框的星形。')],
    parts: 'badge badge-icon badge-label badge-decoration', theme: 'badge: { icon: "✧", decoration: <span>✦</span> }', extension: '利用 data-tone 與 badge-decoration 調整狀態色彩、邊框與裝飾。--moe-badge-radius 與 --moe-badge-font-weight 可統一設定標籤輪廓及字重。', css: 'border-radius: .35rem;'
  },
  {
    slug: 'alert', name: 'Alert', category: '回饋元件', description: '在內容區域中呈現持續顯示的通知、警告及錯誤。', usage: '可使用 title、children 與 actions 呈現狀態及後續操作。即時訊息可指定 announce。',
    props: `${feedback('info')}\ntitle|ReactNode|—|通知標題。\nchildren|ReactNode|—|通知內容。\nactions|ReactNode|—|操作區域。\nannounce|off / polite / assertive|off|設定 status 或 alert role。\n其他屬性|ComponentPropsWithRef<"div">|—|承接原生 div 屬性（title 除外）。`,
    examples: [e('AlertTones','通知層級','顯示資訊、成功、警告及錯誤。'),e('AlertActions','可操作通知','按下知道了可收合通知。'),e('AlertCharacterArt','角色通知','用立繪替代語意圖示。')],
    parts: 'alert alert-icon alert-character-art alert-body alert-title alert-description alert-actions alert-decoration', theme: 'alert: { characterArt: { src: "./assets/curator.webp" }, icon: "✦", decoration: <span>✧</span> }', extension: 'characterArt 優先於 icon，可用角色與文字呈現通知。利用 data-tone 設定不同語意色。', css: 'border-inline-start-width: 5px;'
  },
  {
    slug: 'loading', name: 'Loading', category: '回饋元件', description: '表示資料讀取或非同步作業正在進行。', usage: '預設 spinner，亦可用主題圖示或角色插圖表達載入狀態，預設 role=status。',
    props: `label|ReactNode|Loading…|載入中的文字。\n${size}\n${characterArt}\nindicator|ReactNode|Theme / spinner|自訂載入圖示。\n${decoration}\n其他屬性|ComponentPropsWithRef<"div">|—|承接原生 div 屬性（children 除外）。`,
    examples: [e('LoadingSizes','不同尺寸','小、中、大載入狀態。'),e('LoadingIndicator','自訂指示符號','使用星形替代 spinner。'),e('LoadingCharacterArt','角色載入提示','使用角色插圖搭配說明。')],
    parts: 'loading loading-spinner loading-indicator loading-character-art loading-label loading-decoration', theme: 'loading: { indicator: "✦", characterArt: { src: "./assets/cafe-character.webp" } }', extension: '透過 loading-spinner 自訂動畫，或直接替換 indicator／characterArt。characterArt 優先於 indicator。', css: '[data-moe-owner="my-theme"][data-moe-part="loading-spinner"] { border-style: dotted; }'
  },
  {
    slug: 'empty-state', name: 'EmptyState', category: '回饋元件', description: '當收藏、搜尋結果或紀錄沒有資料時，提供提示及下一步操作。', usage: '提供 title、description 及 actions，預設接受目前 Theme 的角色插圖。',
    props: `title|ReactNode|必填|空狀態標題。\ndescription|ReactNode|—|說明文字。\nactions|ReactNode|—|後續操作。\n${characterArt}\nicon|ReactNode|Theme / ◇|無立繪時使用的圖示。\n${decoration}\n其他屬性|ComponentPropsWithRef<"div">|—|承接原生 div 屬性（title、children 除外）。`,
    examples: [e('EmptyStateBasic','未收藏作品','使用 Theme 角色及探索操作。'),e('EmptyStateIcon','無搜尋結果','取消角色，替換成搜尋圖示。'),e('EmptyStateCharacterArt','角色引導','以自訂角色傳達空狀態。')],
    parts: 'empty-state empty-state-character-art empty-state-icon empty-state-title empty-state-description empty-state-actions empty-state-decoration', theme: 'emptyState: { characterArt: { src: "./assets/curator.webp" }, icon: "✧" }', extension: '可在 Theme 統一配置空狀態角色，以 characterArt={null} 取消實例插圖，並用 CSS 調整位置。', css: 'border-style: dashed;'
  },
  {
    slug: 'toast', name: 'Toast', category: '回饋元件', description: '顯示短暫的操作結果或背景通知，支援自動消失及復原操作。', usage: '在 ThemeProvider 內配置 Toast.Provider 與 Toast.Viewport，使用 Root 控制各則通知。',
    props: `Provider.duration|number|5000|預設顯示毫秒數。\nProvider.label|string|Notification|通知區域標籤。\nProvider.swipeDirection / swipeThreshold|left / right / up / down, number|right / 50|滑動關閉設定。\nProvider.announcerContainer|Element|—|指定輔助技術播報容器。\nRoot.open / defaultOpen|boolean|— / true|受控或初始開關。\nRoot.onOpenChange|(open: boolean) => void|—|關閉回呼。\nRoot.duration|number|Provider|單則通知時間。\nRoot.type|foreground / background|foreground|播報優先權。\nRoot.tone|FeedbackTone|info|語意色。\nRoot.icon / decoration|ReactNode|Theme|圖示與裝飾。\nRoot.characterArt|CharacterArt / null|Theme|立繪。\nRoot.onEscapeKeyDown / onPause / onResume / onSwipeStart / onSwipeMove / onSwipeCancel / onSwipeEnd|event handler|—|互動事件。\nViewport.hotkey / label|string[] / string|F8 / Notifications ({hotkey})|通知區域鍵盤捷徑、標籤。\nTitle / Description / Actions|ReactNode children|—|內容與操作區。\nAction.altText|string|必填|操作的輔助文字。\nAction / Close.asChild|boolean|false|使用自行指定的操作元件。\n其他部件屬性|Radix Toast props|—|繼承對應 primitive，Root 排除 asChild。`,
    examples: [e('ToastBasic','儲存成功','點擊按鈕顯示通知，稍後自動關閉。'),e('ToastAction','復原操作','移除收藏後可從通知中復原。'),e('ToastCharacterArt','角色通知','用立繪搭配簡短通知。')],
    parts: 'toast toast-body toast-title toast-description toast-actions toast-action toast-close toast-icon toast-character-art toast-decoration toast-viewport', theme: 'toast: { characterArt: { src: "./assets/curator.webp" }, icon: "✧", decoration: <span>✦</span> }', extension: 'toast-viewport 控制通知出現的位置，toast 自身可用 data-state、data-swipe 與 data-tone 改變樣式及動畫。', css: '[data-moe-owner="my-theme"][data-moe-part="toast-viewport"] { bottom: 2rem; right: 2rem; }'
  },
];

export const themePage: Page = {
  slug: 'theme', name: 'Theme', category: '開始使用', description: '透過 tokens、元件部位與可置換的視覺插槽建立自己的 Moe UI 主題。',
  usage: '將 ThemeProvider 放在元件外層並傳入 theme。每個 provider 管理自己的 tokens、元件設定與 portal，支援巢狀主題。導入既有網站時指定 mode="embedded"，外層以 display: contents 保留原有排版，並繼承宿主的字型、文字顏色與 color-scheme。',
  props: `ThemeProvider.theme|Theme|baseTheme|目前套用的主題。\nThemeProvider.mode|ThemeProviderMode|surface|surface 建立一般主題容器；embedded 使用 display: contents，保留宿主的排版與文字樣式，portal 仍位於 Provider 內。\nThemeProvider.style|CSSProperties & ThemeTokens|—|Provider 外層樣式與 token 覆寫。\nuseMoeTheme()|{ theme, portal }|—|取得所在 Provider 的主題與 portal。\nuseMoePart(part)|data-moe-part / data-moe-owner|—|讓自訂元件參與主題部位機制。\n其他 Provider 屬性|ComponentPropsWithoutRef<"div">|—|承接原生 div 屬性。`,
  examples: [e('ThemeTokens','自訂 tokens','以少量 CSS variables 建立新的配色與圓角。'),e('ThemeSlots','角色與裝飾插槽','設定自訂 Dialog 角色與 Button 裝飾。'),e('ThemeNested','自訂部位與巢狀主題','用 useMoePart 建立可由 theme 控制的自訂元件。'),e('ThemeEmbedded','嵌入既有網站','切換 surface / embedded，觀察宿主 Flex 版面與原生文字，並開啟 Dialog 和 Select 浮層。')],
  parts: 'data-moe-theme data-moe-mode data-moe-owner data-moe-part',
  theme: 'button: { decoration: <span>✦</span> }, dialog: { characterArt: { src: "./assets/curator.webp" } }',
  extension: 'Theme.components 可設定元件的外觀預設值與視覺插槽，也可透過 TypeScript module augmentation 擴充。--moe-portal-z-index 提供 overlay 疊層基準，可分別覆寫 Dialog、Select、Toast、DropdownMenu、Popover、Tooltip 的 z-index。自訂元件呼叫 useMoeTheme 與 useMoePart，使用 tokens 及最近的主題設定。使用 data-moe-owner 限定樣式套用範圍。undefined 沿用預設插槽，null 可清除 characterArt 或可空的 ReactNode 插槽。',
  css: '[data-moe-theme="my-theme"] { --moe-accent: #276d50; }\n[data-moe-owner="my-theme"][data-moe-part="game-label"] { letter-spacing: .08em; }',
};
