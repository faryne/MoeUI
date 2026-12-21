import ts from 'typescript';
import publicApi from '../../src/moe/index.ts?raw';

const sources = import.meta.glob<string>(['../../src/moe/*.ts', '../../src/moe/theme.tsx', '../../src/moe/components/*.tsx', '../../src/moe/components/*.ts'], {
  eager: true, query: '?raw', import: 'default',
});

export interface PublicType {
  name: string;
  module: string;
  declaration: string;
  references: string[];
  description?: string;
}

const descriptions: Record<string, string> = {
  LayoutBreakpoint: '響應式斷點。base 為初始值，sm 從 36rem、md 從 54rem、lg 從 72rem、xl 從 90rem 生效。',
  Responsive: '可以直接指定單一值，或為不同的 LayoutBreakpoint 指定值。未設定的斷點沿用上一個較小斷點；base 未指定時使用元件的 CSS 預設值。',
  LayoutLength: 'CSS 長度值。number 以 px 處理，string 可使用 rem、百分比、calc() 等 CSS 長度。',
  Spacing: '間距可使用 none、xs、sm、md、lg、xl 對應 Theme 的 --moe-space-* tokens，也可直接使用 CSS 長度或數字 px。',
  ContainerWidth: '內容寬度上限。sm、md、lg、xl 對應 Theme 的 --moe-container-* tokens，none 取消上限，也可提供自訂 CSS 長度。',
  ContainerOptions: 'Container 的可主題化排版設定。maxWidth 控制寬度，fluid 取消上限，padding 控制水平留白。',
  StackDirection: 'Stack 的水平或垂直排列方向，支援反向順序。',
  StackOptions: 'Stack 的可主題化設定，direction 支援響應式斷點。',
  GridOptions: 'Grid 的可主題化設定，固定欄數可透過 Responsive 表示；minItemWidth 啟用自動欄數。',
  GridItemOptions: 'Grid.Item 的可主題化欄列跨距，把 colSpan 設為 full 可佔據完整一列。',
  ListDensity: '清單項目的密度，compact 使用較緊湊的 padding 與 gap，comfortable 保留較寬裕的空間。',
  ListOptions: 'List 的可主題化設定，包含密度、分隔線、項目間距、原生清單標記及 illustSlot 角色立繪。',
  IllustSlot: '單張插圖資產。src 為圖片 URL，alt 與 label 選填（label 只作為素材名稱，不會輸出到畫面）；width、height 為圖檔原始像素尺寸，只用來在載入前保留比例，實際顯示尺寸仍由元件與 presentation 決定；presentation 定義呈現方式，responsive 可在斷點切換模式或隱藏。適用角色、場景、紋樣及其他圖像。',
  IllustSlotOverride: '允許只提供 presentation 或 responsive，從 Theme 沿用圖片來源；更換 src 時清除未指定的舊 alt、label。',
  IllustSlotInput: '接受單張插圖、選用來源的覆寫物件或多圖層陣列。陣列取代整組 Theme 圖層；單張合併第一層，其他 Theme 圖層保留。',
  IllustSlotProps: '共通元件屬性。undefined 採用 Theme 預設，null 清除所有圖層。舊 characterArt 屬性仍接受相容輸入。',
  IllustSlotHostOptions: '自訂元件使用 resolveIllustSlot 時的預設 presentation、尺寸、佈局與 slot/anchor target 設定。',
  IllustSlotResolution: 'resolveIllustSlot 的解析結果；host(style) 提供根節點屬性，IllustSlotFrame 用於內容與插圖層，IllustSlotLayers 可指定錨點 target。',
  IllustSlotMode: '六種呈現模式。flow 佔用排版空間，overlay 疊圖，background 背景，stage 面板與插圖並列，slot 替換視覺部位，anchor 跟隨元件狀態。',
  IllustSlotAnchor: '九個實體錨點及 inline-start/end、block-start/end 邏輯位置。',
  IllustSlotAppearance: '所有模式共用的圖片尺寸、適配、焦點、位移、透明度、旋轉及翻轉。',
  IllustSlotPresentation: '依 mode 區分有效屬性。flow 的 inline/side/stack/banner 決定排版；overlay 控制跨框與保留空間；background 支援遮罩及平鋪；stage 建立面板；slot 和 anchor 依元件提供的 target 作用。presentation:null 回到預設。Responsive 使用既有 LayoutBreakpoint，null 隱藏至下一次有效設定。',
  CharacterArt: '相容型別，請使用 IllustSlot。',
  CharacterArtSide: '舊 Dialog 左右位置相容型別，請使用 IllustSlotAnchor。',
  DialogCharacterArt: '舊 Dialog 角色設定，包含 side；新 API 使用 IllustSlotPresentation 的 anchor。',
  DialogPresentation: 'Dialog 的呈現版型，分別為標準視窗與舞台風格。',
  TabOption: 'Tabs 的 Theme renderLabel 收到的參數。value 為分頁值，label 為顯示文字，count 為選填數量。',
  SelectOption: 'Select.options 陣列中的單筆選項。value 為選項值，label 為顯示文字，disabled 可選填以停用該選項。',
  ActionElementProps: '可組合的互動根節點屬性，as 接受原生 HTML tag 或 React 元件，依根節點推導其 props 與 ref。停用時原生 button 用 disabled，其他根節點使用 aria-disabled 與啟用事件攔截。',
  ButtonOptions: 'Button 的可主題化外觀設定，variant、size、decoration 可於 Theme 設定預設值，再由實例覆寫。',
  IconButtonOptions: 'IconButton 的可主題化外觀設定，同樣支援 variant、size、decoration。',
  CardOptions: 'Card 的可主題化版型與視覺插槽，支援 variant、padding、illustSlot、decoration。',
  CardVariant: '卡片外觀，elevated 有陰影、outlined 有框線且無陰影、flat 無陰影及可見的基礎框線；角色及裝飾插槽獨立設定。',
  CardActionLayout: 'Card.ActionArea 封面與內容的直向或橫向排列。',
  CardSectionProps: 'Card.Header、Body、Footer 的原生 div 屬性，可明確設定 padding。',
  CardCoverProps: 'Card.Cover 的原生 div 屬性，aspectRatio 指定封面比例，fit 控制圖片呈現。',
  CardActionAreaProps: 'Card.ActionArea 的根節點屬性與 layout，依 as 推導對應的 HTML 或 React 元件 props。',
  DropdownMenuOptions: '選單與子選單的角色立繪、裝飾、箭頭預設值。',
  DropdownMenuContentProps: '選單浮層的 Radix Content 屬性、定位與角色／裝飾覆寫。',
  DropdownMenuSubContentProps: '子選單浮層的 Radix SubContent 屬性，可獨立覆寫角色與裝飾。',
  PopoverOptions: '浮層的角色、裝飾與箭頭預設值。',
  PopoverContentProps: 'Popover 的定位、關閉及焦點事件、角色與裝飾屬性。',
  TooltipOptions: 'Tooltip 的角色、裝飾與箭頭預設值。',
  TooltipProps: '簡易 Tooltip 介面，content 為內容、children 為單一觸發元件。',
  TooltipContentProps: 'compound Tooltip 浮層的內容、定位與角色設定。',
  BreadcrumbsOptions: '麵包屑導覽的分隔符號、角色與裝飾預設值。',
  BottomNavigationOptions: '底部導覽的文字標籤顯示、角色及裝飾預設值。',
  BottomNavigationItemOptions: '個別底部導覽項目的角色及裝飾預設值。',
  BottomNavigationItemProps: '依 as 推導的底部導覽項目屬性，可指定值、圖示、選取及角色。',
  LinkOptions: 'Link 可由 Theme 設定底線、角色立繪及裝飾。',
  LinkUnderline: '連結文字底線，always 固定顯示，hover 在滑鼠或鍵盤焦點時顯示，none 隱藏。',
  PaginationOptions: '分頁控制項的尺寸、頁碼密度、首尾按鈕及角色立繪與裝飾。',
  PaginationItemType: 'getItemLabel 接收的頁碼控制類型。',
  AvatarOptions: '頭像大小、形狀、角色立繪及裝飾的 Theme 預設值。size 接受 CSS 長度或數字 px。',
  AvatarShape: '頭像外框形狀，circle、rounded 或 square。',
  ChipOptions: 'Chip 可主題化的外觀、尺寸、語意色與角色及裝飾插槽。',
  ChipVariant: 'Chip 的底色與邊框呈現方式。',
  ThemeProviderMode: 'surface 建立一般主題容器，embedded 提供 context、tokens 與 portal 並保留宿主排版。',
  ButtonVariant: '按鈕的視覺層級。',
  ButtonSize: '按鈕支援的三種視覺尺寸。',
  ControlSize: '表單與回饋元件支援的三種視覺尺寸。',
  FeedbackVariant: 'Alert 與 Toast 的通知外觀。soft 使用淡色底與框線，outlined 使用主色框線，filled 使用實色底。',
  ProgressOptions: 'Progress 的外觀、尺寸、語意色、顯示值及角色與裝飾預設值。',
  ProgressVariant: '線性或環形進度。',
  SkeletonOptions: 'Skeleton 的輪廓、動效、角色與裝飾預設值。',
  SkeletonVariant: '文字、矩形、圓角矩形與圓形佔位。',
  SkeletonAnimation: 'pulse、wave 或 none；reduced-motion 時停用動效。',
  AlertOptions: 'Alert 的 tone、variant、size、圖示、角色與裝飾預設值。',
  LoadingOptions: 'Loading 的尺寸、排列、指示器、內距與視覺插槽預設值。',
  LoadingLayout: 'stacked 為上下排列，inline 為同列排列。',
  LoadingVariant: 'spinner、dots、bar 三種預設載入指示器。',
  EmptyStateOptions: 'EmptyState 的外觀、尺寸、排列、留白及視覺插槽預設值。',
  EmptyStateLayout: 'stacked 為上下排列，inline 為同列排列。',
  EmptyStateVariant: 'outlined 採框線，surface 採面板底色，plain 為透明底。',
  ToastOptions: 'Toast 通知本身的語意色、外觀、尺寸、圖示與視覺插槽。',
  ToastViewportOptions: 'Toast 通知區域的定位、寬度與邊界留白。',
  ToastPosition: '六種通知區域位置，以 top 或 bottom 搭配邏輯 start、center、end。',
  FeedbackTone: '回饋元件的語意狀態，對應中性、資訊、成功、警告及危險。',
  ThemeTokens: 'CSS custom properties 的對照表，鍵名必須以 --moe- 開頭。',
  Theme: '自訂主題的完整結構。id 為必填且唯一的主題識別，對應 data-moe-theme 與 data-moe-owner。label 為必填的顯示名稱。tokens 用來覆寫 CSS custom properties，components 則設定各元件的視覺插槽，兩者皆可省略。',
  ComponentThemeMap: '各元件接受的 Theme 視覺設定。可透過 TypeScript module augmentation 擴充自訂元件設定。',
  ThemeProviderProps: 'ThemeProvider 的屬性，包含 theme、mode、style 與繼承的 div 屬性。',
  FieldControlProps: 'useFieldControl 接收的控制項屬性，用於合併 Field context 與實例的狀態。',
};

const parse = (file: string, source: string) => ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const api = parse('index.ts', publicApi);
const types = new Map<string, PublicType>();

// 讀取公開入口宣告與實際原始碼，讓文件中的型別隨元件 API 更新。
for (const statement of api.statements) {
  if (!ts.isExportDeclaration(statement) || !statement.isTypeOnly || !statement.exportClause || !ts.isNamedExports(statement.exportClause) || !statement.moduleSpecifier || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
  const module = statement.moduleSpecifier.text.replace(/\.js$/, '');
  const file = `../../src/moe/${module.slice(2)}`;
  const source = sources[`${file}.tsx`] ?? sources[`${file}.ts`];
  if (!source) throw new Error(`找不到公開型別的原始碼 ${module}`);
  const ast = parse(file, source);
  for (const element of statement.exportClause.elements) {
    const name = element.name.text;
    const localName = element.propertyName?.text ?? name;
    const node = ast.statements.find(node => (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) && node.name.text === localName);
    if (!node) throw new Error(`找不到公開型別 ${name}`);
    const identifiers = new Set<string>();
    const collect = (child: ts.Node) => {
      if (ts.isIdentifier(child)) identifiers.add(child.text);
      ts.forEachChild(child, collect);
    };
    collect(node);
    identifiers.delete(localName);
    types.set(name, { name, module, declaration: node.getText(ast), references: [...identifiers], description: descriptions[name] });
  }
}

export const publicTypes = [...types.values()];

export function publicTypesForPage(name: string): PublicType[] {
  const module = name === 'Theme' ? './theme' : `./components/${name}`;
  const selected = new Map<string, PublicType>();
  const add = (name: string) => {
    const type = types.get(name);
    if (!type || selected.has(name)) return;
    selected.set(name, type);
    for (const reference of type.references) add(reference);
  };
  for (const type of types.values()) if (type.module === module) add(type.name);
  if (name === 'Tabs') add('TabOption');
  return [...selected.values()];
}
