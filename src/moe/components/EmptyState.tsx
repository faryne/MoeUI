import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { spacingValue, type Spacing } from '../layout.js';
import type { ControlSize } from './Field.js';
import { Decoration } from './Decoration.js';

export type EmptyStateLayout = 'stacked' | 'inline';
export type EmptyStateVariant = 'outlined' | 'surface' | 'plain';

export interface EmptyStateOptions extends IllustSlotProps {
  layout?: EmptyStateLayout;
  variant?: EmptyStateVariant;
  size?: ControlSize;
  padding?: Spacing;
  icon?: ReactNode;
  decoration?: ReactNode;
}

export interface EmptyStateProps extends Omit<ComponentPropsWithRef<'div'>, 'title'>, EmptyStateOptions {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}

export function EmptyState({ title, description, actions, children, layout, variant, size, padding, illustSlot, characterArt, icon, decoration, style, ...props }: EmptyStateProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.emptyState;
  const root = useMoePart('empty-state');
  const iconPart = useMoePart('empty-state-icon');
  const body = useMoePart('empty-state-body');
  const content = useMoePart('empty-state-content');
  const titlePart = useMoePart('empty-state-title');
  const descriptionPart = useMoePart('empty-state-description');
  const actionPart = useMoePart('empty-state-actions');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, legacyReplaces: true, nativeBody: true, slotLayout: layout ?? defaults?.layout ?? 'stacked', slotTargets: ["icon"] });
  const symbol = icon === undefined ? defaults?.icon === undefined ? '◇' : defaults.icon : icon;

  return (
    <div {...props} {...root}  data-layout={layout ?? defaults?.layout ?? 'stacked'}
      data-variant={variant ?? defaults?.variant ?? 'outlined'} data-size={size ?? defaults?.size ?? 'md'}
      {...art.host({ padding: spacingValue(padding ?? defaults?.padding), ...style })}>
      <IllustSlotLayers kind="legacy" part="empty-state-illust-slot" art={art} />
      {symbol != null && <span {...iconPart} data-moe-illust-slot-fallback="" aria-hidden="true">{symbol}</span>}
      <div {...body} data-moe-illust-slot-content="" data-illust-slot-native-body="">
        <h2 {...titlePart}>{title}</h2>
        {description != null && <div {...descriptionPart}>{description}</div>}
        {children != null && <div {...content}>{children}</div>}
        {actions != null && <div {...actionPart}>{actions}</div>}
      </div>
      <IllustSlotLayers part="empty-state-illust-slot" art={art} />
      <Decoration part="empty-state-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </div>
  );
}
