import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { cssLength, positiveInteger, responsiveVars, spacingValue, type LayoutLength, type Responsive, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type ThemeTokens } from '../theme.js';

export interface GridOptions extends IllustSlotProps {
  columns?: Responsive<number>;
  minItemWidth?: LayoutLength;
  gap?: Spacing;
  rowGap?: Spacing;
  columnGap?: Spacing;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyItems'];
}

export interface GridProps extends ComponentPropsWithRef<'div'>, GridOptions {
  style?: CSSProperties & ThemeTokens;
}

export interface GridItemOptions extends IllustSlotProps {
  colSpan?: Responsive<number | 'full'>;
  rowSpan?: Responsive<number>;
}

export interface GridItemProps extends ComponentPropsWithRef<'div'>, GridItemOptions {
  style?: CSSProperties & ThemeTokens;
}

function GridRoot({ illustSlot, characterArt, children, columns, minItemWidth, gap, rowGap, columnGap, align, justify, style, ...props }: GridProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.grid;
  const part = useMoePart('grid');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { bodyDisplay: 'grid', defaultSize: '20%' });
  // 實例指定自動欄寬時可覆寫 Theme 的固定欄數；同層兩者皆有則優先採欄數。
  const count = columns ?? (minItemWidth === undefined ? defaults?.columns : undefined);
  const minimum = minItemWidth ?? defaults?.minItemWidth;
  const auto = count === undefined && minimum !== undefined;
  return <div {...props} {...part} data-layout={auto ? 'auto' : 'columns'} {...art.host({
    ...responsiveVars('--moe-grid-columns', count, value => String(positiveInteger(value))),
    '--moe-grid-min-item-width': auto ? cssLength(minimum) : undefined,
    '--moe-grid-gap': spacingValue(gap ?? defaults?.gap),
    '--moe-grid-row-gap': spacingValue(rowGap ?? (gap === undefined ? defaults?.rowGap : undefined)),
    '--moe-grid-column-gap': spacingValue(columnGap ?? (gap === undefined ? defaults?.columnGap : undefined)),
    '--moe-grid-align': align ?? defaults?.align,
    '--moe-grid-justify': justify ?? defaults?.justify,
    ...style,
  } as CSSProperties)}><IllustSlotFrame art={art} part="grid-illust-slot">{children}</IllustSlotFrame></div>;
}

function GridItem({ illustSlot, characterArt, children, colSpan, rowSpan, style, ...props }: GridItemProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.gridItem;
  const part = useMoePart('grid-item');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { bodyDisplay: 'block', defaultSize: '20%' });
  return <div {...props} {...part} {...art.host({
    ...responsiveVars('--moe-grid-col-span', colSpan ?? defaults?.colSpan, value => value === 'full' ? '1 / -1' : `span min(${positiveInteger(value)}, var(--moe-grid-column-count, ${positiveInteger(value)}))`),
    ...responsiveVars('--moe-grid-row-span', rowSpan ?? defaults?.rowSpan, value => `span ${positiveInteger(value)}`),
    ...style,
  } as CSSProperties)}><IllustSlotFrame art={art} part="grid-item-illust-slot">{children}</IllustSlotFrame></div>;
}

export const Grid = Object.assign(GridRoot, { Item: GridItem });
