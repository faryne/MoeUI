import type { Theme } from '../moe/index.js';
import cafe from './artwork/cafe.webp';
import librarian from './artwork/librarian.webp';

export const sliceOfLife = {
  id: 'slice-of-life', label: 'Slice of life',
  components: {
    dialog: { illustSlot: { src: cafe, width: 586, height: 600, label: '咖啡店員' } }, switch: { thumb: '✿' },
    emptyState: { illustSlot: { src: cafe, width: 586, height: 600 } },
  },
} satisfies Theme;

export const gothicLolita = {
  id: 'gothic-lolita', label: 'Gothic lolita',
  components: {
    dialog: { illustSlot: { src: librarian, width: 589, height: 600, label: '書館館主' } }, select: { indicator: '▾' }, switch: { thumb: '◆' },
    emptyState: { illustSlot: { src: librarian, width: 589, height: 600 } },
  },
} satisfies Theme;
