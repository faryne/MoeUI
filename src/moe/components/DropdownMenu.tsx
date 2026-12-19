import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-dropdown-menu';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export interface DropdownMenuOptions {
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
  showArrow?: boolean;
}

export type DropdownMenuRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type DropdownMenuTriggerProps = ComponentPropsWithRef<typeof Primitive.Trigger>;
export interface DropdownMenuContentProps extends Omit<ComponentPropsWithRef<typeof Primitive.Content>, 'asChild' | 'forceMount'>, DropdownMenuOptions {}
export type DropdownMenuLabelProps = ComponentPropsWithRef<typeof Primitive.Label>;
export type DropdownMenuSeparatorProps = ComponentPropsWithRef<typeof Primitive.Separator>;
export type DropdownMenuGroupProps = ComponentPropsWithRef<typeof Primitive.Group>;
export type DropdownMenuItemProps = ComponentPropsWithRef<typeof Primitive.Item>;
export type DropdownMenuCheckboxItemProps = Omit<ComponentPropsWithRef<typeof Primitive.CheckboxItem>, 'asChild'>;
export type DropdownMenuRadioGroupProps = ComponentPropsWithRef<typeof Primitive.RadioGroup>;
export type DropdownMenuRadioItemProps = Omit<ComponentPropsWithRef<typeof Primitive.RadioItem>, 'asChild'>;
export type DropdownMenuSubProps = ComponentPropsWithRef<typeof Primitive.Sub>;
export type DropdownMenuSubTriggerProps = ComponentPropsWithRef<typeof Primitive.SubTrigger>;
export interface DropdownMenuSubContentProps extends Omit<ComponentPropsWithRef<typeof Primitive.SubContent>, 'asChild' | 'forceMount'>, DropdownMenuOptions {}

function Trigger(props: DropdownMenuTriggerProps) {
  return <Primitive.Trigger {...props} {...useMoePart('dropdown-menu-trigger')} data-moe-dropdown-menu-trigger="" />;
}

function MenuLayout({ children, characterArt, decoration, showArrow }: DropdownMenuOptions & { children: ReactNode }) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.dropdownMenu;
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  const layout = useMoePart('dropdown-menu-layout');
  const items = useMoePart('dropdown-menu-items');
  const arrow = useMoePart('dropdown-menu-arrow');
  return <>
    <div {...layout} data-has-character-art={Boolean(art)}>
      <CharacterArtSlot part="dropdown-menu-character-art" art={art} />
      <div {...items} role="presentation">{children}</div>
    </div>
    <Decoration part="dropdown-menu-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    {(showArrow ?? defaults?.showArrow ?? false) && <Primitive.Arrow {...arrow} />}
  </>;
}

function Content({ characterArt, decoration, showArrow, children, sideOffset = 5, align = 'start', collisionPadding = 8, ...props }: DropdownMenuContentProps) {
  const { portal } = useMoeTheme();
  const part = useMoePart('dropdown-menu');
  if (!portal) return null;
  return <Primitive.Portal container={portal}>
    <Primitive.Content {...props} {...part} sideOffset={sideOffset} align={align} collisionPadding={collisionPadding}>
      <MenuLayout characterArt={characterArt} decoration={decoration} showArrow={showArrow}>{children}</MenuLayout>
    </Primitive.Content>
  </Primitive.Portal>;
}

function Item(props: DropdownMenuItemProps) {
  return <Primitive.Item {...props} {...useMoePart('dropdown-menu-item')} />;
}

function CheckboxItem({ children, ...props }: DropdownMenuCheckboxItemProps) {
  const part = useMoePart('dropdown-menu-item');
  const indicator = useMoePart('dropdown-menu-item-indicator');
  return <Primitive.CheckboxItem {...props} {...part} data-item-kind="checkbox">
    <span {...indicator} aria-hidden="true"><Primitive.ItemIndicator>{props.checked === 'indeterminate' ? '−' : '✓'}</Primitive.ItemIndicator></span>
    {children}
  </Primitive.CheckboxItem>;
}

function RadioItem({ children, ...props }: DropdownMenuRadioItemProps) {
  const part = useMoePart('dropdown-menu-item');
  const indicator = useMoePart('dropdown-menu-item-indicator');
  return <Primitive.RadioItem {...props} {...part} data-item-kind="radio">
    <span {...indicator} aria-hidden="true"><Primitive.ItemIndicator>●</Primitive.ItemIndicator></span>{children}
  </Primitive.RadioItem>;
}

function Label(props: DropdownMenuLabelProps) {
  return <Primitive.Label {...props} {...useMoePart('dropdown-menu-label')} />;
}

function Separator(props: DropdownMenuSeparatorProps) {
  return <Primitive.Separator {...props} {...useMoePart('dropdown-menu-separator')} />;
}

function Group(props: DropdownMenuGroupProps) {
  return <Primitive.Group {...props} {...useMoePart('dropdown-menu-group')} />;
}

function SubTrigger(props: DropdownMenuSubTriggerProps) {
  return <Primitive.SubTrigger {...props} {...useMoePart('dropdown-menu-item')} data-item-kind="submenu" />;
}

function SubContent({ characterArt, decoration, showArrow, children, sideOffset = 5, collisionPadding = 8, ...props }: DropdownMenuSubContentProps) {
  const { portal } = useMoeTheme();
  const part = useMoePart('dropdown-menu');
  if (!portal) return null;
  return <Primitive.Portal container={portal}>
    <Primitive.SubContent {...props} {...part} data-submenu="" sideOffset={sideOffset} collisionPadding={collisionPadding}>
      <MenuLayout characterArt={characterArt} decoration={decoration} showArrow={showArrow}>{children}</MenuLayout>
    </Primitive.SubContent>
  </Primitive.Portal>;
}

export const DropdownMenu = {
  Root: Primitive.Root, Trigger, Content, Item, CheckboxItem, RadioGroup: Primitive.RadioGroup, RadioItem,
  Group, Label, Separator, Sub: Primitive.Sub, SubTrigger, SubContent,
};
