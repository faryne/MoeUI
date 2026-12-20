import { createContext, useContext, useMemo, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';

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

export interface CharacterArt {
  src: string;
  alt?: string;
  label?: string;
}

export type CharacterArtSide = 'left' | 'right';

export interface DialogCharacterArt extends CharacterArt {
  side?: CharacterArtSide;
}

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
  listItem: { decoration?: ReactNode };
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
  field: { decoration?: ReactNode };
  input: { decoration?: ReactNode };
  textarea: { decoration?: ReactNode };
  select: { decoration?: ReactNode; indicator?: ReactNode; itemIndicator?: ReactNode };
  checkbox: { decoration?: ReactNode; checkedIndicator?: ReactNode; indeterminateIndicator?: ReactNode };
  switch: { decoration?: ReactNode; thumb?: ReactNode };
  badge: { decoration?: ReactNode; icon?: ReactNode };
  alert: AlertOptions;
  toast: ToastOptions;
  toastViewport: ToastViewportOptions;
  loading: LoadingOptions;
  emptyState: EmptyStateOptions;
  progress: ProgressOptions;
  skeleton: SkeletonOptions;
  tabs: { layout?: 'rail' | 'horizontal'; renderLabel?: (option: TabOption) => ReactNode };
  dialog: { characterArt?: DialogCharacterArt | null; presentation?: DialogPresentation };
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

export interface ThemeProviderProps extends ComponentPropsWithoutRef<'div'> {
  theme?: Theme;
  mode?: ThemeProviderMode;
  style?: CSSProperties & ThemeTokens;
}

interface ThemeContextValue {
  theme: Theme;
  portal: HTMLDivElement | null;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ theme = baseTheme, mode = 'surface', className, style, children, ...props }: ThemeProviderProps) {
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const value = useMemo(() => ({ theme, portal }), [theme, portal]);

  return (
    <ThemeContext.Provider value={value}>
      <div {...props} ref={setPortal} className={className ? `moe-theme ${className}` : 'moe-theme'}
        data-moe-theme={theme.id} data-moe-mode={mode} style={{ ...theme.tokens, ...style }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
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
