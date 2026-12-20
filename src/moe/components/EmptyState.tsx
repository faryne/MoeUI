import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { spacingValue, type Spacing } from '../layout.js';
import type { ControlSize } from './Field.js';
import { Decoration } from './Decoration.js';

export type EmptyStateLayout = 'stacked' | 'inline';
export type EmptyStateVariant = 'outlined' | 'surface' | 'plain';

export interface EmptyStateOptions {
  layout?: EmptyStateLayout;
  variant?: EmptyStateVariant;
  size?: ControlSize;
  padding?: Spacing;
  characterArt?: CharacterArt | null;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export interface EmptyStateProps extends Omit<ComponentPropsWithRef<'div'>, 'title'>, EmptyStateOptions {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function EmptyState({ title, description, actions, children, layout, variant, size, padding, characterArt, icon, decoration, style, ...props }: EmptyStateProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.emptyState;
  const root = useMoePart('empty-state');
  const characterArtPart = useMoePart('empty-state-character-art');
  const iconPart = useMoePart('empty-state-icon');
  const body = useMoePart('empty-state-body');
  const content = useMoePart('empty-state-content');
  const titlePart = useMoePart('empty-state-title');
  const descriptionPart = useMoePart('empty-state-description');
  const actionPart = useMoePart('empty-state-actions');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const symbol = icon === undefined ? defaults?.icon === undefined ? '◇' : defaults.icon : icon;

  return (
    <div {...props} {...root} data-has-character-art={Boolean(image)} data-layout={layout ?? defaults?.layout ?? 'stacked'}
      data-variant={variant ?? defaults?.variant ?? 'outlined'} data-size={size ?? defaults?.size ?? 'md'}
      style={{ padding: spacingValue(padding ?? defaults?.padding), ...style }}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null && <span {...iconPart} aria-hidden="true">{symbol}</span>}
      <div {...body}>
        <h2 {...titlePart}>{title}</h2>
        {description != null && <div {...descriptionPart}>{description}</div>}
        {children != null && <div {...content}>{children}</div>}
        {actions != null && <div {...actionPart}>{actions}</div>}
      </div>
      <Decoration part="empty-state-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
