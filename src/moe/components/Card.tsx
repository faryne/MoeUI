import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode } from 'react';
import { spacingValue, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { Decoration } from './Decoration.js';

export type CardVariant = 'elevated' | 'outlined' | 'flat';
export type CardActionLayout = 'vertical' | 'horizontal';

export interface CardOptions extends IllustSlotProps {
  variant?: CardVariant;
  padding?: Spacing;
  decoration?: ReactNode;
}

export interface CardProps extends ComponentPropsWithRef<'article'>, CardOptions {}

export interface CardSectionProps extends ComponentPropsWithRef<'div'>, IllustSlotProps {
  padding?: Spacing;
}

export interface CardCoverProps extends ComponentPropsWithRef<'div'>, IllustSlotProps {
  aspectRatio?: CSSProperties['aspectRatio'];
  fit?: CSSProperties['objectFit'];
}

export type CardActionAreaProps<T extends ElementType = 'button'> = IllustSlotProps & {
  as?: T;
  layout?: CardActionLayout;
} & Omit<ActionElementProps<T>, keyof IllustSlotProps | 'as' | 'layout'>;

function CardRoot({ variant, padding, decoration, illustSlot, characterArt, children, style, ...props }: CardProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.card;
  const part = useMoePart('card');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, bodyDisplay: "flex" });

  return (
    <article {...props} {...part} data-variant={variant ?? defaults?.variant ?? 'elevated'}
      {...art.host({ padding: spacingValue(padding ?? defaults?.padding), ...style })}>
      <Decoration part="card-decoration">{ornament}</Decoration>
      <IllustSlotFrame art={art} part="card-illust-slot">{children}<IllustSlotLayers kind="legacy" part="card-illust-slot" art={art} /></IllustSlotFrame>
    </article>
  );
}

function CardHeader({ illustSlot, characterArt, children, padding, style, ...props }: CardSectionProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardHeader, { defaultSize: '3rem' });
  return <div {...props} {...useMoePart('card-header')} {...art.host({ padding: spacingValue(padding), ...style })}><IllustSlotFrame art={art} part="card-header-illust-slot">{children}</IllustSlotFrame></div>;
}

function CardCover({ illustSlot, characterArt, children, aspectRatio, fit, style, ...props }: CardCoverProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardCover, { defaultSize: '3rem' });
  return <div {...props} {...useMoePart('card-cover')} data-aspect-ratio={aspectRatio !== undefined || undefined}
    {...art.host({ aspectRatio, '--moe-cover-fit': fit, ...style } as CSSProperties)}><IllustSlotFrame art={art} part="card-cover-illust-slot">{children}</IllustSlotFrame></div>;
}

function CardBody({ illustSlot, characterArt, children, padding, style, ...props }: CardSectionProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardBody, { defaultSize: '3rem' });
  return <div {...props} {...useMoePart('card-body')} {...art.host({ padding: spacingValue(padding), ...style })}><IllustSlotFrame art={art} part="card-body-illust-slot">{children}</IllustSlotFrame></div>;
}

function CardFooter({ illustSlot, characterArt, children, padding, style, ...props }: CardSectionProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardFooter, { defaultSize: '3rem' });
  return <div {...props} {...useMoePart('card-footer')} {...art.host({ padding: spacingValue(padding), ...style })}><IllustSlotFrame art={art} part="card-footer-illust-slot">{children}</IllustSlotFrame></div>;
}

function CardActions({ illustSlot, characterArt, children, ...props }: ComponentPropsWithRef<'div'> & IllustSlotProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardActions, { defaultSize: '3rem' });
  return <div {...props} {...useMoePart('card-actions')} {...art.host(props.style)}><IllustSlotFrame art={art} part="card-actions-illust-slot">{children}</IllustSlotFrame></div>;
}

function CardActionArea<T extends ElementType = 'button'>({ illustSlot, characterArt, children, layout = 'vertical', ...props }: CardActionAreaProps<T>) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.cardActionArea, { defaultSize: '3rem' });
  return <ActionElement<T> {...props as ActionElementProps<T>} {...useMoePart('card-action-area')} data-layout={layout} {...art.host(props.style)}><IllustSlotFrame art={art} part="card-action-area-illust-slot">{children}</IllustSlotFrame></ActionElement>;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader, Cover: CardCover, Body: CardBody, Footer: CardFooter, Actions: CardActions, ActionArea: CardActionArea,
});
