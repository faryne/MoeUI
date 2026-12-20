import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface TextareaProps extends ComponentPropsWithRef<'textarea'>, IllustSlotProps {
  size?: ControlSize;
  invalid?: boolean;
  decoration?: ReactNode;
  controlClassName?: string;
  controlStyle?: CSSProperties;
}

export function Textarea({ illustSlot, characterArt, size = 'md', rows = 3, invalid, decoration, className, style,
  controlClassName, controlStyle, ...props }: TextareaProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.textarea, { defaultPresentation: { mode: 'background', opacity: .15 }, defaultSize: '4rem' });
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('textarea');
  const control = useMoePart('textarea-control');
  const ornament = decoration === undefined ? theme.components?.textarea?.decoration : decoration;

  return (
    <div {...root} className={className} {...art.host(style)} data-size={size} data-invalid={field.invalid || undefined}
      data-disabled={field.attributes.disabled || undefined} data-readonly={props.readOnly || undefined}>
      <IllustSlotFrame art={art} part="textarea-illust-slot">
      <textarea {...props} {...field.attributes} {...control} rows={rows} className={controlClassName} style={controlStyle} />
      <Decoration part="textarea-decoration">{ornament}</Decoration>
      </IllustSlotFrame>
    </div>
  );
}
