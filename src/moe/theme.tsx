import { createContext, useContext, useLayoutEffect, useMemo, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';

import type { ContainerOptions } from './components/Container.js';
import type { StackOptions } from './components/Stack.js';
import type { GridOptions, GridItemOptions } from './components/Grid.js';
import type { ListOptions } from './components/List.js';
import type { ButtonOptions } from './components/Button.js';
import type { IconButtonOptions } from './components/IconButton.js';
import type { CardOptions } from './components/Card.js';

import type { LinkOptions } from './components/Link.js';
import type { PaginationOptions } from './components/Pagination.js';
import type { AvatarOptions } from './components/Avatar.js';
import type { ChipOptions } from './components/Chip.js';

import type { DropdownMenuOptions } from './components/DropdownMenu.js';
import type { PopoverOptions } from './components/Popover.js';
import type { TooltipOptions } from './components/Tooltip.js';
import type { BreadcrumbsOptions } from './components/Breadcrumbs.js';
import type { BottomNavigationOptions, BottomNavigationItemOptions } from './components/BottomNavigation.js';

import type { AlertOptions } from './components/Alert.js';
import type { LoadingOptions } from './components/Loading.js';
import type { EmptyStateOptions } from './components/EmptyState.js';
import type { ToastOptions, ToastViewportOptions } from './components/Toast.js';
import type { ProgressOptions } from './components/Progress.js';
import type { SkeletonOptions } from './components/Skeleton.js';

import { resolveIllustSlot, type IllustSlotProps } from './illustSlot.js';
import { IllustSlotLayers } from './components/IllustSlot.js';
export type { CharacterArt, CharacterArtSide, DialogCharacterArt } from './illustSlot.js';

export type DialogPresentation = 'standard' | 'stage';

export interface TabOption {
  value: string;
  label: string;
  count?: number;
}

// 外部元件可以透過 module augmentation 加上自己的元件名稱和設定。
export interface ComponentThemeMap {
  container: ContainerOptions;
  stack: StackOptions;
  grid: GridOptions;
  gridItem: GridItemOptions;
  list: ListOptions;
  themeProvider: IllustSlotProps;
  listItem: IllustSlotProps & { decoration?: ReactNode };
  link: LinkOptions;
  pagination: PaginationOptions;
  avatar: AvatarOptions;
  chip: ChipOptions;
  dropdownMenu: DropdownMenuOptions;
  popover: PopoverOptions;
  tooltip: TooltipOptions;
  breadcrumbs: BreadcrumbsOptions;
  bottomNavigation: BottomNavigationOptions;
  bottomNavigationItem: BottomNavigationItemOptions;
  button: ButtonOptions;
  iconButton: IconButtonOptions;
  card: CardOptions;
  field: IllustSlotProps & { decoration?: ReactNode };
  input: IllustSlotProps & { decoration?: ReactNode };
  textarea: IllustSlotProps & { decoration?: ReactNode };
  select: IllustSlotProps & { decoration?: ReactNode; indicator?: ReactNode; itemIndicator?: ReactNode };
  checkbox: IllustSlotProps & { decoration?: ReactNode; checkedIndicator?: ReactNode; indeterminateIndicator?: ReactNode };
  switch: IllustSlotProps & { decoration?: ReactNode; thumb?: ReactNode };
  badge: IllustSlotProps & { decoration?: ReactNode; icon?: ReactNode };
  alert: AlertOptions;
  toast: ToastOptions;
  toastViewport: ToastViewportOptions;
  loading: LoadingOptions;
  emptyState: EmptyStateOptions;
  progress: ProgressOptions;
  skeleton: SkeletonOptions;
  tabs: IllustSlotProps & { layout?: 'rail' | 'horizontal'; renderLabel?: (option: TabOption) => ReactNode };
  dialog: IllustSlotProps & { presentation?: DialogPresentation };
  selectContent: IllustSlotProps;
  selectItem: IllustSlotProps;
  tabList: IllustSlotProps;
  tab: IllustSlotProps;
  tabPanel: IllustSlotProps;
  cardHeader: IllustSlotProps;
  cardBody: IllustSlotProps;
  cardFooter: IllustSlotProps;
  cardCover: IllustSlotProps;
  cardActions: IllustSlotProps;
  cardActionArea: IllustSlotProps;
}

export type ThemeTokens = { [key: `--moe-${string}`]: string | number | undefined };

export interface Theme {
  id: string;
  label: string;
  tokens?: ThemeTokens;
  components?: Partial<ComponentThemeMap>;
}

export const baseTheme = { id: 'base', label: 'Base' } satisfies Theme;

export type ThemeProviderMode = 'surface' | 'embedded';

export interface ThemeProviderProps extends ComponentPropsWithoutRef<'div'>, IllustSlotProps {
  theme?: Theme;
  mode?: ThemeProviderMode;
  style?: CSSProperties & ThemeTokens;
}

interface ThemeContextValue {
  theme: Theme;
  portal: HTMLDivElement | null;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ theme = baseTheme, mode = 'surface', className, style, children, illustSlot, characterArt, ...props }: ThemeProviderProps) {
  const art = resolveIllustSlot(mode === 'surface' ? { illustSlot, characterArt } : { illustSlot: null }, theme.components?.themeProvider, { defaultPresentation: { mode: 'background', opacity: .15 }, defaultSize: '30%', unwrapped: true });
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const value = useMemo(() => ({ theme, portal }), [theme, portal]);
  const [probe, setProbe] = useState<HTMLSpanElement | null>(null);
  useReserveSpace(portal, probe, art.hasReserve, JSON.stringify(style ?? null) + JSON.stringify(theme.tokens ?? null));

  return (
    <ThemeContext.Provider value={value}>
      <div {...props} ref={setPortal} className={className ? `moe-theme ${className}` : 'moe-theme'}
        data-moe-theme={theme.id} data-moe-mode={mode} {...art.host({ ...theme.tokens, ...style })}>
        {/* children 固定在同一位置且不包裝：加入、移除或切換插圖都不會 remount，也保留宿主的直接子節點。 */}
        <IllustSlotLayers part="theme-provider-illust-slot" art={art} placement="before" />
        {art.hasReserve ? <span ref={setProbe} data-moe-illust-slot-probe="" aria-hidden="true">
          {sides.map(side => <span key={side} data-side={side} />)}
        </span> : null}
        {children}
        <IllustSlotLayers part="theme-provider-illust-slot" art={art} placement="after" />
      </div>
    </ThemeContext.Provider>
  );
}

const sides = ['top', 'right', 'bottom', 'left'] as const;
const capitalized = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' } as const;

// Provider 不包裝 children，reserveSpace 改加在 Provider 自己的 padding 上：
// 1. 暫停保留區，量測呼叫端原本的 padding（inline、class 或 Theme 皆可）及不含保留區的內容寬度。
// 2. 以 probe 元素在該寬度下解析保留區長度，支援 px、rem、%、calc() 與 CSS 變數，並隨斷點更新。
// 3. 以「原本 padding + 保留區」覆寫 padding；呼叫端的 border 等樣式不受影響，圖層定位使用同一個 padding box。
function useReserveSpace(host: HTMLDivElement | null, probe: HTMLSpanElement | null, active: boolean, styleKey: string) {
  useLayoutEffect(() => {
    if (!host) return;
    const properties = ['--moe-illust-slot-base-width', ...sides.flatMap(side => [`--moe-illust-slot-caller-padding-${side}`, `--moe-illust-slot-reserve-${side}`])];
    const clear = () => { host.removeAttribute('data-moe-reserve-applied'); properties.forEach(property => host.style.removeProperty(property)); };
    if (!active || !probe) { clear(); return; }
    let frame = 0;
    const set = (property: string, value: string) => { if (host.style.getPropertyValue(property) !== value) host.style.setProperty(property, value); };
    const measure = () => {
      host.removeAttribute('data-moe-reserve-applied');
      const style = getComputedStyle(host);
      const padding = Object.fromEntries(sides.map(side => [side, parseFloat(style[`padding${capitalized[side]}`]) || 0])) as Record<typeof sides[number], number>;
      set('--moe-illust-slot-base-width', `${Math.max(0, host.clientWidth - padding.left - padding.right)}px`);
      for (const side of sides) {
        set(`--moe-illust-slot-caller-padding-${side}`, `${padding[side]}px`);
        const marker = probe.querySelector<HTMLElement>(`[data-side='${side}']`);
        set(`--moe-illust-slot-reserve-${side}`, `${marker ? marker.getBoundingClientRect().width : 0}px`);
      }
      host.setAttribute('data-moe-reserve-applied', '');
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure();
    const resize = new ResizeObserver(schedule);
    resize.observe(host);
    probe.querySelectorAll('[data-side]').forEach(marker => resize.observe(marker));
    // class 或 Theme 選擇器改變呼叫端的 padding 時重新量測；inline style 的變化由 styleKey 觸發。
    const mutation = new MutationObserver(schedule);
    mutation.observe(host, { attributes: true, attributeFilter: ['class', 'data-moe-theme'] });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect(); clear(); };
  }, [host, probe, active, styleKey]);
}

export function useMoeTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('Moe UI components require a ThemeProvider.');
  return value;
}

// 在可自訂的部位標記最近的 ThemeProvider，避免巢狀 theme 的樣式互相影響。
export function useMoePart(part: string) {
  const { theme } = useMoeTheme();
  return { 'data-moe-part': part, 'data-moe-owner': theme.id } as const;
}
