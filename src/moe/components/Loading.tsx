import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { Decoration } from './Decoration.js';
import type { ControlSize } from './Field.js';

export interface LoadingProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  label?: ReactNode;
  size?: ControlSize;
  characterArt?: CharacterArt | null;
  indicator?: ReactNode;
  decoration?: ReactNode;
}

export function Loading({ label = 'Loading…', size = 'md', characterArt, indicator, decoration, ...props }: LoadingProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.loading;
  const root = useMoePart('loading');
  const spinner = useMoePart('loading-spinner');
  const indicatorPart = useMoePart('loading-indicator');
  const characterArtPart = useMoePart('loading-character-art');
  const labelPart = useMoePart('loading-label');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const symbol = indicator === undefined ? defaults?.indicator : indicator;

  return (
    <div {...props} {...root} role={props.role ?? 'status'} data-size={size}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null ? <span {...indicatorPart} aria-hidden="true">{symbol}</span> : <span {...spinner} aria-hidden="true" />}
      <span {...labelPart}>{label}</span>
      <Decoration part="loading-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
