import type { Theme } from '../moe/index.js';
import cafe from './artwork/cafe.webp';
import librarian from './artwork/librarian.webp';

export const sliceOfLife = {
  id: 'slice-of-life', label: 'Slice of life',
  components: {
    dialog: { characterArt: { src: cafe, label: '咖啡店員' } }, switch: { thumb: '✿' },
    emptyState: { characterArt: { src: cafe } },
  },
} satisfies Theme;

export const gothicLolita = {
  id: 'gothic-lolita', label: 'Gothic lolita',
  components: {
    dialog: { characterArt: { src: librarian, label: '書館館主' } }, select: { indicator: '▾' }, switch: { thumb: '◆' },
    emptyState: { characterArt: { src: librarian } },
  },
} satisfies Theme;
