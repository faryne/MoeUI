import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import type { ControlSize } from './Field.js';
import type { FeedbackTone } from './feedback.js';
import { Decoration } from './Decoration.js';

export type ChipVariant = 'filled' | 'outlined';

export interface ChipOptions extends IllustSlotProps {
  variant?: ChipVariant;
  tone?: FeedbackTone;
  size?: ControlSize;
  decoration?: ReactNode;
}

export interface ChipProps extends Omit<ComponentPropsWithRef<'span'>, 'onClick' | 'aria-pressed'>, ChipOptions {
  selected?: boolean;
  disabled?: boolean;
  leading?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  removeLabel?: string;
}

export function Chip({ variant, tone, size, selected, disabled = false, leading, onClick, onRemove, removeLabel = 'Remove', illustSlot, characterArt, decoration, children, 'aria-label': ariaLabel, ...props }: ChipProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.chip;
  const part = useMoePart('chip');
  const content = useMoePart('chip-content');
  const label = useMoePart('chip-label');
  const leadingPart = useMoePart('chip-leading');
  const remove = useMoePart('chip-remove');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, inline: true });
  const inner = <>
    <IllustSlotLayers kind="legacy" part="chip-illust-slot" art={art} />
    {leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
    <span {...label}>{children}</span>
  </>;
  // 主操作與移除鍵為兄弟元素，避免巢狀 button 與事件衝突。
  return <span {...props} {...part} aria-label={onClick ? undefined : ariaLabel} data-variant={variant ?? defaults?.variant ?? 'outlined'}
    data-tone={tone ?? defaults?.tone ?? 'neutral'} data-size={size ?? defaults?.size ?? 'md'}
    data-selected={selected || undefined} data-disabled={disabled || undefined} data-clickable={Boolean(onClick) || undefined}
    {...art.host(props.style)} onClick={onClick && !disabled ? event => {
      // 插圖不攔截 pointer，點擊 Chip 自身時轉交給原本的主操作。
      if (event.target === event.currentTarget) event.currentTarget.querySelector<HTMLButtonElement>('button[data-moe-part="chip-content"]')?.click();
    } : undefined}>
    <IllustSlotFrame art={art} part="chip-illust-slot">
    {onClick ? <button {...content} type="button" disabled={disabled} aria-label={ariaLabel} aria-pressed={selected} onClick={onClick}>{inner}</button>
      : <span {...content}>{inner}</span>}
    {onRemove && <button {...remove} type="button" disabled={disabled} aria-label={removeLabel} onClick={event => {
      event.stopPropagation();
      onRemove(event);
    }}>×</button>}
    <Decoration part="chip-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </IllustSlotFrame>
  </span>;
}
