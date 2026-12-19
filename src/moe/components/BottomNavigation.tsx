import { createContext, useContext, useState, type ComponentPropsWithRef, type ElementType, type MouseEvent, type ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export interface BottomNavigationOptions {
  showLabels?: boolean;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export interface BottomNavigationItemOptions {
  characterArt?: CharacterArt | null;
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

const NavigationContext = createContext<{ value?: string; select: (value: string) => void } | null>(null);

function Root({ value, defaultValue, onValueChange, showLabels, characterArt, decoration, children, ...props }: BottomNavigationProps) {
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
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  return <NavigationContext.Provider value={{ value: active, select }}>
    <nav aria-label="Bottom navigation" {...props} {...part}
      data-show-labels={showLabels ?? defaults?.showLabels ?? true} data-has-character-art={Boolean(art)}>
      <div {...items}>{children}</div>
      <CharacterArtSlot part="bottom-navigation-character-art" art={art} />
      <Decoration part="bottom-navigation-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </nav>
  </NavigationContext.Provider>;
}

function Item<T extends ElementType = 'button'>({ value, selected, icon, characterArt, decoration, children, onClick, ...props }: BottomNavigationItemProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.bottomNavigationItem;
  const context = useContext(NavigationContext);
  const part = useMoePart('bottom-navigation-item');
  const label = useMoePart('bottom-navigation-label');
  const iconPart = useMoePart('bottom-navigation-icon');
  const active = selected ?? (value !== undefined && value === context?.value);
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  return <ActionElement<T> {...props as ActionElementProps<T>} {...part}
    data-selected={active || undefined} data-has-character-art={Boolean(art)}
    aria-current={active ? 'page' : undefined}
    onClick={(event: MouseEvent<HTMLElement>) => {
      onClick?.(event);
      if (value !== undefined && !event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) context?.select(value);
    }}>
    {icon != null && <span {...iconPart} aria-hidden="true">{icon}</span>}
    <span {...label}>{children}</span>
    <CharacterArtSlot part="bottom-navigation-item-character-art" art={art} />
    <Decoration part="bottom-navigation-item-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </ActionElement>;
}

export const BottomNavigation = Object.assign(Root, { Item });
