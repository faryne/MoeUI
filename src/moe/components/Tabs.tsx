import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame } from './IllustSlot.js';
import { useSyncExternalStore, type ComponentPropsWithRef } from 'react';
import * as Primitive from '@radix-ui/react-tabs';
import { useMoePart, useMoeTheme } from '../theme.js';

export type TabsRootProps = ComponentPropsWithRef<typeof Primitive.Root> & IllustSlotProps;
export type TabsListProps = ComponentPropsWithRef<typeof Primitive.List> & IllustSlotProps;
export type TabsContentProps = ComponentPropsWithRef<typeof Primitive.Content> & IllustSlotProps;

export interface TabsTriggerProps extends ComponentPropsWithRef<typeof Primitive.Trigger>, IllustSlotProps {
  label?: string;
  count?: number;
}

const railQuery = '(min-width: 54rem)';
function subscribeToRail(onChange: () => void) {
  const media = window.matchMedia(railQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function TabsRoot({ illustSlot, characterArt, children, orientation, ...props }: TabsRootProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.tabs, { bodyDisplay: 'grid', defaultSize: '2rem' });
  const wide = useSyncExternalStore(subscribeToRail, () => window.matchMedia(railQuery).matches, () => false);
  const direction = orientation ?? (theme.components?.tabs?.layout === 'rail' && wide ? 'vertical' : 'horizontal');
  return <Primitive.Root {...props} {...useMoePart('tabs')} orientation={direction} data-layout={direction} {...art.host(props.style)}>{props.asChild ? children : <IllustSlotFrame art={art} part="tabs-illust-slot">{children}</IllustSlotFrame>}</Primitive.Root>;
}

function TabsList({ illustSlot, characterArt, children, ...props }: TabsListProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.tabList, { bodyDisplay: 'flex', defaultSize: '2rem' });
  return <Primitive.List {...props} {...useMoePart('tab-list')} {...art.host(props.style)}>{props.asChild ? children : <IllustSlotFrame art={art} part="tab-list-illust-slot">{children}</IllustSlotFrame>}</Primitive.List>;
}

function TabsTrigger({ illustSlot, characterArt, label, count, children, ...props }: TabsTriggerProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.tab, { inline: true, defaultSize: '2rem' });
  const content = children ?? (label === undefined ? undefined : theme.components?.tabs?.renderLabel?.({ value: props.value, label, count }) ?? label);
  return <Primitive.Trigger {...props} {...useMoePart('tab')} aria-label={props['aria-label'] ?? label} {...art.host(props.style)}>{props.asChild ? content : <IllustSlotFrame art={art} part="tab-illust-slot">{content}</IllustSlotFrame>}</Primitive.Trigger>;
}

function TabsContent({ illustSlot, characterArt, children, ...props }: TabsContentProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.tabPanel, { inline: false, defaultSize: '2rem' });
  return <Primitive.Content {...props} {...useMoePart('tab-panel')} {...art.host(props.style)}>{props.asChild ? children : <IllustSlotFrame art={art} part="tab-panel-illust-slot">{children}</IllustSlotFrame>}</Primitive.Content>;
}

export const Tabs = { Root: TabsRoot, List: TabsList, Trigger: TabsTrigger, Content: TabsContent };
