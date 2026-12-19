import type { ComponentPropsWithRef, ReactNode } from 'react';
import { useMoePart, useMoeTheme, type CharacterArt } from '../theme.js';
import { Decoration } from './Decoration.js';

export interface CardProps extends ComponentPropsWithRef<'article'> {
  decoration?: ReactNode;
  characterArt?: CharacterArt | null;
}

function CardRoot({ decoration, characterArt, children, ...props }: CardProps) {
  const { theme } = useMoeTheme();
  const part = useMoePart('card');
  const characterArtPart = useMoePart('card-character-art');
  const ornament = decoration === undefined ? theme.components?.card?.decoration : decoration;
  const image = characterArt === undefined ? theme.components?.card?.characterArt : characterArt;

  return (
    <article {...props} {...part} data-has-character-art={Boolean(image)}>
      <Decoration part="card-decoration">{ornament}</Decoration>
      {children}
      {image && <div {...characterArtPart}><img src={image.src} alt={image.alt ?? ''} /></div>}
    </article>
  );
}

function CardHeader(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-header')} />;
}

function CardCover(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-cover')} />;
}

function CardBody(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-body')} />;
}

function CardFooter(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-footer')} />;
}

function CardActions(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} {...useMoePart('card-actions')} />;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader, Cover: CardCover, Body: CardBody, Footer: CardFooter, Actions: CardActions,
});
