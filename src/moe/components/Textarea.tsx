import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  size?: ControlSize;
  invalid?: boolean;
  decoration?: ReactNode;
  controlClassName?: string;
  controlStyle?: CSSProperties;
}

export function Textarea({ size = 'md', rows = 3, invalid, decoration, className, style,
  controlClassName, controlStyle, ...props }: TextareaProps) {
  const { theme } = useMoeTheme();
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('textarea');
  const control = useMoePart('textarea-control');
  const ornament = decoration === undefined ? theme.components?.textarea?.decoration : decoration;

  return (
    <div {...root} className={className} style={style} data-size={size} data-invalid={field.invalid || undefined}
      data-disabled={field.attributes.disabled || undefined} data-readonly={props.readOnly || undefined}>
      <textarea {...props} {...field.attributes} {...control} rows={rows} className={controlClassName} style={controlStyle} />
      <Decoration part="textarea-decoration">{ornament}</Decoration>
    </div>
  );
}
