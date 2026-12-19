import type { ComponentPropsWithRef } from 'react';
import * as Primitive from '@radix-ui/react-dialog';
import { useMoePart, useMoeTheme, type DialogCharacterArt, type DialogPresentation } from '../theme.js';

export type DialogRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type DialogTriggerProps = ComponentPropsWithRef<typeof Primitive.Trigger>;
export type DialogCloseProps = ComponentPropsWithRef<typeof Primitive.Close>;

export interface DialogContentProps extends Omit<ComponentPropsWithRef<typeof Primitive.Content>, 'asChild' | 'forceMount'> {
  characterArt?: DialogCharacterArt | null;
  presentation?: DialogPresentation;
  closeLabel?: string;
  showClose?: boolean;
}

export interface DialogDescriptionProps extends ComponentPropsWithRef<typeof Primitive.Description> {
  visuallyHidden?: boolean;
}

function DialogTrigger(props: DialogTriggerProps) {
  return <Primitive.Trigger {...props} {...useMoePart('dialog-trigger')} data-moe-dialog-trigger="" />;
}

function DialogClose(props: DialogCloseProps) {
  return <Primitive.Close {...props} {...useMoePart('dialog-action-close')} data-moe-dialog-close="" />;
}

function DialogContent({ characterArt, presentation, closeLabel = 'Close dialog', showClose = true, children, ...props }: DialogContentProps) {
  const { theme, portal } = useMoeTheme();
  const defaults = theme.components?.dialog;
  const portrait = characterArt === undefined ? defaults?.characterArt : characterArt;
  const overlayPart = useMoePart('dialog-overlay');
  const panelPart = useMoePart('dialog');
  const closePart = useMoePart('dialog-close');
  const layoutPart = useMoePart('dialog-layout');
  const contentPart = useMoePart('dialog-content');
  const characterArtPart = useMoePart('dialog-character-art');
  if (!portal) return null;

  return (
    <Primitive.Portal container={portal}>
      <Primitive.Overlay {...overlayPart} />
      <Primitive.Content {...props} {...panelPart} data-presentation={presentation ?? defaults?.presentation ?? 'standard'}>
        {showClose && <Primitive.Close {...closePart} aria-label={closeLabel}>×</Primitive.Close>}
        <div {...layoutPart} data-has-character-art={Boolean(portrait)} data-character-art-side={portrait?.side ?? defaults?.characterArt?.side ?? 'right'}>
          <div {...contentPart}>{children}</div>
          {portrait && <div {...characterArtPart}><img src={portrait.src} alt={portrait.alt ?? ''} /></div>}
        </div>
      </Primitive.Content>
    </Primitive.Portal>
  );
}

function DialogTitle(props: ComponentPropsWithRef<typeof Primitive.Title>) {
  return <Primitive.Title {...props} {...useMoePart('dialog-title')} />;
}

function DialogDescription({ visuallyHidden = false, ...props }: DialogDescriptionProps) {
  return <Primitive.Description {...props} {...useMoePart('dialog-description')} data-moe-visually-hidden={visuallyHidden || undefined} />;
}

function DialogActions(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('dialog-actions')} />;
}

export const Dialog = {
  Root: Primitive.Root, Trigger: DialogTrigger, Content: DialogContent, Title: DialogTitle,
  Description: DialogDescription, Actions: DialogActions, Close: DialogClose,
};
