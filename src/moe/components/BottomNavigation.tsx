import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers, IllustSlotFrame } from './IllustSlot.js';
import { createContext, useContext, useState, type ComponentPropsWithRef, type ElementType, type MouseEvent, type ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { Decoration } from './Decoration.js';

export interface BottomNavigationOptions extends IllustSlotProps {
  showLabels?: boolean;
  decoration?: ReactNode;
}

export interface BottomNavigationItemOptions extends IllustSlotProps {
  decoration?: ReactNode;
}

export interface BottomNavigationProps extends ComponentPropsWithRef<'nav'>, BottomNavigationOptions {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

export type BottomNavigationItemProps<T extends ElementType = 'button'> = BottomNavigationItemOptions & {
  as?: T;
  value?: string;
  icon?: ReactNode;
  selected?: boolean;
} & Omit<ActionElementProps<T>, keyof BottomNavigationItemOptions | 'as' | 'value' | 'icon' | 'selected'>;

const NavigationContext = createContext<{ art: ReturnType<typeof resolveIllustSlot>; value?: string; select: (value: string) => void } | null>(null);

function Root({ value, defaultValue, onValueChange, showLabels, illustSlot, characterArt, decoration, children, ...props }: BottomNavigationProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.bottomNavigation;
  const part = useMoePart('bottom-navigation');
  const items = useMoePart('bottom-navigation-items');
  const [localValue, setLocalValue] = useState(defaultValue);
  const active = value ?? localValue;
  const select = (next: string) => {
    if (next === active) return;
    if (value === undefined) setLocalValue(next);
    onValueChange?.(next);
  };
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, nativeBody: true, defaultSize: '1.8rem', anchorTargets: ['active-item'] });
  return <NavigationContext.Provider value={{ value: active, select, art }}>
    <nav aria-label="Bottom navigation" {...props} {...part}
      data-show-labels={showLabels ?? defaults?.showLabels ?? true} {...art.host(props.style)}>
      <div {...items} data-moe-illust-slot-content="" data-illust-slot-native-body="">{children}</div>
      <IllustSlotLayers kind="legacy" part="bottom-navigation-illust-slot" art={art} />
      <IllustSlotLayers part="bottom-navigation-illust-slot" art={art} />
    <Decoration part="bottom-navigation-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </nav>
  </NavigationContext.Provider>;
}

function Item<T extends ElementType = 'button'>({ value, selected, icon, illustSlot, characterArt, decoration, children, onClick, ...props }: BottomNavigationItemProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.bottomNavigationItem;
  const context = useContext(NavigationContext);
  const part = useMoePart('bottom-navigation-item');
  const label = useMoePart('bottom-navigation-label');
  const iconPart = useMoePart('bottom-navigation-icon');
  const active = selected ?? (value !== undefined && value === context?.value);
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, bodyDisplay: 'flex', defaultSize: '1.35rem' });
  return <ActionElement<T> {...props as ActionElementProps<T>} {...part}
    data-selected={active || undefined} {...art.host(props.style)}
    aria-current={active ? 'page' : undefined}
    onClick={(event: MouseEvent<HTMLElement>) => {
      onClick?.(event);
      if (value !== undefined && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) context?.select(value);
    }}>
    <IllustSlotFrame art={art} part="bottom-navigation-item-illust-slot">
    {icon != null && <span {...iconPart} aria-hidden="true">{icon}</span>}
    <span {...label}>{children}</span>
    <IllustSlotLayers kind="legacy" part="bottom-navigation-item-illust-slot" art={art} />
    </IllustSlotFrame>
    {active && context && <IllustSlotLayers art={context.art} part="bottom-navigation-illust-slot" target="active-item" />}
    <Decoration part="bottom-navigation-item-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </ActionElement>;
}

export const BottomNavigation = Object.assign(Root, { Item });
