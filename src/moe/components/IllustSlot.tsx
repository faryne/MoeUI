import type { CSSProperties, ReactNode } from 'react';
import { cssLength } from '../layout.js';
import { useMoePart } from '../theme.js';
import type { IllustSlotAnchor, IllustSlotResolution, ResolvedIllustSlot } from '../illustSlot.js';

const points: Record<IllustSlotAnchor, [number, number]> = {
  'top-left': [0, 0], 'top-center': [50, 0], 'top-right': [100, 0],
  'left-center': [0, 50], center: [50, 50], 'right-center': [100, 50],
  'bottom-left': [0, 100], 'bottom-center': [50, 100], 'bottom-right': [100, 100],
  'inline-start': [0, 50], 'inline-end': [100, 50], 'block-start': [50, 0], 'block-end': [50, 100],
};
const fraction = (n: number | undefined, fallback: number) => Number.isFinite(n) ? Math.max(0, Math.min(1, n!)) : fallback;

function layerStyle(art: ResolvedIllustSlot, defaultSize: string): CSSProperties {
  const p = art.presentation;
  if (p.mode === 'legacy') return {};
  const anchor = p.anchor ?? (p.mode === 'flow' && (p.layout === 'stack' || p.layout === 'banner') ? 'top-center' : p.mode === 'background' ? 'center' : 'right-center');
  const [x, y] = points[anchor];
  const visible = p.mode === 'overlay' ? fraction(p.visibleRatio, 1) : 1;
  const hidden = (1 - visible) * 100;
  const cropX = x === 0 ? -hidden : x === 100 ? hidden : 0;
  const cropY = x === 50 ? y === 0 ? -hidden : y === 100 ? hidden : 0 : 0;
  const cover = p.mode === 'background' && p.fit === 'cover' && p.size === undefined && p.width === undefined;
  const pattern = p.mode === 'background' && p.repeat && p.repeat !== 'no-repeat';
  const silhouette = p.mode === 'background' && p.mask === 'silhouette';
  const size = cssLength(p.size) ?? (cover ? '100%' : defaultSize);
  const url = `url(${JSON.stringify(art.src)})`;
  return {
    '--moe-illust-slot-size': size, '--moe-illust-slot-width': cssLength(p.width) ?? size,
    '--moe-illust-slot-height': cssLength(p.height) ?? (cover ? '100%' : 'auto'),
    '--moe-illust-slot-max-width': cssLength(p.maxWidth) ?? '100%',
    '--moe-illust-slot-max-height': cssLength(p.maxHeight) ?? 'none',
    '--moe-illust-slot-opacity': fraction(p.opacity, 1),
    '--moe-illust-slot-x': `${x}%`, '--moe-illust-slot-y': `${y}%`,
    '--moe-illust-slot-shift-x': `${-x}%`, '--moe-illust-slot-shift-y': `${-y}%`,
    '--moe-illust-slot-crop-x': `${cropX}%`, '--moe-illust-slot-crop-y': `${cropY}%`,
    '--moe-illust-slot-offset-x': cssLength(p.offset?.x) ?? '0px', '--moe-illust-slot-offset-y': cssLength(p.offset?.y) ?? '0px',
    '--moe-illust-slot-rotation': `${p.rotation ?? 0}deg`,
    '--moe-illust-slot-scale-x': p.flip === 'x' || p.flip === 'both' ? -1 : 1,
    '--moe-illust-slot-scale-y': p.flip === 'y' || p.flip === 'both' ? -1 : 1,
    '--moe-illust-slot-fit': p.fit ?? 'contain', '--moe-illust-slot-focal': p.focalPoint ?? `${x}% ${y}%`,
    '--moe-illust-slot-scrim': p.mode === 'background' ? `${fraction(p.scrim, 0) * 100}%` : '0%',
    '--moe-illust-slot-mask': x === 0 ? 'linear-gradient(to left, transparent, black 55%)' : 'linear-gradient(to right, transparent, black 55%)',
    ...(pattern ? { backgroundImage: url, backgroundRepeat: p.repeat, backgroundSize: `${size} auto`, backgroundPosition: `${x}% ${y}%` } : {}),
    ...(silhouette ? { maskImage: url, maskRepeat: 'no-repeat', maskSize: `${size} auto`, maskPosition: `${x}% ${y}%` } : {}),
  } as CSSProperties;
}

function Layer({ part, art, defaultSize }: { part: string; art: ResolvedIllustSlot; defaultSize: string }) {
  const attrs = useMoePart(part);
  const p = art.presentation;
  const background = p.mode === 'background';
  const picture = !(background && ((p.repeat && p.repeat !== 'no-repeat') || p.mask === 'silhouette'));
  const anchor = p.mode !== 'legacy' ? p.anchor : undefined;
  const cover = background && p.fit === 'cover' && p.size === undefined && p.width === undefined;
  return <span {...attrs} data-moe-illust-slot-layer="" data-illust-slot-mode={p.mode}
    data-illust-slot-from={art.from} data-illust-slot-until={art.until}
    data-illust-slot-layout={p.mode === 'flow' ? p.layout ?? 'inline' : undefined}
    data-illust-slot-anchor={anchor} data-illust-slot-target={p.mode === 'slot' || p.mode === 'anchor' ? p.target : undefined}
    data-illust-slot-overflow={'overflow' in p ? p.overflow ?? (p.mode === 'anchor' ? 'visible' : 'clip') : 'clip'}
    data-illust-slot-layer={background || p.mode === 'overlay' && p.layer === 'behind' ? 'behind' : 'front'}
    data-illust-slot-cover={cover || undefined} data-illust-slot-mask={background ? p.mask : undefined}
    data-illust-slot-pattern={background && !picture ? true : undefined}
    aria-hidden={background || !art.alt ? true : undefined} style={layerStyle(art, defaultSize)}>
    {picture && <img src={art.src} alt={background ? '' : art.alt ?? ''} width={art.width} height={art.height}
      loading="lazy" decoding="async" />}
    {background && p.scrim != null && <span data-moe-illust-slot-scrim="" />}
  </span>;
}

export function IllustSlotLayers({ part, art, kind = 'explicit', target }: { part: string; art: IllustSlotResolution; kind?: 'legacy' | 'explicit' | 'all'; target?: string }) {
  const layers = kind === 'legacy' ? art.legacyLayers : kind === 'all' ? art.layers : art.explicitLayers;
  return <>{layers.filter(layer => layer.presentation.mode === 'anchor' ? layer.presentation.target === target : target === undefined)
    .map(layer => <Layer key={`${layer.index}-${layer.from}`} part={part} art={layer} defaultSize={art.defaultSize} />)}</>;
}

// 固定內容節點讓呈現模式切換時保留輸入、焦點與 React state，無額外佈局時 display: contents。
export function IllustSlotFrame({ art, part, as: Content = 'span', children }: { art: IllustSlotResolution; part: string; as?: 'span' | 'div'; children: ReactNode }) {
  return <>
    <Content data-moe-illust-slot-content="">{children}</Content>
    <IllustSlotLayers part={part} art={art} />
  </>;
}
