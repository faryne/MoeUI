import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { cssLength, type LayoutLength } from '../layout.js';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export type SkeletonVariant = 'text' | 'rectangular' | 'rounded' | 'circular';
export type SkeletonAnimation = 'pulse' | 'wave' | 'none';

export interface SkeletonOptions extends IllustSlotProps {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  decoration?: ReactNode;
}

export interface SkeletonProps extends Omit<ComponentPropsWithRef<'div'>, 'children'>, SkeletonOptions {
  width?: LayoutLength;
  height?: LayoutLength;
  aspectRatio?: CSSProperties['aspectRatio'];
}

export function Skeleton({ variant, animation, width, height, aspectRatio, illustSlot, characterArt, decoration, style, ...props }: SkeletonProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.skeleton;
  const part = useMoePart('skeleton');
  const shape = useMoePart('skeleton-shape');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, defaultSize: '2rem' });
  return <div {...props} {...part} aria-hidden={props['aria-hidden'] ?? true}
    data-variant={variant ?? defaults?.variant ?? 'text'} data-animation={animation ?? defaults?.animation ?? 'pulse'}

    {...art.host({ width: cssLength(width), height: cssLength(height) ?? (aspectRatio !== undefined ? 'auto' : undefined), aspectRatio, ...style } as CSSProperties)}>
    <IllustSlotFrame art={art} part="skeleton-illust-slot">
    <div {...shape} />
    <IllustSlotLayers kind="legacy" part="skeleton-illust-slot" art={art} />
    <Decoration part="skeleton-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </IllustSlotFrame>
  </div>;
}
