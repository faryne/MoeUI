import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-popover';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export interface PopoverOptions {
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
  showArrow?: boolean;
}

export type PopoverRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type PopoverTriggerProps = ComponentPropsWithRef<typeof Primitive.Trigger>;
export type PopoverAnchorProps = ComponentPropsWithRef<typeof Primitive.Anchor>;
export type PopoverCloseProps = ComponentPropsWithRef<typeof Primitive.Close>;
export interface PopoverContentProps extends Omit<ComponentPropsWithRef<typeof Primitive.Content>, 'asChild' | 'forceMount'>, PopoverOptions {}

function Trigger(props: PopoverTriggerProps) {
  return <Primitive.Trigger {...props} {...useMoePart('popover-trigger')} data-moe-popover-trigger="" />;
}

function Close(props: PopoverCloseProps) {
  return <Primitive.Close {...props} {...useMoePart('popover-close')} data-moe-popover-close="" />;
}

function Content({ characterArt, decoration, showArrow, children, sideOffset = 6, collisionPadding = 8, ...props }: PopoverContentProps) {
  const { theme, portal } = useMoeTheme();
  const defaults = theme.components?.popover;
  const part = useMoePart('popover');
  const layout = useMoePart('popover-layout');
  const body = useMoePart('popover-body');
  const arrow = useMoePart('popover-arrow');
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  if (!portal) return null;
  return <Primitive.Portal container={portal}>
    <Primitive.Content {...props} {...part} sideOffset={sideOffset} collisionPadding={collisionPadding} data-has-character-art={Boolean(art)}>
      <div {...layout}>
        <div {...body}>{children}</div>
        <CharacterArtSlot part="popover-character-art" art={art} />
      </div>
      <Decoration part="popover-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
      {(showArrow ?? defaults?.showArrow ?? true) && <Primitive.Arrow {...arrow} />}
    </Primitive.Content>
  </Primitive.Portal>;
}

export const Popover = { Root: Primitive.Root, Trigger, Anchor: Primitive.Anchor, Content, Close };
