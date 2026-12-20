import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import { useState, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react';
import { cssLength, type LayoutLength } from '../layout.js';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export type AvatarShape = 'circle' | 'rounded' | 'square';

export interface AvatarOptions extends IllustSlotProps {
  size?: LayoutLength;
  shape?: AvatarShape;
  decoration?: ReactNode;
}

export interface AvatarProps extends Omit<ComponentPropsWithRef<'span'>, 'children'>, AvatarOptions {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  imageProps?: Omit<ComponentPropsWithRef<'img'>, 'src' | 'alt'>;
}

function AvatarMedia({ src, alt, fallback, imageProps }: Pick<AvatarProps, 'src' | 'alt' | 'fallback' | 'imageProps'>) {
  const image = useMoePart('avatar-image');
  const fallbackPart = useMoePart('avatar-fallback');
  const [failed, setFailed] = useState(false);
  return src && !failed ? <img {...imageProps} {...image} src={src} alt={alt} onError={event => {
    setFailed(true);
    imageProps?.onError?.(event);
  }} /> : <span {...fallbackPart} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
    {fallback === undefined ? Array.from(alt?.trim() ?? '')[0]?.toUpperCase() ?? '●' : fallback}
  </span>;
}

export function Avatar({ src, alt = '', fallback, imageProps, size, shape, illustSlot, characterArt, decoration, style, ...props }: AvatarProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.avatar;
  const part = useMoePart('avatar');
  const media = useMoePart('avatar-media');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, inline: true, defaultSize: '48%' });
  return <span {...props} {...part} data-shape={shape ?? defaults?.shape ?? 'circle'}
    {...art.host({ '--moe-avatar-local-size': cssLength(size ?? defaults?.size), ...style } as CSSProperties)}>
    <IllustSlotFrame art={art} part="avatar-illust-slot">
    <span {...media}>
      <AvatarMedia key={src} src={src} alt={alt} fallback={fallback} imageProps={imageProps} />
    </span>
    <IllustSlotLayers kind="legacy" part="avatar-illust-slot" art={art} />
    <Decoration part="avatar-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </IllustSlotFrame>
  </span>;
}
