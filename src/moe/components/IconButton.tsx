import type { ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Button, type ButtonProps } from './Button.js';

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'leading' | 'trailing' | 'aria-label'> {
  icon: ReactNode;
  'aria-label': string;
}

export function IconButton({ icon, variant = 'quiet', decoration, loading, ...props }: IconButtonProps) {
  const { theme } = useMoeTheme();
  const iconPart = useMoePart('icon-button-icon');
  const ornament = decoration === undefined ? theme.components?.iconButton?.decoration : decoration;

  return (
    <Button {...props} variant={variant} decoration={ornament} loading={loading} data-moe-icon-button="">
      {!loading && <span {...iconPart} aria-hidden="true">{icon}</span>}
    </Button>
  );
}
