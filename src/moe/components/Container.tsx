import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { cssLength, spacingValue, type LayoutLength, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type ThemeTokens } from '../theme.js';

export type ContainerWidth = 'sm' | 'md' | 'lg' | 'xl' | 'none' | LayoutLength;

export interface ContainerOptions {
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

export function Container({ maxWidth, fluid, padding, style, ...props }: ContainerProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.container;
  const part = useMoePart('container');
  return <div {...props} {...part} data-fluid={fluid ?? defaults?.fluid ?? false} style={{
    '--moe-container-max-width': maxWidthValue(maxWidth ?? defaults?.maxWidth),
    '--moe-container-padding': spacingValue(padding ?? defaults?.padding),
    ...style,
  } as CSSProperties} />;
}
