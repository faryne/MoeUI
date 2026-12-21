import { baseTheme, type IllustSlot, type Theme } from '@faryne/moe-ui';
import { gothicLolita, sliceOfLife } from './illustrated-themes';
import { observatory } from './examples/observatory';
import { observatoryStage } from './examples/observatory/stage';

import { createStarlightTheme } from '../examples/theme-template/theme';
import guide from './artwork/starlight-guide.webp';
import guest from './artwork/starlight-guest.webp';

export const starlightTheme = createStarlightTheme({ src: guide, alt: '觀星館員', label: '觀星館員' });
export const guestArt = { src: guest, alt: '咖啡店員', label: '咖啡店員', presentation: { mode: 'flow', layout: 'side', anchor: 'right-center' } } satisfies IllustSlot;

export const siteThemes: Theme[] = [sliceOfLife, gothicLolita, observatory, observatoryStage, starlightTheme, baseTheme];
