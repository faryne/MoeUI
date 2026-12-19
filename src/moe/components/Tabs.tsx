import { useSyncExternalStore, type ComponentPropsWithRef } from 'react';
import * as Primitive from '@radix-ui/react-tabs';
import { useMoePart, useMoeTheme } from '../theme.js';

export type TabsRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type TabsListProps = ComponentPropsWithRef<typeof Primitive.List>;
export type TabsContentProps = ComponentPropsWithRef<typeof Primitive.Content>;

export interface TabsTriggerProps extends ComponentPropsWithRef<typeof Primitive.Trigger> {
  label?: string;
  count?: number;
}

const railQuery = '(min-width: 54rem)';
function subscribeToRail(onChange: () => void) {
  const media = window.matchMedia(railQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function TabsRoot({ orientation, ...props }: TabsRootProps) {
  const { theme } = useMoeTheme();
  const wide = useSyncExternalStore(subscribeToRail, () => window.matchMedia(railQuery).matches, () => false);
  const direction = orientation ?? (theme.components?.tabs?.layout === 'rail' && wide ? 'vertical' : 'horizontal');
  return <Primitive.Root {...props} {...useMoePart('tabs')} orientation={direction} data-layout={direction} />;
}

function TabsList(props: TabsListProps) {
  return <Primitive.List {...props} {...useMoePart('tab-list')} />;
}

function TabsTrigger({ label, count, children, ...props }: TabsTriggerProps) {
  const { theme } = useMoeTheme();
  const content = children ?? (label === undefined ? undefined : theme.components?.tabs?.renderLabel?.({ value: props.value, label, count }) ?? label);
  return <Primitive.Trigger {...props} {...useMoePart('tab')} aria-label={props['aria-label'] ?? label}>{content}</Primitive.Trigger>;
}

function TabsContent(props: TabsContentProps) {
  return <Primitive.Content {...props} {...useMoePart('tab-panel')} />;
}

export const Tabs = { Root: TabsRoot, List: TabsList, Trigger: TabsTrigger, Content: TabsContent };
