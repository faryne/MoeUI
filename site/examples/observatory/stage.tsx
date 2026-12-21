import type { Theme } from '@faryne/moe-ui';
import { observatory } from './index.js';
import './stage.css';

// 測試主題作者用自己的結構、樣式與素材組成新元件外觀。
export const observatoryStage = {
  ...observatory,
  id: 'observatory-stage',
  label: 'Observatory · Stage',
  components: {
    ...observatory.components,
    tabs: {
      layout: 'rail',
      renderLabel: (option) => (
        <span className="stage-tab-label">
          <span className="stage-tab-star" aria-hidden="true">✧</span>
          <span>{option.label}</span>
          {option.count !== undefined && <span className="stage-tab-count" aria-hidden="true">{option.count}</span>}
        </span>
      ),
    },
    dialog: { illustSlot: { ...observatory.components.dialog.illustSlot, presentation: { mode: 'flow', layout: 'side', anchor: 'left-center' } }, presentation: 'stage' },
    button: { decoration: <><span className="stage-button-frame" /><span className="stage-button-face" /><span className="stage-button-gem" /></> },
    card: { decoration: <><span className="stage-card-inlay" /><span className="stage-card-crest">✦</span><span className="stage-card-corner" /></> },
    select: { indicator: '▾', itemIndicator: '✧' },
    checkbox: { checkedIndicator: '✦' },
    switch: { thumb: '✧' },
    loading: { indicator: '✦' },
  },
} satisfies Theme;
