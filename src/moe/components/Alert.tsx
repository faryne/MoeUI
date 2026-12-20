import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { Decoration } from './Decoration.js';
import type { ControlSize } from './Field.js';
import { feedbackIcons, type FeedbackTone, type FeedbackVariant } from './feedback.js';

export interface AlertOptions {
  tone?: FeedbackTone;
  size?: ControlSize;
  variant?: FeedbackVariant;
  icon?: ReactNode;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export interface AlertProps extends Omit<ComponentPropsWithRef<'div'>, 'title'>, AlertOptions {
  title?: ReactNode;
  actions?: ReactNode;
  announce?: 'off' | 'polite' | 'assertive';
}

export function Alert({ tone, size, variant, title, icon, characterArt, actions, decoration, announce = 'off', children, ...props }: AlertProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.alert;
  const root = useMoePart('alert');
  const iconPart = useMoePart('alert-icon');
  const characterArtPart = useMoePart('alert-character-art');
  const body = useMoePart('alert-body');
  const titlePart = useMoePart('alert-title');
  const description = useMoePart('alert-description');
  const actionPart = useMoePart('alert-actions');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const resolvedTone = tone ?? defaults?.tone ?? 'info';
  const symbol = icon === undefined ? defaults?.icon === undefined ? feedbackIcons[resolvedTone] : defaults.icon : icon;
  const role = props.role ?? (announce === 'polite' ? 'status' : announce === 'assertive' ? 'alert' : undefined);

  return (
    <div {...props} {...root} data-tone={resolvedTone} data-size={size ?? defaults?.size ?? 'md'} data-variant={variant ?? defaults?.variant ?? 'soft'} data-has-character-art={Boolean(image)} role={role}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null && <span {...iconPart} aria-hidden="true">{symbol}</span>}
      <div {...body}>
        {title != null && <strong {...titlePart}>{title}</strong>}
        {children != null && <div {...description}>{children}</div>}
        {actions != null && <div {...actionPart}>{actions}</div>}
      </div>
      <Decoration part="alert-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
