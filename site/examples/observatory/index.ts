import type { Theme } from '@faryne/moe-ui';
import curator from './curator.webp';
import './theme.css';

export const observatory = {
  id: 'observatory', label: 'Observatory',
  components: { dialog: { illustSlot: { src: curator, label: '觀星館員' } }, emptyState: { illustSlot: { src: curator } } },
} satisfies Theme;
