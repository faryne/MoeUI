import type { ElementType, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Button, type ButtonOptions, type ButtonProps } from './Button.js';

export type IconButtonOptions = ButtonOptions;

export type IconButtonProps<T extends ElementType = 'button'> = Omit<ButtonProps<T>, 'as' | 'children' | 'leading' | 'trailing' | 'aria-label'> & {
  as?: T;
  icon: ReactNode;
  'aria-label': string;
};

export function IconButton<T extends ElementType = 'button'>({ icon, variant, size, decoration, loading, ...props }: IconButtonProps<T>) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.iconButton;
  const iconPart = useMoePart('icon-button-icon');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;

  return (
    <Button<T> {...props as ButtonProps<T>} variant={variant ?? defaults?.variant ?? 'quiet'} size={size ?? defaults?.size}
      decoration={ornament} loading={loading} data-moe-icon-button="">
      {!loading && <span {...iconPart} aria-hidden="true">{icon}</span>}
    </Button>
  );
}
