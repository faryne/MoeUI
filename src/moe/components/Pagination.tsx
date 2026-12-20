import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers } from './IllustSlot.js';
import { useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import type { ControlSize } from './Field.js';
import { Decoration } from './Decoration.js';

export type PaginationItemType = 'page' | 'first' | 'previous' | 'next' | 'last';

export interface PaginationOptions extends IllustSlotProps {
  size?: ControlSize;
  siblingCount?: number;
  boundaryCount?: number;
  showFirstLast?: boolean;
  decoration?: ReactNode;
}

export interface PaginationProps extends ComponentPropsWithRef<'nav'>, PaginationOptions {
  count: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  disabled?: boolean;
  getItemLabel?: (type: PaginationItemType, page: number) => string;
  getPageHref?: (page: number) => string;
}

const nonNegative = (value: number) => Number.isFinite(value) ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.floor(value))) : 0;
const defaultItemLabel = (type: PaginationItemType, page: number) => type === 'page' ? `Page ${page}` : `${type[0].toUpperCase()}${type.slice(1)} page`;

// 先組合邊界與目前頁附近的頁碼，只在實際缺少多個頁碼時使用省略號。
function pageItems(count: number, page: number, siblings: number, boundaries: number) {
  const pages = new Set<number>();
  const addRange = (start: number, end: number) => {
    for (let n = Math.max(1, start); n <= Math.min(count, end); n++) pages.add(n);
  };
  addRange(1, boundaries);
  addRange(page - siblings, page + siblings);
  addRange(count - boundaries + 1, count);
  const items: (number | string)[] = [];
  let previous = 0;
  for (const n of [...pages].sort((a, b) => a - b)) {
    if (previous && n - previous === 2) items.push(previous + 1);
    else if (previous && n - previous > 2) items.push(`gap-${previous}`);
    items.push(n);
    previous = n;
  }
  return items;
}

export function Pagination({ count, page, defaultPage = 1, onPageChange, size, siblingCount, boundaryCount, showFirstLast, disabled = false,
  getItemLabel = defaultItemLabel, getPageHref, illustSlot, characterArt, decoration, ...props }: PaginationProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.pagination;
  const part = useMoePart('pagination');
  const list = useMoePart('pagination-list');
  const item = useMoePart('pagination-item');
  const gap = useMoePart('pagination-ellipsis');
  const [localPage, setLocalPage] = useState(defaultPage);
  const total = nonNegative(count);
  const current = Math.min(total, Math.max(1, nonNegative(page ?? localPage)));
  const siblings = nonNegative(siblingCount ?? defaults?.siblingCount ?? 1);
  const boundaries = nonNegative(boundaryCount ?? defaults?.boundaryCount ?? 1);
  const firstLast = showFirstLast ?? defaults?.showFirstLast ?? false;
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, nativeBody: true, defaultSize: '2.5rem', anchorTargets: ['current-page'] });
  const change = (next: number) => {
    if (next === current) return;
    if (page === undefined) setLocalPage(next);
    onPageChange?.(next);
  };
  const control = (type: PaginationItemType, target: number, content: ReactNode, blocked = false) => {
    const selected = type === 'page' && current === target;
    const isDisabled = disabled || blocked;
    const attributes = { ...item, 'data-type': type, 'aria-label': getItemLabel(type, target), 'aria-current': selected ? 'page' as const : undefined };
    return <li key={type === 'page' ? target : type}>
      {getPageHref && !isDisabled
        ? <a {...attributes} href={getPageHref(target)} onClick={event => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          if (onPageChange) { event.preventDefault(); change(target); }
        }}>{content}{selected && <IllustSlotLayers part="pagination-illust-slot" art={art} target="current-page" />}</a>
        : <button {...attributes} type="button" disabled={isDisabled} onClick={() => change(target)}>{content}{selected && <IllustSlotLayers part="pagination-illust-slot" art={art} target="current-page" />}</button>}
    </li>;
  };
  if (!total) return null;
  return <nav aria-label="Pagination" {...props} {...part} data-size={size ?? defaults?.size ?? 'md'} {...art.host(props.style)}>
    <IllustSlotLayers kind="legacy" part="pagination-illust-slot" art={art} />
    <ul {...list} data-moe-illust-slot-content="" data-illust-slot-native-body="">
      {firstLast && control('first', 1, '«', current === 1)}
      {control('previous', Math.max(1, current - 1), '‹', current === 1)}
      {pageItems(total, current, siblings, boundaries).map(value => typeof value === 'number'
        ? control('page', value, value)
        : <li key={value} {...gap} aria-hidden="true">…</li>)}
      {control('next', Math.min(total, current + 1), '›', current === total)}
      {firstLast && control('last', total, '»', current === total)}
    </ul>
    <IllustSlotLayers part="pagination-illust-slot" art={art} />
    <Decoration part="pagination-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </nav>;
}
