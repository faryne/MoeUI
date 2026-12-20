import type { ReactNode } from 'react';
import type { IllustSlot, Theme } from 'moe-ui';
import guide from './assets/guide.webp';
import guest from './assets/guest.webp';
import './theme.css';

// 自訂元件的設定鍵由主題作者宣告，可與其他主題並存。
declare module 'moe-ui' {
  interface ComponentThemeMap {
    'starlight.workLabel': { symbol?: ReactNode };
  }
}

const guideArt = { src: guide, alt: '觀星館員', label: '觀星館員' };
export const guestArt: IllustSlot = { src: guest, alt: '咖啡店員', label: '咖啡店員', presentation: { mode: 'flow', layout: 'side', anchor: 'right-center' } };

// 換成自己的 id 時，記得一起修改 theme.css 中的 data-moe-theme 與 data-moe-owner。
export const starlightTheme = {
  id: 'starlight-template',
  label: 'Starlight · 作者範本',
  tokens: {
    '--moe-bg': '#f1edf9',
    '--moe-surface': '#fffdfd',
    '--moe-input': '#ffffff',
    '--moe-ink': '#302744',
    '--moe-muted': '#625672',
    '--moe-border': '#8e7fa6',
    '--moe-soft-border': '#d8cde8',
    '--moe-accent': '#654d90',
    '--moe-on-accent': '#ffffff',
    '--moe-tint': '#e8def5',
    '--moe-focus': '#365bb0',
    '--moe-error': '#a52b53',
    '--moe-danger': '#a52b53',
    '--moe-on-danger': '#ffffff',
    '--moe-ornament': '#996820',
    '--moe-shadow': '0 12px 28px #513b6d1a',
    '--moe-control-radius': '.65rem',
    '--moe-card-radius': '1.25rem .35rem 1.25rem .35rem',
    '--moe-dialog-radius': '1.4rem .45rem',
    '--moe-motion': '180ms',
    '--moe-space-sm': '.6rem',
    '--moe-space-md': '1rem',
  },
  components: {
    container: { maxWidth: 'lg', padding: 'md' },
    stack: { gap: 'md' },
    grid: { gap: 'md' },
    button: { decoration: <span className="starlight-button-star">✦</span> },
    iconButton: { decoration: null },
    card: { decoration: <span className="starlight-card-crest">✧</span> },
    tabs: {
      layout: 'horizontal',
      renderLabel: ({ label, count }) => <span className="starlight-tab-label">
        <span aria-hidden="true">✧</span><span>{label}</span>
        {count !== undefined && <span className="starlight-tab-count" aria-hidden="true">{count}</span>}
      </span>,
    },
    select: { indicator: '▾', itemIndicator: '✦' },
    checkbox: { checkedIndicator: '✦', indeterminateIndicator: '−' },
    switch: { thumb: '☾' },
    dialog: { illustSlot: { ...guideArt, presentation: { mode: 'flow', layout: 'side', anchor: 'left-center' } }, presentation: 'standard' },
    emptyState: { illustSlot: guideArt },
    list: { density: 'compact', divider: true, illustSlot: guideArt },
    loading: { indicator: '✦' },
    'starlight.workLabel': { symbol: '✧' },
  },
} satisfies Theme;
