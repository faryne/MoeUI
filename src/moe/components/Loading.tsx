import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { spacingValue, type Spacing } from '../layout.js';
import { Decoration } from './Decoration.js';
import type { ControlSize } from './Field.js';

export type LoadingLayout = 'stacked' | 'inline';
export type LoadingVariant = 'spinner' | 'dots' | 'bar';

export interface LoadingOptions extends IllustSlotProps {
  size?: ControlSize;
  layout?: LoadingLayout;
  variant?: LoadingVariant;
  padding?: Spacing;
  indicator?: ReactNode;
  decoration?: ReactNode;
}

export interface LoadingProps extends Omit<ComponentPropsWithRef<'div'>, 'children'>, LoadingOptions {
  label?: ReactNode;
}

export function Loading({ label = 'Loading…', size, layout, variant, padding, illustSlot, characterArt, indicator, decoration, style, ...props }: LoadingProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.loading;
  const root = useMoePart('loading');
  const spinner = useMoePart('loading-spinner');
  const dots = useMoePart('loading-dots');
  const bar = useMoePart('loading-bar');
  const indicatorPart = useMoePart('loading-indicator');
  const labelPart = useMoePart('loading-label');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, legacyReplaces: true, nativeBody: true, slotLayout: layout ?? defaults?.layout ?? 'stacked', slotTargets: ["indicator"] });
  const symbol = indicator === undefined ? defaults?.indicator : indicator;

  const resolvedVariant = variant ?? defaults?.variant ?? 'spinner';
  return (
    <div {...props} {...root} role={props.role ?? 'status'} data-size={size ?? defaults?.size ?? 'md'}
      data-layout={layout ?? defaults?.layout ?? 'stacked'} data-variant={resolvedVariant}
      {...art.host({ padding: spacingValue(padding ?? defaults?.padding), ...style })}>
      <IllustSlotLayers kind="legacy" part="loading-illust-slot" art={art} />
      {symbol != null ? <span {...indicatorPart} data-moe-illust-slot-fallback="" aria-hidden="true">{symbol}</span>
        : resolvedVariant === 'dots' ? <span {...dots} data-moe-illust-slot-fallback="" aria-hidden="true">•••</span>
        : resolvedVariant === 'bar' ? <span {...bar} data-moe-illust-slot-fallback="" aria-hidden="true" /> : <span {...spinner} data-moe-illust-slot-fallback="" aria-hidden="true" />}
      <span {...labelPart} data-moe-illust-slot-content="" data-illust-slot-native-body="">{label}</span>
      <IllustSlotLayers part="loading-illust-slot" art={art} />
      <Decoration part="loading-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
