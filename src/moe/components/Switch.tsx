import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-switch';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface SwitchProps extends Omit<ComponentPropsWithRef<typeof Primitive.Root>, 'asChild' | 'children'>, IllustSlotProps {
  size?: ControlSize;
  invalid?: boolean;
  thumb?: ReactNode;
  decoration?: ReactNode;
}

export function Switch({ illustSlot, characterArt, size = 'md', invalid, thumb, decoration, ...props }: SwitchProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.switch, { inline: true, defaultPresentation: { mode: 'overlay', anchor: 'top-right', size: '1rem', overflow: 'visible' } });
  const defaults = theme.components?.switch;
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('switch');
  const thumbPart = useMoePart('switch-thumb');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;

  return (
    <Primitive.Root {...props} {...field.attributes} {...root} data-size={size} data-invalid={field.invalid || undefined} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="switch-illust-slot">
      <Primitive.Thumb {...thumbPart} aria-hidden="true">{thumb === undefined ? defaults?.thumb : thumb}</Primitive.Thumb>
      <Decoration part="switch-decoration">{ornament}</Decoration>
      </IllustSlotFrame>
    </Primitive.Root>
  );
}
