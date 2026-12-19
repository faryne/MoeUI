import type { AriaAttributes, ElementType, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { Decoration } from './Decoration.js';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  decoration?: ReactNode;
}

export type ButtonProps<T extends ElementType = 'button'> = ButtonOptions & {
  as?: T;
  loading?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
} & Omit<ActionElementProps<T>, keyof ButtonOptions | 'as' | 'loading' | 'leading' | 'trailing'>;

export function Button<T extends ElementType = 'button'>({ variant, size, loading = false, leading, trailing,
  decoration, disabled, children, ...props }: ButtonProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.button;
  const root = useMoePart('button');
  const content = useMoePart('button-content');
  const spinner = useMoePart('button-spinner');
  const leadingPart = useMoePart('button-leading');
  const trailingPart = useMoePart('button-trailing');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;

  return (
    <ActionElement<T> {...props as ActionElementProps<T>} {...root} disabled={disabled || loading}
      aria-busy={loading || (props as AriaAttributes)['aria-busy']} data-variant={variant ?? defaults?.variant ?? 'secondary'}
      data-size={size ?? defaults?.size ?? 'md'} data-loading={loading || undefined}>
      {loading ? <span {...spinner} aria-hidden="true" /> : leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
      <span {...content}>{children}</span>
      {trailing != null && <span {...trailingPart} aria-hidden="true">{trailing}</span>}
      <Decoration part="button-decoration">{ornament}</Decoration>
    </ActionElement>
  );
}
