import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import type { FeedbackTone } from './feedback.js';
import type { ControlSize } from './Field.js';

export interface BadgeProps extends ComponentPropsWithRef<'span'>, IllustSlotProps {
  tone?: FeedbackTone;
  size?: ControlSize;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export function Badge({ illustSlot, characterArt, tone = 'neutral', size = 'md', icon, decoration, children, ...props }: BadgeProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.badge, { inline: true, slotTargets: ['icon'] });
  const defaults = theme.components?.badge;
  const root = useMoePart('badge');
  const iconPart = useMoePart('badge-icon');
  const label = useMoePart('badge-label');
  const symbol = icon === undefined ? defaults?.icon : icon;

  return (
    <span {...props} {...root} data-tone={tone} data-size={size} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="badge-illust-slot">
      {symbol != null && <span {...iconPart} data-moe-illust-slot-fallback="" aria-hidden="true">{symbol}</span>}
      <span {...label}>{children}</span>
      <Decoration part="badge-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
      </IllustSlotFrame>
    </span>
  );
}
