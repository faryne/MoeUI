import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-switch';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface SwitchProps extends Omit<ComponentPropsWithRef<typeof Primitive.Root>, 'asChild' | 'children'> {
  size?: ControlSize;
  invalid?: boolean;
  thumb?: ReactNode;
  decoration?: ReactNode;
}

export function Switch({ size = 'md', invalid, thumb, decoration, ...props }: SwitchProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.switch;
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('switch');
  const thumbPart = useMoePart('switch-thumb');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;

  return (
    <Primitive.Root {...props} {...field.attributes} {...root} data-size={size} data-invalid={field.invalid || undefined}>
      <Primitive.Thumb {...thumbPart} aria-hidden="true">{thumb === undefined ? defaults?.thumb : thumb}</Primitive.Thumb>
      <Decoration part="switch-decoration">{ornament}</Decoration>
    </Primitive.Root>
  );
}
