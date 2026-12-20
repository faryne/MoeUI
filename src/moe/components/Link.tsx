import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ElementType, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { Decoration } from './Decoration.js';

export type LinkUnderline = 'always' | 'hover' | 'none';

export interface LinkOptions extends IllustSlotProps {
  underline?: LinkUnderline;
  decoration?: ReactNode;
}

export type LinkProps<T extends ElementType = 'a'> = LinkOptions & {
  as?: T;
  leading?: ReactNode;
  trailing?: ReactNode;
} & Omit<ActionElementProps<T>, keyof LinkOptions | 'as' | 'leading' | 'trailing'>;

export function Link<T extends ElementType = 'a'>({ as, underline, leading, trailing, illustSlot, characterArt, decoration, children, ...props }: LinkProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.link;
  const part = useMoePart('link');
  const label = useMoePart('link-label');
  const leadingPart = useMoePart('link-leading');
  const trailingPart = useMoePart('link-trailing');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, inline: true });
  return <ActionElement<T> {...props as ActionElementProps<T>} as={as ?? 'a' as T} {...part}
    data-underline={underline ?? defaults?.underline ?? 'always'} {...art.host(props.style)}>
    <IllustSlotFrame art={art} part="link-illust-slot">
    <IllustSlotLayers kind="legacy" part="link-illust-slot" art={art} />
    {leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
    <span {...label}>{children}</span>
    {trailing != null && <span {...trailingPart} aria-hidden="true">{trailing}</span>}
    <Decoration part="link-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </IllustSlotFrame>
  </ActionElement>;
}
