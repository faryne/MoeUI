import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotLayers } from './IllustSlot.js';
import { Children, isValidElement, type ComponentPropsWithRef, type ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export interface BreadcrumbsOptions extends IllustSlotProps {
  separator?: ReactNode;
  decoration?: ReactNode;
}

export interface BreadcrumbsProps extends ComponentPropsWithRef<'nav'>, BreadcrumbsOptions {}

export function Breadcrumbs({ separator, illustSlot, characterArt, decoration, children, ...props }: BreadcrumbsProps) {
  const { theme } = useMoeTheme();
  const defaults = theme.components?.breadcrumbs;
  const part = useMoePart('breadcrumbs');
  const list = useMoePart('breadcrumbs-list');
  const item = useMoePart('breadcrumbs-item');
  const divider = useMoePart('breadcrumbs-separator');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, nativeBody: true, defaultSize: '1.5em' });
  const marker = separator === undefined ? (defaults?.separator === undefined ? '/' : defaults.separator) : separator;
  return <nav aria-label="Breadcrumb" {...props} {...part} {...art.host(props.style)}>
    <IllustSlotLayers kind="legacy" part="breadcrumbs-illust-slot" art={art} />
    <ol {...list} role="list" data-moe-illust-slot-content="" data-illust-slot-native-body="">
      {Children.toArray(children).map((child, index) => <li key={isValidElement(child) ? child.key ?? index : index} {...item}>
        {index > 0 && marker != null && <span {...divider} aria-hidden="true">{marker}</span>}
        {child}
      </li>)}
    </ol>
    <IllustSlotLayers part="breadcrumbs-illust-slot" art={art} />
    <Decoration part="breadcrumbs-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
  </nav>;
}
