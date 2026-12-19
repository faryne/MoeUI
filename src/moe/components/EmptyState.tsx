import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { Decoration } from './Decoration.js';

export interface EmptyStateProps extends Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  characterArt?: CharacterArt | null;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export function EmptyState({ title, description, actions, characterArt, icon, decoration, ...props }: EmptyStateProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.emptyState;
  const root = useMoePart('empty-state');
  const characterArtPart = useMoePart('empty-state-character-art');
  const iconPart = useMoePart('empty-state-icon');
  const titlePart = useMoePart('empty-state-title');
  const descriptionPart = useMoePart('empty-state-description');
  const actionPart = useMoePart('empty-state-actions');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const symbol = icon === undefined ? defaults?.icon === undefined ? '◇' : defaults.icon : icon;

  return (
    <div {...props} {...root} data-has-character-art={Boolean(image)}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null && <span {...iconPart} aria-hidden="true">{symbol}</span>}
      <h2 {...titlePart}>{title}</h2>
      {description != null && <div {...descriptionPart}>{description}</div>}
      {actions != null && <div {...actionPart}>{actions}</div>}
      <Decoration part="empty-state-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
