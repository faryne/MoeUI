import type { CSSProperties } from 'react';
import { cssLength, type LayoutBreakpoint, type LayoutLength } from './layout.js';

export type IllustSlotAnchor = 'top-left' | 'top-center' | 'top-right' | 'left-center' | 'center' | 'right-center'
  | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'inline-start' | 'inline-end' | 'block-start' | 'block-end';

export type IllustSlotMode = 'flow' | 'overlay' | 'background' | 'stage' | 'slot' | 'anchor';

export interface IllustSlotAppearance {
  anchor?: IllustSlotAnchor;
  size?: LayoutLength;
  width?: LayoutLength;
  height?: LayoutLength;
  maxWidth?: LayoutLength;
  maxHeight?: LayoutLength;
  fit?: CSSProperties['objectFit'];
  focalPoint?: CSSProperties['objectPosition'];
  offset?: { x?: LayoutLength; y?: LayoutLength };
  opacity?: number;
  rotation?: number;
  flip?: 'x' | 'y' | 'both';
}

export type IllustSlotPresentation = IllustSlotAppearance & (
  { mode: 'flow'; layout?: 'inline' | 'side' | 'stack' | 'banner' }
  | { mode: 'overlay'; overflow?: 'clip' | 'visible'; visibleRatio?: number; reserveSpace?: boolean; layer?: 'front' | 'behind' }
  | { mode: 'background'; scrim?: number; mask?: 'fade' | 'silhouette'; repeat?: 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y' }
  | { mode: 'stage'; overflow?: 'clip' | 'visible' }
  | { mode: 'slot'; target?: 'icon' | 'indicator' | 'leading' | 'trailing' }
  | { mode: 'anchor'; target: 'progress-value' | 'current-page' | 'active-item'; overflow?: 'clip' | 'visible' }
);

export interface IllustSlot {
  src: string;
  /** 替代文字。省略時插圖視為裝飾，對輔助技術隱藏。 */
  alt?: string;
  /** 給主題作者與編輯工具辨識素材的名稱，不會輸出到畫面或無障礙樹；需要朗讀時請用 alt。 */
  label?: string;
  /** 圖檔原始寬度（px）。與 height 一起提供時，載入前即可保留版面空間，避免內容跳動。 */
  width?: number;
  /** 圖檔原始高度（px）。 */
  height?: number;
  presentation?: IllustSlotPresentation | null;
  /** 由較小斷點沿用；null 在該斷點起隱藏圖層。 */
  responsive?: Partial<Record<LayoutBreakpoint, IllustSlotPresentation | null>>;
}

export type IllustSlotOverride = Omit<IllustSlot, 'src'> & { src?: string };
export type IllustSlotInput = IllustSlotOverride | readonly IllustSlot[];

/** @deprecated 使用 IllustSlot。 */
export interface CharacterArt extends IllustSlot {}
/** @deprecated 使用 IllustSlotAnchor。 */
export type CharacterArtSide = 'left' | 'right';
/** @deprecated 使用 illustSlot.presentation.anchor。 */
export interface DialogCharacterArt extends CharacterArt { side?: CharacterArtSide }

export interface IllustSlotProps {
  illustSlot?: IllustSlotInput | null;
  /** @deprecated 使用 illustSlot。 */
  characterArt?: DialogCharacterArt | null;
}

export interface IllustSlotHostOptions {
  defaultPresentation?: IllustSlotPresentation;
  preserveLegacy?: boolean;
  legacyReplaces?: boolean;
  inline?: boolean;
  bodyDisplay?: CSSProperties['display'];
  nativeBody?: boolean;
  hostDisplay?: CSSProperties['display'];
  defaultSize?: LayoutLength;
  slotTargets?: readonly string[];
  slotLayout?: 'inline' | 'stacked';
  anchorTargets?: readonly string[];
  /** 宿主不包裝 children（ThemeProvider）：flow／stage／slot 圖層以 float 或前後區塊排版，不切換宿主 display。 */
  unwrapped?: boolean;
}

type LegacyPresentation = { mode: 'legacy'; side?: CharacterArtSide };
type ResolvedPresentation = IllustSlotPresentation | LegacyPresentation;
type ResolvedAsset = IllustSlot & { side?: CharacterArtSide };
export interface ResolvedIllustSlot {
  src: string;
  alt?: string;
  label?: string;
  width?: number;
  height?: number;
  presentation: ResolvedPresentation;
  from: LayoutBreakpoint;
  until?: LayoutBreakpoint;
  index: number;
}

const breakpoints = ['base', 'sm', 'md', 'lg', 'xl'] as const;
const length = (value: LayoutLength | undefined, fallback: string) => cssLength(value) ?? fallback;

function isArray(value: IllustSlotInput | null | undefined): value is readonly IllustSlot[] {
  return Array.isArray(value);
}

function mergePresentation(previous?: IllustSlotPresentation | null, next?: IllustSlotPresentation | null): IllustSlotPresentation | null | undefined {
  if (next === undefined || next === null) return next === undefined ? previous : null;
  if (!previous) return next;
  if (previous.mode === next.mode) return { ...previous, ...next, offset: next.offset ? { ...previous.offset, ...next.offset } : previous.offset } as IllustSlotPresentation;
  // 切換模式時，共通圖片外觀沿用；模式特有的定位與遮罩由新模式決定。
  const { size, width, height, maxWidth, maxHeight, fit, focalPoint, opacity, rotation, flip } = previous;
  return { size, width, height, maxWidth, maxHeight, fit, focalPoint, opacity, rotation, flip, ...next };
}

function mergeAsset(previous: ResolvedAsset | undefined, next: IllustSlotOverride & { side?: CharacterArtSide }): ResolvedAsset | null {
  const src = next.src ?? previous?.src;
  if (!src) return null;
  const sourceChanged = next.src !== undefined && next.src !== previous?.src;
  const responsive = { ...previous?.responsive };
  for (const bp of breakpoints) {
    const override = next.responsive?.[bp];
    if (override !== undefined) responsive[bp] = mergePresentation(responsive[bp], override);
  }
  return {
    src, alt: next.alt ?? (sourceChanged ? undefined : previous?.alt), label: next.label ?? (sourceChanged ? undefined : previous?.label),
    width: next.width ?? (sourceChanged ? undefined : previous?.width), height: next.height ?? (sourceChanged ? undefined : previous?.height),
    side: next.side ?? previous?.side,
    presentation: mergePresentation(previous?.presentation, next.presentation),
    responsive,
  };
}

function input(props?: IllustSlotProps): IllustSlotInput | DialogCharacterArt | null | undefined {
  return props?.illustSlot !== undefined ? props.illustSlot : props?.characterArt;
}

function initialAssets(value?: IllustSlotInput | null): ResolvedAsset[] {
  if (value == null) return [];
  if (isArray(value)) return value.filter(asset => !!asset.src);
  const asset = mergeAsset(undefined, value);
  return asset ? [asset] : [];
}

function assetsFor(instance: IllustSlotProps, defaults?: IllustSlotProps): ResolvedAsset[] {
  const theme = initialAssets(input(defaults));
  const configured = input(instance);
  if (configured === undefined) return theme;
  if (configured === null) return [];
  if (isArray(configured)) return initialAssets(configured);
  const first = mergeAsset(theme[0], configured);
  return first ? [first, ...theme.slice(1)] : [];
}

function isFlow(p: ResolvedPresentation) {
  return p.mode === 'flow' || p.mode === 'stage' || p.mode === 'slot';
}

function normalize(p: ResolvedPresentation, options: IllustSlotHostOptions): ResolvedPresentation {
  if (p.mode === 'slot') {
    const target = p.target ?? options.slotTargets?.[0];
    if (!target || !options.slotTargets?.includes(target)) return { ...p, mode: 'flow', layout: 'inline' };
    return { ...p, target: target as typeof p.target };
  }
  if (p.mode === 'anchor' && !options.anchorTargets?.includes(p.target)) return { ...p, mode: 'overlay', anchor: 'top-right' };
  return p;
}

function presentationAt(asset: ResolvedAsset, bpIndex: number, options: IllustSlotHostOptions): ResolvedPresentation | null {
  let p = asset.presentation;
  for (let index = 0; index <= bpIndex; index++) {
    const override = asset.responsive?.[breakpoints[index]];
    // 隱藏區間仍保留上一組外觀，下一個有效斷點可繼續覆寫。
    if (override != null) p = mergePresentation(p, override);
  }
  // responsive 的 null 表示隱藏，presentation:null 則回到預設呈現。
  const recent = breakpoints.slice(0, bpIndex + 1).reverse().find(bp => asset.responsive?.[bp] !== undefined);
  if (recent && asset.responsive?.[recent] === null) return null;
  if (p) return normalize(p, options);
  if (Object.keys(asset.responsive ?? {}).length) return options.defaultPresentation ?? { mode: 'flow', layout: 'inline', anchor: asset.side === 'right' ? 'right-center' : 'left-center' };
  return options.preserveLegacy ? { mode: 'legacy', side: asset.side } : options.defaultPresentation ?? { mode: 'flow', layout: 'inline', anchor: 'left-center' };
}

function edge(anchor: IllustSlotAnchor | undefined): 'left' | 'right' | 'top' | 'bottom' {
  if (anchor === 'inline-start' || anchor?.startsWith('left') || anchor?.endsWith('left')) return 'left';
  if (anchor === 'block-start' || anchor?.startsWith('top')) return 'top';
  if (anchor === 'block-end' || anchor?.startsWith('bottom')) return 'bottom';
  return 'right';
}

/** flow／stage／slot 圖層位於內容的哪一側，未指定 anchor 時依 layout 推導。 */
export function illustSlotEdge(p: IllustSlotPresentation, options: IllustSlotHostOptions = {}): 'left' | 'right' | 'top' | 'bottom' {
  if (p.mode === 'slot') return options.slotLayout === 'stacked' ? 'top' : p.target === 'trailing' ? 'right' : 'left';
  return edge(p.anchor ?? (p.mode === 'flow' && (p.layout === 'stack' || p.layout === 'banner') ? 'top-center' : p.mode === 'flow' && p.layout === 'inline' ? 'left-center' : 'right-center'));
}

function flowDirection(p: Exclude<ResolvedPresentation, LegacyPresentation>, options: IllustSlotHostOptions) {
  const configured = p.mode === 'slot' ? (options.slotLayout === 'stacked' ? 'top' : p.target === 'trailing' ? 'right' : 'left') : edge(p.anchor ?? (p.mode === 'flow' && (p.layout === 'stack' || p.layout === 'banner') ? 'top-center' : p.mode === 'flow' && p.layout === 'inline' ? 'left-center' : 'right-center'));
  return { left: 'row-reverse', right: 'row', top: 'column-reverse', bottom: 'column' }[configured];
}

// 沒有任何素材時不需逐斷點計算，所有元件共用同一份結果。
function emptyResolution(options: IllustSlotHostOptions) {
  const layers: ResolvedIllustSlot[] = [];
  return {
    layers, legacyLayers: layers, explicitLayers: layers,
    legacy: undefined as ResolvedIllustSlot | undefined, hasLegacy: false, hasAny: false, hasReserve: false,
    defaultSize: length(options.defaultSize, options.inline ? '1.75rem' : '6rem'),
    host: (localStyle?: CSSProperties) => ({
      'data-has-illust-slot': false,
      'data-has-legacy-illust-slot': undefined as true | undefined,
      'data-moe-illust-slot-host': undefined as '' | undefined,
      'data-illust-slot-explicit': undefined as true | undefined,
      style: { ...localStyle } as CSSProperties,
    }),
  };
}

const emptyCache = new Map<string, ReturnType<typeof emptyResolution>>();
// 只使用 theme 預設值時，相同設定與選項共用解析結果，避免每次 render 重算。
// 另以內容簽章確認：直接修改既有設定物件時也會重新解析。
const themeCache = new WeakMap<object, Map<string, { signature: string; resolution: IllustSlotResolution }>>();

export function resolveIllustSlot(instance: IllustSlotProps, defaults?: IllustSlotProps, options: IllustSlotHostOptions = {}): IllustSlotResolution {
  const configured = input(instance);
  const themeInput = input(defaults);
  if (configured === null || (configured === undefined && themeInput == null)) {
    const key = JSON.stringify([options.defaultSize, options.inline]);
    let empty = emptyCache.get(key);
    if (!empty) emptyCache.set(key, empty = emptyResolution(options));
    return empty;
  }
  if (configured === undefined && themeInput) {
    const key = JSON.stringify(options);
    let byOptions = themeCache.get(themeInput);
    if (!byOptions) themeCache.set(themeInput, byOptions = new Map());
    const signature = JSON.stringify(themeInput);
    let cached = byOptions.get(key);
    if (!cached || cached.signature !== signature) byOptions.set(key, cached = { signature, resolution: computeIllustSlot(instance, defaults, options) });
    return cached.resolution;
  }
  return computeIllustSlot(instance, defaults, options);
}

const baseWidth = 'var(--moe-illust-slot-base-width, 0px)';
const percentOfBase = (value: string) => /^-?\d*\.?\d+%$/.test(value.trim()) ? `calc(${baseWidth} * ${parseFloat(value) / 100})` : value;

function computeIllustSlot(instance: IllustSlotProps, defaults: IllustSlotProps | undefined, options: IllustSlotHostOptions) {
  let hasReserve = false;
  const assets = assetsFor(instance, defaults);
  const at = breakpoints.map((_, bpIndex) => {
    let layoutTaken = false;
    return assets.map((asset, index) => {
      let p = presentationAt(asset, bpIndex, options);
      if (!p) return null;
      if (isFlow(p) || p.mode === 'legacy') {
        if (layoutTaken) p = p.mode === 'legacy' ? { mode: 'overlay', anchor: 'top-right' } : mergePresentation(p, { mode: 'overlay', anchor: 'top-right' })!;
        else layoutTaken = true;
      }
      return { src: asset.src, alt: asset.alt, label: asset.label, width: asset.width, height: asset.height, presentation: p, index };
    });
  });
  const layers: ResolvedIllustSlot[] = [];
  for (let index = 0; index < assets.length; index++) {
    let previous = '';
    let current: ResolvedIllustSlot | undefined;
    for (let b = 0; b < breakpoints.length; b++) {
      const v = at[b][index];
      const key = JSON.stringify(v);
      if (key === previous) continue;
      if (current) current.until = breakpoints[b];
      current = v ? { ...v, from: breakpoints[b] } : undefined;
      if (current) layers.push(current);
      previous = key;
    }
  }
  const explicit = layers.some(layer => layer.presentation.mode !== 'legacy');
  const style: Record<string, string | number | undefined> = {};
  breakpoints.forEach((bp, index) => {
    const values = at[index].filter(v => v !== null);
    const flow = values.find(v => isFlow(v.presentation))?.presentation;
    const reserve = values.find(v => v.presentation.mode === 'overlay' && v.presentation.reserveSpace)?.presentation;
    const hasSlot = values.some(v => v.presentation.mode === 'slot' && (v.presentation.target === undefined || v.presentation.target === 'icon' || v.presentation.target === 'indicator') || (options.legacyReplaces && v.presentation.mode === 'legacy'));
    for (const target of ['leading', 'trailing']) style[`--moe-illust-slot-slot-${target}-${bp}`] = values.some(v => v.presentation.mode === 'slot' && v.presentation.target === target) ? 'none' : 'initial';
    const grouping = !options.unwrapped && Boolean(flow || reserve);
    const stage = flow?.mode === 'stage' && !options.unwrapped;
    style[`--moe-illust-slot-display-${bp}`] = flow && !options.unwrapped ? options.inline ? 'inline-flex' : 'flex' : options.hostDisplay ?? 'initial';
    style[`--moe-illust-slot-direction-${bp}`] = flow && flow.mode !== 'legacy' && !options.unwrapped ? flowDirection(flow, options) : 'initial';
    style[`--moe-illust-slot-body-${bp}`] = grouping ? options.nativeBody ? 'initial' : options.bodyDisplay ?? (options.inline ? 'inline-flex' : 'block') : options.nativeBody ? 'initial' : 'contents';
    style[`--moe-illust-slot-flex-${bp}`] = grouping ? options.inline ? '0 1 auto' : '1 1 0%' : 'initial';
    style[`--moe-illust-slot-slot-${bp}`] = hasSlot ? 'none' : 'initial';
    style[`--moe-illust-slot-stage-${bp}`] = stage ? 'var(--moe-surface)' : 'initial';
    style[`--moe-illust-slot-stage-border-${bp}`] = stage ? '1px solid var(--moe-border)' : 'initial';
    style[`--moe-illust-slot-stage-shadow-${bp}`] = stage ? 'var(--moe-shadow)' : 'initial';
    style[`--moe-illust-slot-stage-background-${bp}`] = stage ? 'transparent' : 'initial';
    style[`--moe-illust-slot-stage-padding-${bp}`] = stage ? '1rem' : 'initial';
    style[`--moe-illust-slot-stage-outline-${bp}`] = stage ? 'transparent' : 'initial';
    style[`--moe-illust-slot-stage-outer-shadow-${bp}`] = stage ? 'none' : 'initial';
    for (const side of ['top', 'bottom', 'left', 'right'] as const) {
      const active = reserve?.mode === 'overlay' && edge(reserve.anchor) === side;
      const size = active ? length(reserve.width ?? reserve.size, length(options.defaultSize, '6rem')) : '';
      // 不包裝 children 的宿主以透明邊框保留空間；邊框不接受百分比，改以量測到的內容寬度換算。
      const r = !active ? 'initial' : options.unwrapped
        ? `min(calc(${percentOfBase(size)} * .75 + .5rem), calc(${baseWidth} * .38))`
        : `min(calc(${size} * .75 + .5rem), 38%)`;
      style[`--moe-illust-slot-reserve-${side}-${bp}`] = r;
      if (active) hasReserve = true;
    }
  });
  // 斷點變數以 @property 註冊為不繼承，initial 與未設定相同，省略後每個宿主只輸出實際用到的值。
  for (const key of Object.keys(style)) if (style[key] === 'initial') delete style[key];
  const legacyLayers = layers.filter(layer => layer.presentation.mode === 'legacy');
  return {
    layers, legacyLayers, explicitLayers: layers.filter(layer => layer.presentation.mode !== 'legacy'),
    legacy: legacyLayers[0] as ResolvedIllustSlot | undefined, hasLegacy: legacyLayers.length > 0, hasAny: layers.length > 0,
    defaultSize: length(options.defaultSize, options.inline ? '1.75rem' : '6rem'),
    hasReserve,
    host: (localStyle?: CSSProperties) => ({
      'data-has-illust-slot': layers.length > 0,
      'data-has-legacy-illust-slot': legacyLayers.length > 0 || undefined,
      'data-moe-illust-slot-host': explicit || options.legacyReplaces && legacyLayers.length > 0 ? '' : undefined,
      'data-illust-slot-explicit': explicit || undefined,
      style: { ...((explicit || options.legacyReplaces && legacyLayers.length > 0) ? style : {}), ...localStyle } as CSSProperties,
    }),
  };
}

export type IllustSlotResolution = ReturnType<typeof computeIllustSlot>;
