import type { IllustSlot, Theme } from '@faryne/moe-ui';
import { gothicLolita as gothic, sliceOfLife as slice } from '../src/themes/dev';
import cafe from './artwork/cafe.webp';
import librarian from './artwork/librarian.webp';

// 網站提供自己的素材，公開套件的 Theme 本身不含圖片。
function illustrated(theme: Theme, art: IllustSlot): Theme {
  return { ...theme, components: { ...theme.components, dialog: { ...theme.components?.dialog, illustSlot: art }, emptyState: { ...theme.components?.emptyState, illustSlot: art } } };
}

export const sliceOfLife = illustrated(slice, { src: cafe, width: 586, height: 600, label: '咖啡店員' });
export const gothicLolita = illustrated(gothic, { src: librarian, width: 589, height: 600, label: '書館館主' });
