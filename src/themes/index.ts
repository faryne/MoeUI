import type { Theme } from '../moe/index.js';

export const sliceOfLife = {
  id: 'slice-of-life', label: 'Slice of life',
  components: { switch: { thumb: '✿' } },
} satisfies Theme;

export const gothicLolita = {
  id: 'gothic-lolita', label: 'Gothic lolita',
  components: { select: { indicator: '▾' }, switch: { thumb: '◆' } },
} satisfies Theme;
