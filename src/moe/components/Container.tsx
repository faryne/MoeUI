import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { cssLength, spacingValue, type LayoutLength, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type ThemeTokens } from '../theme.js';

export type ContainerWidth = 'sm' | 'md' | 'lg' | 'xl' | 'none' | LayoutLength;

export interface ContainerOptions extends IllustSlotProps {
  maxWidth?: ContainerWidth;
  fluid?: boolean;
  padding?: Spacing;
}

export interface ContainerProps extends ComponentPropsWithRef<'div'>, ContainerOptions {
  style?: CSSProperties & ThemeTokens;
}

function maxWidthValue(value: ContainerWidth | undefined) {
  if (value === 'sm' || value === 'md' || value === 'lg' || value === 'xl') return `var(--moe-container-${value})`;
  return cssLength(value);
}

export function Container({ illustSlot, characterArt, children, maxWidth, fluid, padding, style, ...props }: ContainerProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.container;
  const part = useMoePart('container');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { bodyDisplay: 'block', defaultSize: '20%' });
  return <div {...props} {...part} data-fluid={fluid ?? defaults?.fluid ?? false} {...art.host({
    '--moe-container-max-width': maxWidthValue(maxWidth ?? defaults?.maxWidth),
    '--moe-container-padding': spacingValue(padding ?? defaults?.padding),
    ...style,
  } as CSSProperties)}><IllustSlotFrame art={art} part="container-illust-slot">{children}</IllustSlotFrame></div>;
}
