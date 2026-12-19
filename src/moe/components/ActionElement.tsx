import type { AriaAttributes, ComponentPropsWithRef, ElementType, KeyboardEvent, MouseEvent } from 'react';

// 根節點的型別由 as 決定，保留原生屬性、第三方元件的 props 與 ref。
export type ActionElementProps<T extends ElementType = 'button'> = {
  as?: T;
  disabled?: boolean;
} & Omit<ComponentPropsWithRef<T>, 'as' | 'disabled'>;

function blockActivation(event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) {
  event.preventDefault();
  event.stopPropagation();
}

// 原生 button 使用 disabled，連結及自訂根節點以 ARIA 與 capture 階段阻止操作。
export function ActionElement<T extends ElementType = 'button'>({ as, disabled = false, ...props }: ActionElementProps<T>) {
  const Root: ElementType = as ?? 'button';
  const native = Root === 'button';
  const blocked = disabled && !native;
  return <Root {...props} type={native ? props.type ?? 'button' : props.type}
    disabled={native ? disabled : undefined} data-disabled={disabled || undefined}
    aria-disabled={blocked ? true : (props as AriaAttributes)['aria-disabled']} tabIndex={blocked ? -1 : props.tabIndex}
    onClickCapture={blocked ? blockActivation : props.onClickCapture}
    onAuxClickCapture={blocked ? blockActivation : props.onAuxClickCapture}
    onKeyDownCapture={blocked ? (event: KeyboardEvent<HTMLElement>) => { if (event.key === 'Enter' || event.key === ' ') blockActivation(event); } : props.onKeyDownCapture} />;
}
