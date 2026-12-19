import { Children, isValidElement, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export interface BreadcrumbsOptions {
  separator?: ReactNode;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export interface BreadcrumbsProps extends ComponentPropsWithRef<'nav'>, BreadcrumbsOptions {}

export function Breadcrumbs({ separator, characterArt, decoration, children, ...props }: BreadcrumbsProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.breadcrumbs;
  const part = useMoePart('breadcrumbs');
  const list = useMoePart('breadcrumbs-list');
  const item = useMoePart('breadcrumbs-item');
  const divider = useMoePart('breadcrumbs-separator');
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  const marker = separator === undefined ? (defaults?.separator === undefined ? '/' : defaults.separator) : separator;
  return <nav aria-label="Breadcrumb" {...props} {...part} data-has-character-art={Boolean(art)}>
    <CharacterArtSlot part="breadcrumbs-character-art" art={art} />
    <ol {...list} role="list">
      {Children.toArray(children).map((child, index) => <li key={isValidElement(child) ? child.key ?? index : index} {...item}>
        {index > 0 && marker != null && <span {...divider} aria-hidden="true">{marker}</span>}
        {child}
      </li>)}
    </ol>
    <Decoration part="breadcrumbs-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </nav>;
}
