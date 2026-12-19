import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export interface InputProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  size?: ControlSize;
  htmlSize?: number;
  invalid?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  decoration?: ReactNode;
  controlClassName?: string;
  controlStyle?: CSSProperties;
}

export function Input({ size = 'md', htmlSize, invalid, leading, trailing, decoration, className, style,
  controlClassName, controlStyle, ...props }: InputProps) {
  const { theme } = useMoeTheme();
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('input');
  const control = useMoePart('input-control');
  const leadingPart = useMoePart('input-leading');
  const trailingPart = useMoePart('input-trailing');
  const ornament = decoration === undefined ? theme.components?.input?.decoration : decoration;

  return (
    <div {...root} className={className} style={style} data-size={size} data-invalid={field.invalid || undefined}
      data-disabled={field.attributes.disabled || undefined} data-readonly={props.readOnly || undefined}>
      {leading != null && <span {...leadingPart}>{leading}</span>}
      <input {...props} {...field.attributes} {...control} size={htmlSize} className={controlClassName} style={controlStyle} />
      {trailing != null && <span {...trailingPart}>{trailing}</span>}
      <Decoration part="input-decoration">{ornament}</Decoration>
    </div>
  );
}
