import type { ComponentPropsWithRef, CSSProperties } from 'react';
import { responsiveVars, spacingValue, type Responsive, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type ThemeTokens } from '../theme.js';

export type StackDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse';

export interface StackOptions {
  direction?: Responsive<StackDirection>;
  gap?: Spacing;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

export interface StackProps extends ComponentPropsWithRef<'div'>, StackOptions {
  style?: CSSProperties & ThemeTokens;
}

export function Stack({ direction, gap, align, justify, wrap, style, ...props }: StackProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.stack;
  const part = useMoePart('stack');
  return <div {...props} {...part} data-wrap={wrap ?? defaults?.wrap ?? false} style={{
    ...responsiveVars('--moe-stack-direction', direction ?? defaults?.direction, value => value),
    '--moe-stack-gap': spacingValue(gap ?? defaults?.gap),
    '--moe-stack-align': align ?? defaults?.align,
    '--moe-stack-justify': justify ?? defaults?.justify,
    ...style,
  } as CSSProperties} />;
}
