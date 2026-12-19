import type { ThemeTokens } from './theme.js';

export type LayoutBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl';
export type Responsive<T> = T | Partial<Record<LayoutBreakpoint, T>>;
export type LayoutLength = string | number;
export type Spacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | (string & {}) | number;

const breakpoints: LayoutBreakpoint[] = ['base', 'sm', 'md', 'lg', 'xl'];
const spaceTokens = new Set(['none', 'xs', 'sm', 'md', 'lg', 'xl']);

export function cssLength(value: LayoutLength | undefined) {
  return typeof value === 'number' ? `${value}px` : value;
}

export function spacingValue(value: Spacing | undefined) {
  if (typeof value === 'string' && spaceTokens.has(value)) return `var(--moe-space-${value})`;
  return cssLength(value);
}

// 以 CSS 變數及 media query 解析斷點，SSR 與瀏覽器使用相同 DOM。
export function responsiveVars<T extends string | number>(name: `--moe-${string}`, value: Responsive<T> | undefined, format: (value: T) => string): ThemeTokens {
  if (value === undefined) return {};
  const values = typeof value === 'object' ? value : { base: value };
  const result: ThemeTokens = {};
  for (const breakpoint of breakpoints) {
    const entry = values[breakpoint];
    const key: `--moe-${string}` = breakpoint === 'base' ? name : `${name}-${breakpoint}`;
    if (entry !== undefined) result[key] = format(entry);
  }
  return result;
}

export function positiveInteger(value: number) {
  return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
}
