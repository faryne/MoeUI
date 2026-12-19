import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-checkbox';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<typeof Primitive.Root>, 'asChild' | 'children'> {
  size?: ControlSize;
  invalid?: boolean;
  checkedIndicator?: ReactNode;
  indeterminateIndicator?: ReactNode;
  decoration?: ReactNode;
}

export function Checkbox({ size = 'md', invalid, checkedIndicator, indeterminateIndicator, decoration, ...props }: CheckboxProps) {
  const { theme } = useMoeTheme();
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
    <Primitive.Root {...props} {...field.attributes} {...root} data-size={size} data-invalid={field.invalid || undefined}>
      <Primitive.Indicator {...indicator} aria-hidden="true">
        <span {...check}>{checkedIndicator === undefined ? defaultCheck : checkedIndicator}</span>
        <span {...mixed}>{indeterminateIndicator === undefined ? defaultMixed : indeterminateIndicator}</span>
      </Primitive.Indicator>
      <Decoration part="checkbox-decoration">{ornament}</Decoration>
    </Primitive.Root>
  );
}
