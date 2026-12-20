import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactElement, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-tooltip';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';

export interface TooltipOptions extends IllustSlotProps {
  decoration?: ReactNode;
  showArrow?: boolean;
}

export type TooltipProviderProps = ComponentPropsWithRef<typeof Primitive.Provider>;
export type TooltipRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type TooltipTriggerProps = ComponentPropsWithRef<typeof Primitive.Trigger>;
export interface TooltipContentProps extends Omit<ComponentPropsWithRef<typeof Primitive.Content>, 'asChild' | 'forceMount'>, TooltipOptions {}

export interface TooltipProps extends Omit<TooltipContentProps, 'children' | 'content'>, Pick<TooltipRootProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'delayDuration' | 'disableHoverableContent'> {
  children: ReactElement;
  content: ReactNode;
}

function Trigger(props: TooltipTriggerProps) {
  return <Primitive.Trigger {...props} {...useMoePart('tooltip-trigger')} data-moe-tooltip-trigger="" />;
}

function Content({ illustSlot, characterArt, decoration, showArrow, children, sideOffset = 6, collisionPadding = 8, ...props }: TooltipContentProps) {
  const { theme, portal } = useMoeTheme();
  const defaults = theme.components?.tooltip;
  const part = useMoePart('tooltip');
  const body = useMoePart('tooltip-body');
  const arrow = useMoePart('tooltip-arrow');
  const art = resolveIllustSlot({illustSlot, characterArt}, defaults, { preserveLegacy: true, inline: true, defaultSize: '2rem' });
  if (!portal) return null;
  return <Primitive.Portal container={portal}>
    <Primitive.Content {...props} {...part} sideOffset={sideOffset} collisionPadding={collisionPadding} {...art.host(props.style)}>
    <IllustSlotFrame art={art} part="tooltip-illust-slot">
      <IllustSlotLayers kind="legacy" part="tooltip-illust-slot" art={art} />
      <span {...body}>{children}</span>
      <Decoration part="tooltip-decoration">{decoration === undefined ? defaults?.decoration : decoration}</Decoration>
      {(showArrow ?? defaults?.showArrow ?? true) && <Primitive.Arrow {...arrow} />}
    </IllustSlotFrame>
    </Primitive.Content>
  </Primitive.Portal>;
}

// 簡易用法內建 Provider；大量提示可使用 compound 介面共用 Provider 的延遲行為。
function TooltipControl({ children, content, open, defaultOpen, onOpenChange, delayDuration, disableHoverableContent, ...props }: TooltipProps) {
  return <Primitive.Provider delayDuration={delayDuration}>
    <Primitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} disableHoverableContent={disableHoverableContent}>
      <Trigger asChild>{children}</Trigger>
      <Content {...props}>{content}</Content>
    </Primitive.Root>
  </Primitive.Provider>;
}

export const Tooltip = Object.assign(TooltipControl, { Provider: Primitive.Provider, Root: Primitive.Root, Trigger, Content });
