import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode } from 'react';
import { spacingValue, type Spacing } from '../layout.js';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { ActionElement, type ActionElementProps } from './ActionElement.js';
import { Decoration } from './Decoration.js';

export type CardVariant = 'elevated' | 'outlined' | 'flat';
export type CardActionLayout = 'vertical' | 'horizontal';

export interface CardOptions {
  variant?: CardVariant;
  padding?: Spacing;
  decoration?: ReactNode;
  characterArt?: CharacterArt | null;
}

export interface CardProps extends ComponentPropsWithRef<'article'>, CardOptions {}

export interface CardSectionProps extends ComponentPropsWithRef<'div'> {
  padding?: Spacing;
}

export interface CardCoverProps extends ComponentPropsWithRef<'div'> {
  aspectRatio?: CSSProperties['aspectRatio'];
  fit?: CSSProperties['objectFit'];
}

export type CardActionAreaProps<T extends ElementType = 'button'> = {
  as?: T;
  layout?: CardActionLayout;
} & Omit<ActionElementProps<T>, 'as' | 'layout'>;

function CardRoot({ variant, padding, decoration, characterArt, children, style, ...props }: CardProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.card;
  const part = useMoePart('card');
  const characterArtPart = useMoePart('card-character-art');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;
  const image = characterArt === undefined ? defaults?.characterArt : characterArt;

  return (
    <article {...props} {...part} data-variant={variant ?? defaults?.variant ?? 'elevated'} data-has-character-art={Boolean(image)}
      style={{ padding: spacingValue(padding ?? defaults?.padding), ...style }}>
      <Decoration part="card-decoration">{ornament}</Decoration>
      {children}
      {image && <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>}
    </article>
  );
}

function CardHeader({ padding, style, ...props }: CardSectionProps) {
  return <div {...props} {...useMoePart('card-header')} style={{ padding: spacingValue(padding), ...style }} />;
}

function CardCover({ aspectRatio, fit, style, ...props }: CardCoverProps) {
  return <div {...props} {...useMoePart('card-cover')} data-aspect-ratio={aspectRatio !== undefined || undefined}
    style={{ aspectRatio, '--moe-cover-fit': fit, ...style } as CSSProperties} />;
}

function CardBody({ padding, style, ...props }: CardSectionProps) {
  return <div {...props} {...useMoePart('card-body')} style={{ padding: spacingValue(padding), ...style }} />;
}

function CardFooter({ padding, style, ...props }: CardSectionProps) {
  return <div {...props} {...useMoePart('card-footer')} style={{ padding: spacingValue(padding), ...style }} />;
}

function CardActions(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-actions')} />;
}

function CardActionArea<T extends ElementType = 'button'>({ layout = 'vertical', ...props }: CardActionAreaProps<T>) {
  return <ActionElement<T> {...props as ActionElementProps<T>} {...useMoePart('card-action-area')} data-layout={layout} />;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader, Cover: CardCover, Body: CardBody, Footer: CardFooter, Actions: CardActions, ActionArea: CardActionArea,
});
