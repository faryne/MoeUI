import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import type { FeedbackTone } from './feedback.js';
import type { ControlSize } from './Field.js';

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  tone?: FeedbackTone;
  size?: ControlSize;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export function Badge({ tone = 'neutral', size = 'md', icon, decoration, children, ...props }: BadgeProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.badge;
  const root = useMoePart('badge');
  const iconPart = useMoePart('badge-icon');
  const label = useMoePart('badge-label');
  const symbol = icon === undefined ? defaults?.icon : icon;

  return (
    <span {...props} {...root} data-tone={tone} data-size={size}>
      {symbol != null && <span {...iconPart} aria-hidden="true">{symbol}</span>}
      <span {...label}>{children}</span>
      <Decoration part="badge-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </span>
  );
}
