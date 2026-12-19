import type { Theme } from 'moe-ui';
import curator from './curator.webp';
import './theme.css';

export const observatory = {
  id: 'observatory', label: 'Observatory',
  components: { dialog: { characterArt: { src: curator, label: '觀星館員' } }, emptyState: { characterArt: { src: curator } } },
} satisfies Theme;
