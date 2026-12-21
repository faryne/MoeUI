import type { ReactNode } from 'react';
import { useMoePart, useMoeTheme, type Theme } from 'moe-ui';
import curator from './curator.webp';
import './theme.css';

// 擴充安裝套件所公開的 Theme 型別，使用消費端自己的元件。
declare module 'moe-ui' {
  interface ComponentThemeMap {
    'consumer.workLabel': { symbol?: ReactNode };
  }
}

export const twilight = {
  id: 'consumer-twilight', label: 'Twilight · 自訂 Theme',
  tokens: {
    '--moe-bg': '#e9f3f1', '--moe-surface': '#f8fcfa', '--moe-input': '#fff',
    '--moe-ink': '#1e3b43', '--moe-muted': '#526b72', '--moe-border': '#8eaeb2',
    '--moe-accent': '#276870', '--moe-on-accent': '#fff', '--moe-tint': '#d8eae5',
    '--moe-soft-border': '#c0d6d5', '--moe-ornament': '#b77c35', '--moe-card-radius': '1.25rem .2rem',
  },
  components: {
    dialog: { illustSlot: { src: curator, alt: '觀星館員', presentation: { mode: 'flow', layout: 'side', anchor: 'left-center' } }, presentation: 'stage' },
    emptyState: { illustSlot: { src: curator } },
    list: { illustSlot: { src: curator, alt: '觀星館員' }, density: 'compact', divider: true },
    button: { decoration: <span className="consumer-button-spark">✦</span> },
    'consumer.workLabel': { symbol: '✧' },
  },
} satisfies Theme;

export function WorkLabel({ children }: { children: ReactNode }) {
  const { theme } = useMoeTheme();
  const part = useMoePart('consumer-work-label');
  return <strong {...part}>{theme.components?.['consumer.workLabel']?.symbol} {children}</strong>;
}
