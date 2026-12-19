import type { ElementType, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export type LinkUnderline = 'always' | 'hover' | 'none';

export interface LinkOptions {
  underline?: LinkUnderline;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export type LinkProps<T extends ElementType = 'a'> = LinkOptions & {
  as?: T;
  leading?: ReactNode;
  trailing?: ReactNode;
} & Omit<ActionElementProps<T>, keyof LinkOptions | 'as' | 'leading' | 'trailing'>;

export function Link<T extends ElementType = 'a'>({ as, underline, leading, trailing, characterArt, decoration, children, ...props }: LinkProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.link;
  const part = useMoePart('link');
  const label = useMoePart('link-label');
  const leadingPart = useMoePart('link-leading');
  const trailingPart = useMoePart('link-trailing');
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  return <ActionElement<T> {...props as ActionElementProps<T>} as={as ?? 'a' as T} {...part}
    data-underline={underline ?? defaults?.underline ?? 'always'} data-has-character-art={Boolean(art)}>
    <CharacterArtSlot part="link-character-art" art={art} />
    {leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
    <span {...label}>{children}</span>
    {trailing != null && <span {...trailingPart} aria-hidden="true">{trailing}</span>}
    <Decoration part="link-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </ActionElement>;
}
