import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-checkbox';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<typeof Primitive.Root>, 'asChild' | 'children'>, IllustSlotProps {
  size?: ControlSize;
  invalid?: boolean;
  checkedIndicator?: ReactNode;
  indeterminateIndicator?: ReactNode;
  decoration?: ReactNode;
}

export function Checkbox({ illustSlot, characterArt, size = 'md', invalid, checkedIndicator, indeterminateIndicator, decoration, ...props }: CheckboxProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.checkbox, { inline: true, defaultPresentation: { mode: 'overlay', anchor: 'top-right', size: '1rem', overflow: 'visible' }, slotTargets: ['indicator'] });
  const defaults = theme.components?.checkbox;
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('checkbox');
  const indicator = useMoePart('checkbox-indicator');
  const check = useMoePart('checkbox-check');
  const mixed = useMoePart('checkbox-mixed');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;
  const defaultCheck = defaults?.checkedIndicator === undefined ? '✓' : defaults.checkedIndicator;
  const defaultMixed = defaults?.indeterminateIndicator === undefined ? '−' : defaults.indeterminateIndicator;

  return (
    <Primitive.Root {...props} {...field.attributes} {...root} data-size={size} data-invalid={field.invalid || undefined} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="checkbox-illust-slot">
      <Primitive.Indicator {...indicator} data-moe-illust-slot-fallback="" aria-hidden="true">
        <span {...check}>{checkedIndicator === undefined ? defaultCheck : checkedIndicator}</span>
        <span {...mixed}>{indeterminateIndicator === undefined ? defaultMixed : indeterminateIndicator}</span>
      </Primitive.Indicator>
      <Decoration part="checkbox-decoration">{ornament}</Decoration>
      </IllustSlotFrame>
    </Primitive.Root>
  );
}
