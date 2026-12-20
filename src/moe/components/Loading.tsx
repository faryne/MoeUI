import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { spacingValue, type Spacing } from '../layout.js';
import { Decoration } from './Decoration.js';
import type { ControlSize } from './Field.js';

export type LoadingLayout = 'stacked' | 'inline';
export type LoadingVariant = 'spinner' | 'dots' | 'bar';

export interface LoadingOptions {
  size?: ControlSize;
  layout?: LoadingLayout;
  variant?: LoadingVariant;
  padding?: Spacing;
  characterArt?: CharacterArt | null;
  indicator?: ReactNode;
  decoration?: ReactNode;
}

export interface LoadingProps extends Omit<ComponentPropsWithRef<'div'>, 'children'>, LoadingOptions {
  label?: ReactNode;
}

export function Loading({ label = 'Loading…', size, layout, variant, padding, characterArt, indicator, decoration, style, ...props }: LoadingProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.loading;
  const root = useMoePart('loading');
  const spinner = useMoePart('loading-spinner');
  const dots = useMoePart('loading-dots');
  const bar = useMoePart('loading-bar');
  const indicatorPart = useMoePart('loading-indicator');
  const characterArtPart = useMoePart('loading-character-art');
  const labelPart = useMoePart('loading-label');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const symbol = indicator === undefined ? defaults?.indicator : indicator;

  const resolvedVariant = variant ?? defaults?.variant ?? 'spinner';
  return (
    <div {...props} {...root} role={props.role ?? 'status'} data-size={size ?? defaults?.size ?? 'md'}
      data-layout={layout ?? defaults?.layout ?? 'stacked'} data-variant={resolvedVariant} data-has-character-art={Boolean(image)}
      style={{ padding: spacingValue(padding ?? defaults?.padding), ...style }}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null ? <span {...indicatorPart} aria-hidden="true">{symbol}</span>
        : resolvedVariant === 'dots' ? <span {...dots} aria-hidden="true">•••</span>
        : resolvedVariant === 'bar' ? <span {...bar} aria-hidden="true" /> : <span {...spinner} aria-hidden="true" />}
      <span {...labelPart}>{label}</span>
      <Decoration part="loading-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
