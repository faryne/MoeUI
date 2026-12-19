import { createContext, useContext, useEffect, useRef, type ComponentPropsWithRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import * as Primitive from '@radix-ui/react-toast';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { Decoration } from './Decoration.js';
import { feedbackIcons, type FeedbackTone } from './feedback.js';

export type ToastProviderProps = ComponentPropsWithRef<typeof Primitive.Provider>;
export type ToastViewportProps = ComponentPropsWithRef<typeof Primitive.Viewport>;

export interface ToastRootProps extends Omit<ComponentPropsWithRef<typeof Primitive.Root>, 'asChild'> {
  tone?: FeedbackTone;
  icon?: ReactNode;
  characterArt?: CharacterArt | null;
  decoration?: ReactNode;
}

const ReturnFocusContext = createContext<RefObject<HTMLElement | null> | null>(null);

function ToastProvider({ children, ...props }: ToastProviderProps) {
  const { portal } = useMoeTheme();
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const remember = (target: EventTarget | null) => {
      if (target instanceof HTMLElement && portal?.contains(target) && !target.closest('[data-moe-part="toast-viewport"]')) {
        previousFocus.current = target;
      }
    };
    const onFocus = (event: FocusEvent) => remember(event.target);
    remember(document.activeElement);
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, [portal]);

  return <ReturnFocusContext.Provider value={previousFocus}><Primitive.Provider {...props}>{children}</Primitive.Provider></ReturnFocusContext.Provider>;
}

function ToastRoot({ tone = 'info', icon, characterArt, decoration, children, onOpenChange, ...props }: ToastRootProps) {
  const { theme } = useMoeTheme();
  const previousFocus = useContext(ReturnFocusContext);
  const defaults = theme.components?.toast;
  const root = useMoePart('toast');
  const iconPart = useMoePart('toast-icon');
  const characterArtPart = useMoePart('toast-character-art');
  const body = useMoePart('toast-body');
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;
  const symbol = icon === undefined ? defaults?.icon === undefined ? feedbackIcons[tone] : defaults.icon : icon;

  function changeOpen(open: boolean) {
    const active = document.activeElement;
    const viewport = active?.closest('[data-moe-part="toast-viewport"]');
    // 最後一個通知關閉時先移出 viewport 焦點，讓下一個通知的計時正常恢復。
    if (!open && viewport && viewport.querySelectorAll('[data-moe-part="toast"][data-state="open"]').length <= 1) {
      const target = previousFocus?.current;
      if (target?.isConnected) target.focus({ preventScroll: true });
      if (active instanceof HTMLElement && viewport.contains(document.activeElement)) active.blur();
    }
    onOpenChange?.(open);
  }

  return (
    <Primitive.Root {...props} {...root} data-tone={tone} onOpenChange={changeOpen}>
      {image ? <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>
        : symbol != null && <span {...iconPart} aria-hidden="true">{symbol}</span>}
      <div {...body}>{children}</div>
      <Decoration part="toast-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
    </Primitive.Root>
  );
}

function ToastTitle(props: ComponentPropsWithRef<typeof Primitive.Title>) {
  return <Primitive.Title {...props} {...useMoePart('toast-title')} />;
}

function ToastDescription(props: ComponentPropsWithRef<typeof Primitive.Description>) {
  return <Primitive.Description {...props} {...useMoePart('toast-description')} />;
}

function ToastActions(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('toast-actions')} />;
}

function ToastAction(props: ComponentPropsWithRef<typeof Primitive.Action>) {
  return <Primitive.Action {...props} {...useMoePart('toast-action')} data-moe-toast-action="" />;
}

function ToastClose(props: ComponentPropsWithRef<typeof Primitive.Close>) {
  return <Primitive.Close {...props} {...useMoePart('toast-close')} data-moe-toast-close="" />;
}

function ToastViewport(props: ToastViewportProps) {
  const { portal } = useMoeTheme();
  const part = useMoePart('toast-viewport');
  return portal ? createPortal(<Primitive.Viewport {...props} {...part} />, portal) : null;
}

export const Toast = {
  Provider: ToastProvider, Viewport: ToastViewport, Root: ToastRoot,
  Title: ToastTitle, Description: ToastDescription, Actions: ToastActions, Action: ToastAction, Close: ToastClose,
};
