import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { spacingValue, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type ThemeTokens } from '../theme.js';
import { Decoration } from './Decoration.js';

export type ListDensity = 'compact' | 'comfortable';

export interface ListOptions extends IllustSlotProps {
  density?: ListDensity;
  divider?: boolean;
  gap?: Spacing;
  markers?: boolean;
}

export type ListProps = ListOptions & { style?: CSSProperties & ThemeTokens } & (
  ({ as?: 'ul' } & ComponentPropsWithRef<'ul'>) | ({ as: 'ol' } & ComponentPropsWithRef<'ol'>)
);

export interface ListItemProps extends ComponentPropsWithRef<'li'>, IllustSlotProps {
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
  const art = resolveIllustSlot(props, defaults, { preserveLegacy: true, nativeBody: true, hostDisplay: "block" });
  const attributes = {
    ...part,
    "data-moe-illust-slot-content": "", "data-illust-slot-native-body": "",
    role: props.role ?? 'list',
    'data-density': props.density ?? defaults?.density ?? 'comfortable',
    'data-divider': props.divider ?? defaults?.divider ?? false,
    'data-markers': props.markers ?? defaults?.markers ?? props.as === 'ol',
    style: { '--moe-list-gap': spacingValue(props.gap ?? defaults?.gap), ...props.style } as CSSProperties,
  };
  // 立繪與語意清單並列，切換角色時保留原本 ul / ol 與其子項目。
  let list: ReactNode;
  if (props.as === 'ol') {
    const { as, density, divider, gap, markers, illustSlot, characterArt, style, ...native } = props;
    list = <ol {...native} {...attributes} />;
  } else {
    const { as, density, divider, gap, markers, illustSlot, characterArt, style, ...native } = props;
    list = <ul {...native} {...attributes} />;
  }
  return <div {...layout} {...art.host()}>
    {list}
    <IllustSlotLayers part="list-illust-slot" art={art} kind="all" />
  </div>;
}

export function ListItem({ illustSlot, characterArt, leading, trailing, selected, decoration, children, ...props }: ListItemProps) {
  const { theme } = useMoeTheme();
  const part = useMoePart('list-item');
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.listItem, { defaultSize: '3rem' });
  const layout = useMoePart('list-item-layout');
  const leadingPart = useMoePart('list-item-leading');
  const contentPart = useMoePart('list-item-content');
  const trailingPart = useMoePart('list-item-trailing');
  const ornament = decoration === undefined ? theme.components?.listItem?.decoration : decoration;
  return <li {...props} {...part} data-selected={selected || undefined} {...art.host(props.style)}>
    <IllustSlotFrame art={art} part="list-item-illust-slot">
    <div {...layout}>
      {leading != null && <div {...leadingPart}>{leading}</div>}
      <div {...contentPart}>{children}</div>
      {trailing != null && <div {...trailingPart}>{trailing}</div>}
    </div>
    <Decoration part="list-item-decoration">{ornament}</Decoration>
    </IllustSlotFrame>
  </li>;
}
