import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import { createContext, useContext, useId, type AriaAttributes, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export type ControlSize = 'sm' | 'md' | 'lg';

export interface FieldProps extends ComponentPropsWithRef<'div'>, IllustSlotProps {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  controlId?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  layout?: 'stacked' | 'inline';
  decoration?: ReactNode;
}

interface FieldContextValue {
  controlId: string;
  describedBy?: string;
  required: boolean;
  disabled: boolean;
  invalid: boolean;
}

export interface FieldControlProps extends Pick<AriaAttributes, 'aria-describedby' | 'aria-invalid'> {
  id?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

// 將 Field 的描述與錯誤關聯接到實際可聚焦的控制項，保留實例的額外 aria 描述。
export function useFieldControl(props: FieldControlProps = {}) {
  const field = useContext(FieldContext);
  const ariaInvalid = props.invalid || field?.invalid ? true : props['aria-invalid'];
  const describedBy = [field?.describedBy, props['aria-describedby']].filter(Boolean).join(' ') || undefined;

  return {
    attributes: {
      id: field?.controlId ?? props.id,
      required: field?.required || props.required,
      disabled: field?.disabled || props.disabled,
      'aria-describedby': describedBy,
      'aria-invalid': ariaInvalid,
    },
    invalid: ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false',
  };
}

export function Field({ illustSlot, characterArt, label, description, error, controlId, required = false, disabled = false,
  invalid = false, layout = 'stacked', decoration, children, ...props }: FieldProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.field, { bodyDisplay: 'grid' });
  const generatedId = useId();
  const id = controlId ?? `moe-field-${generatedId}`;
  const hasDescription = description != null && description !== false && description !== '';
  const hasError = error != null && error !== false && error !== '';
  const descriptionId = hasDescription ? `${id}-description` : undefined;
  const errorId = hasError ? `${id}-error` : undefined;
  const isInvalid = invalid || hasError;
  const root = useMoePart('field');
  const labelPart = useMoePart('field-label');
  const requiredPart = useMoePart('field-required');
  const controlPart = useMoePart('field-control');
  const descriptionPart = useMoePart('field-description');
  const errorPart = useMoePart('field-error');
  const ornament = decoration === undefined ? theme.components?.field?.decoration : decoration;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div {...props} {...root} data-layout={layout} data-invalid={isInvalid || undefined} data-disabled={disabled || undefined} data-required={required || undefined} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="field-illust-slot">
      {label != null && <label {...labelPart} htmlFor={id}>
        {label}{required && <span {...requiredPart} aria-hidden="true"> *</span>}
      </label>}
      <FieldContext.Provider value={{ controlId: id, describedBy, required, disabled, invalid: isInvalid }}>
        <div {...controlPart}>{children}</div>
      </FieldContext.Provider>
      {hasDescription && <div {...descriptionPart} id={descriptionId}>{description}</div>}
      {hasError && <div {...errorPart} id={errorId} role="alert">{error}</div>}
      <Decoration part="field-decoration">{ornament}</Decoration>
      </IllustSlotFrame>
    </div>
  );
}
