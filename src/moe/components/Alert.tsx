import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import type { ControlSize } from './Field.js';
import { feedbackIcons, type FeedbackTone, type FeedbackVariant } from './feedback.js';

export interface AlertOptions extends IllustSlotProps {
  tone?: FeedbackTone;
  size?: ControlSize;
  variant?: FeedbackVariant;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export interface AlertProps extends Omit<ComponentPropsWithRef<'div'>, 'title'>, AlertOptions {
  title?: ReactNode;
  actions?: ReactNode;
  announce?: 'off' | 'polite' | 'assertive';
}

export function Alert({ tone, size, variant, title, icon, illustSlot, characterArt, actions, decoration, announce = 'off', children, ...props }: AlertProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.alert;
  const root = useMoePart('alert');
  const iconPart = useMoePart('alert-icon');
  const body = useMoePart('alert-body');
  const titlePart = useMoePart('alert-title');
  const description = useMoePart('alert-description');
  const actionPart = useMoePart('alert-actions');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, legacyReplaces: true, nativeBody: true, slotTargets: ["icon"] });
  const resolvedTone = tone ?? defaults?.tone ?? 'info';
  const symbol = icon === undefined ? defaults?.icon === undefined ? feedbackIcons[resolvedTone] : defaults.icon : icon;
  const role = props.role ?? (announce === 'polite' ? 'status' : announce === 'assertive' ? 'alert' : undefined);

  return (
    <div {...props} {...root} data-tone={resolvedTone} data-size={size ?? defaults?.size ?? 'md'} data-variant={variant ?? defaults?.variant ?? 'soft'} {...art.host(props.style)} role={role}>
      <IllustSlotLayers kind="legacy" part="alert-illust-slot" art={art} />
      {symbol != null && <span {...iconPart} data-moe-illust-slot-fallback="" aria-hidden="true">{symbol}</span>}
      <div {...body} data-moe-illust-slot-content="" data-illust-slot-native-body="">
        {title != null && <strong {...titlePart}>{title}</strong>}
        {children != null && <div {...description}>{children}</div>}
        {actions != null && <div {...actionPart}>{actions}</div>}
      </div>
      <IllustSlotLayers part="alert-illust-slot" art={art} />
      <Decoration part="alert-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
