import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  decoration?: ReactNode;
}

export function Button({ variant = 'secondary', size = 'md', loading = false, leading, trailing,
  decoration, disabled, type = 'button', children, ...props }: ButtonProps) {
  const { theme } = useMoeTheme();
  const root = useMoePart('button');
  const content = useMoePart('button-content');
  const spinner = useMoePart('button-spinner');
  const leadingPart = useMoePart('button-leading');
  const trailingPart = useMoePart('button-trailing');
  const ornament = decoration === undefined ? theme.components?.button?.decoration : decoration;

  return (
    <button {...props} {...root} type={type} disabled={disabled || loading}
      aria-busy={loading || props['aria-busy']} data-variant={variant} data-size={size} data-loading={loading || undefined}>
      {loading ? <span {...spinner} aria-hidden="true" /> : leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
      <span {...content}>{children}</span>
      {trailing != null && <span {...trailingPart} aria-hidden="true">{trailing}</span>}
      <Decoration part="button-decoration">{ornament}</Decoration>
    </button>
  );
}
