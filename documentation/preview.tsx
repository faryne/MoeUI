import { type ComponentType } from 'react';
import { ThemeProvider, type Theme } from 'moe-ui';
import { siteThemes } from '../src/site/themes';
import * as basic from './examples/basic';
import * as forms from './examples/forms';
import * as feedback from './examples/feedback';
import * as theme from './examples/theme';
import * as layout from './examples/layout';
import * as navigation from './examples/navigation';
import * as menus from './examples/menus';
import * as illustSlot from './examples/illust-slot';

import { TemplatePreview, TemplateOverrides, TemplateScope } from '../examples/theme-template/Demo';

export const examples: Record<string, ComponentType> = { ...basic, ...forms, ...feedback, ...theme, ...layout, ...navigation, ...menus, ...illustSlot, TemplatePreview, TemplateOverrides, TemplateScope };

export const themes = siteThemes;

export function Preview({ name, theme }: { name: string; theme: Theme }) {
  const Example = examples[name];
  return <ThemeProvider className="doc-preview-theme" theme={theme}><Example /></ThemeProvider>;
}
