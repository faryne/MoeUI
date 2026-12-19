import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { spacingValue, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type CharacterArt, type ThemeTokens } from '../theme.js';
import { Decoration } from './Decoration.js';

export type ListDensity = 'compact' | 'comfortable';

export interface ListOptions {
  density?: ListDensity;
  divider?: boolean;
  gap?: Spacing;
  markers?: boolean;
  characterArt?: CharacterArt | null;
}

export type ListProps = ListOptions & { style?: CSSProperties & ThemeTokens } & (
  ({ as?: 'ul' } & ComponentPropsWithRef<'ul'>) | ({ as: 'ol' } & ComponentPropsWithRef<'ol'>)
);

export interface ListItemProps extends ComponentPropsWithRef<'li'> {
  leading?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  decoration?: ReactNode;
}

export function List(props: ListProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.list;
  const part = useMoePart('list');
  const layout = useMoePart('list-layout');
  const characterArtPart = useMoePart('list-character-art');
  const image = props.characterArt === undefined ? defaults?.characterArt : props.characterArt;
  const attributes = {
    ...part,
    role: props.role ?? 'list',
    'data-density': props.density ?? defaults?.density ?? 'comfortable',
    'data-divider': props.divider ?? defaults?.divider ?? false,
    'data-markers': props.markers ?? defaults?.markers ?? props.as === 'ol',
    style: { '--moe-list-gap': spacingValue(props.gap ?? defaults?.gap), ...props.style } as CSSProperties,
  };
  // 立繪與語意清單並列，切換角色時保留原本 ul / ol 與其子項目。
  let list: ReactNode;
  if (props.as === 'ol') {
    const { as, density, divider, gap, markers, characterArt, style, ...native } = props;
    list = <ol {...native} {...attributes} />;
  } else {
    const { as, density, divider, gap, markers, characterArt, style, ...native } = props;
    list = <ul {...native} {...attributes} />;
  }
  return <div {...layout} data-has-character-art={Boolean(image)}>
    {list}
    {image && <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>}
  </div>;
}

export function ListItem({ leading, trailing, selected, decoration, children, ...props }: ListItemProps) {
  const { theme } = useMoeTheme();
  const part = useMoePart('list-item');
  const layout = useMoePart('list-item-layout');
  const leadingPart = useMoePart('list-item-leading');
  const contentPart = useMoePart('list-item-content');
  const trailingPart = useMoePart('list-item-trailing');
  const ornament = decoration === undefined ? theme.components?.listItem?.decoration : decoration;
  return <li {...props} {...part} data-selected={selected || undefined}>
    <div {...layout}>
      {leading != null && <div {...leadingPart}>{leading}</div>}
      <div {...contentPart}>{children}</div>
      {trailing != null && <div {...trailingPart}>{trailing}</div>}
    </div>
    <Decoration part="list-item-decoration">{ornament}</Decoration>
  </li>;
}
