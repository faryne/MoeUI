import { useId, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import type { ControlSize } from './Field.js';
import type { FeedbackTone } from './feedback.js';
import { CharacterArtSlot } from './CharacterArtSlot.js';
import { Decoration } from './Decoration.js';

export type ProgressVariant = 'linear' | 'circular';

export interface ProgressOptions {
  variant?: ProgressVariant;
  size?: ControlSize;
  tone?: FeedbackTone;
  showValue?: boolean;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

export interface ProgressProps extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'role' | 'aria-valuemin' | 'aria-valuemax' | 'aria-valuenow'>, ProgressOptions {
  value?: number | null;
  max?: number;
  label?: ReactNode;
  getValueLabel?: (value: number, max: number) => string;
}

export function Progress({ value, max = 100, variant, size, tone, showValue, label, getValueLabel, characterArt, decoration,
  'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, 'aria-valuetext': ariaValueText,
  style, ...props }: ProgressProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.progress;
  const part = useMoePart('progress');
  const content = useMoePart('progress-content');
  const track = useMoePart('progress-track');
  const fill = useMoePart('progress-fill');
  const info = useMoePart('progress-info');
  const labelPart = useMoePart('progress-label');
  const valuePart = useMoePart('progress-value');
  const labelId = useId();
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current = value != null && Number.isFinite(value) ? Math.min(maximum, Math.max(0, value)) : null;
  const percent = current == null ? 0 : current / maximum * 100;
  const valueText = current == null ? undefined : getValueLabel?.(current, maximum) ?? `${Math.round(percent)}%`;
  const circular = (variant ?? defaults?.variant ?? 'linear') === 'circular';
  const displayValue = (showValue ?? defaults?.showValue ?? false) && current != null;
  const art = characterArt === undefined ? defaults?.characterArt : characterArt;
  return <div {...props} {...part} data-variant={circular ? 'circular' : 'linear'} data-size={size ?? defaults?.size ?? 'md'}
    data-tone={tone ?? defaults?.tone ?? 'info'} data-state={current == null ? 'indeterminate' : 'determinate'} data-has-character-art={Boolean(art)}
    style={{ '--moe-progress-percent': `${percent}%`, ...style } as CSSProperties}>
    <CharacterArtSlot part="progress-character-art" art={art} />
    <div {...content}>
      <div {...track} role="progressbar" aria-label={ariaLabel ?? (!ariaLabelledBy && label == null ? 'Progress' : undefined)}
        aria-labelledby={ariaLabelledBy ?? (ariaLabel === undefined && label != null ? labelId : undefined)} aria-describedby={ariaDescribedBy}
        aria-valuemin={0} aria-valuemax={maximum} aria-valuenow={current ?? undefined} aria-valuetext={ariaValueText ?? (getValueLabel ? valueText : undefined)}>
        <span {...fill} aria-hidden="true" />
        {circular && displayValue && <span {...valuePart} aria-hidden="true">{valueText}</span>}
      </div>
      {(label != null || (!circular && displayValue)) && <div {...info}>
        {label != null && <span {...labelPart} id={labelId}>{label}</span>}
        {!circular && displayValue && <span {...valuePart} aria-hidden="true">{valueText}</span>}
      </div>}
    </div>
    <Decoration part="progress-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </div>;
}
