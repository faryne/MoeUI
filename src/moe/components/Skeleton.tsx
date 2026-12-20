import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { cssLength, type LayoutLength } from '../layout.js';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export type SkeletonVariant = 'text' | 'rectangular' | 'rounded' | 'circular';
export type SkeletonAnimation = 'pulse' | 'wave' | 'none';

export interface SkeletonOptions {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export interface SkeletonProps extends Omit<ComponentPropsWithRef<'div'>, 'children'>, SkeletonOptions {
  width?: LayoutLength;
  height?: LayoutLength;
  aspectRatio?: CSSProperties['aspectRatio'];
}

export function Skeleton({ variant, animation, width, height, aspectRatio, characterArt, decoration, style, ...props }: SkeletonProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.skeleton;
  const part = useMoePart('skeleton');
  const shape = useMoePart('skeleton-shape');
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  return <div {...props} {...part} aria-hidden={props['aria-hidden'] ?? true}
    data-variant={variant ?? defaults?.variant ?? 'text'} data-animation={animation ?? defaults?.animation ?? 'pulse'}
    data-has-character-art={Boolean(art)}
    style={{ width: cssLength(width), height: cssLength(height) ?? (aspectRatio !== undefined ? 'auto' : undefined), aspectRatio, ...style }}>
    <div {...shape} />
    <CharacterArtSlot part="skeleton-character-art" art={art} />
    <Decoration part="skeleton-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </div>;
}
