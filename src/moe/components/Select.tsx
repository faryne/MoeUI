import { resolveIllustSlot, type IllustSlotProps } from '../illustSlot.js';
import { IllustSlotFrame, IllustSlotLayers } from './IllustSlot.js';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import * as Primitive from '@radix-ui/react-select';
import { useMoePart, useMoeTheme } from '../theme.js';
import { Decoration } from './Decoration.js';
import { useFieldControl, type ControlSize } from './Field.js';

export type SelectRootProps = ComponentPropsWithRef<typeof Primitive.Root>;
export type SelectValueProps = ComponentPropsWithRef<typeof Primitive.Value>;

export interface SelectTriggerProps extends Omit<ComponentPropsWithRef<typeof Primitive.Trigger>, 'asChild'>, IllustSlotProps {
  size?: ControlSize;
  invalid?: boolean;
  placeholder?: ReactNode;
  indicator?: ReactNode;
  decoration?: ReactNode;
}

export type SelectContentProps = Omit<ComponentPropsWithRef<typeof Primitive.Content>, 'asChild' | 'forceMount'> & IllustSlotProps;

export interface SelectItemProps extends Omit<ComponentPropsWithRef<typeof Primitive.Item>, 'asChild'>, IllustSlotProps {
  leading?: ReactNode;
  indicator?: ReactNode;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectRootProps, 'children'>,
  Pick<SelectTriggerProps, 'id' | 'className' | 'style' | 'size' | 'invalid' | 'placeholder' | 'indicator' | 'decoration' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid' | 'ref'>, IllustSlotProps {
  options: readonly SelectOption[];
  contentProps?: Omit<SelectContentProps, 'children'>;
}

function SelectRoot(props: SelectRootProps) {
  const field = useFieldControl(props);
  return <Primitive.Root {...props} disabled={field.attributes.disabled} required={field.attributes.required} />;
}

function SelectValue(props: SelectValueProps) {
  return <Primitive.Value {...props} {...useMoePart('select-value')} />;
}

function SelectTrigger({ illustSlot, characterArt, size = 'md', invalid, placeholder, indicator, decoration, children, ...props }: SelectTriggerProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.select, { inline: true, defaultSize: '1.5rem' });
  const defaults = theme.components?.select;
  const field = useFieldControl({ ...props, invalid });
  const root = useMoePart('select-trigger');
  const indicatorPart = useMoePart('select-indicator');
  const ornament = decoration === undefined ? defaults?.decoration : decoration;
  const defaultArrow = defaults?.indicator === undefined ? '⌄' : defaults.indicator;
  const arrow = indicator === undefined ? defaultArrow : indicator;

  return (
    <Primitive.Trigger {...props} {...root} id={field.attributes.id} disabled={field.attributes.disabled}
      aria-describedby={field.attributes['aria-describedby']} aria-invalid={field.attributes['aria-invalid']}
      data-size={size} data-invalid={field.invalid || undefined} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="select-trigger-illust-slot">
      {children ?? <SelectValue placeholder={placeholder} />}
      {arrow != null && <Primitive.Icon {...indicatorPart} aria-hidden="true">{arrow}</Primitive.Icon>}
      <Decoration part="select-decoration">{ornament}</Decoration>
      </IllustSlotFrame>
    </Primitive.Trigger>
  );
}

function SelectContent({ illustSlot, characterArt, position = 'popper', sideOffset = 5, align = 'start', children, ...props }: SelectContentProps) {
  const { theme, portal } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.selectContent, { nativeBody: true, defaultSize: "3rem" });
  const content = useMoePart('select-content');
  const viewport = useMoePart('select-viewport');
  const scrollUp = useMoePart('select-scroll-up');
  const scrollDown = useMoePart('select-scroll-down');
  if (!portal) return null;

  return (
    <Primitive.Portal container={portal}>
      <Primitive.Content {...props} {...content} position={position} sideOffset={sideOffset} align={align} {...art.host(props.style)}>
        <Primitive.ScrollUpButton {...scrollUp} aria-hidden="true">▴</Primitive.ScrollUpButton>
        <Primitive.Viewport {...viewport} data-moe-illust-slot-content="" data-illust-slot-native-body="">{children}</Primitive.Viewport>
        <Primitive.ScrollDownButton {...scrollDown} aria-hidden="true">▾</Primitive.ScrollDownButton>
        <IllustSlotLayers part="select-content-illust-slot" art={art} />
      </Primitive.Content>
    </Primitive.Portal>
  );
}

function SelectItem({ illustSlot, characterArt, leading, indicator, children, ...props }: SelectItemProps) {
  const { theme } = useMoeTheme();
  const art = resolveIllustSlot({illustSlot, characterArt}, theme.components?.selectItem, { inline: true, defaultSize: '1.5rem' });
  const part = useMoePart('select-item');
  const leadingPart = useMoePart('select-item-leading');
  const textPart = useMoePart('select-item-text');
  const indicatorPart = useMoePart('select-item-indicator');
  const defaultMark = theme.components?.select?.itemIndicator;
  const mark = indicator === undefined ? (defaultMark === undefined ? '✓' : defaultMark) : indicator;

  return (
    <Primitive.Item {...props} {...part} {...art.host(props.style)}>
      <IllustSlotFrame art={art} part="select-item-illust-slot">
      {leading != null && <span {...leadingPart} aria-hidden="true">{leading}</span>}
      <Primitive.ItemText {...textPart}>{children}</Primitive.ItemText>
      {mark != null && <Primitive.ItemIndicator {...indicatorPart} aria-hidden="true">{mark}</Primitive.ItemIndicator>}
      </IllustSlotFrame>
    </Primitive.Item>
  );
}

function SelectGroup(props: ComponentPropsWithRef<typeof Primitive.Group>) {
  return <Primitive.Group {...props} {...useMoePart('select-group')} />;
}

function SelectLabel(props: ComponentPropsWithRef<typeof Primitive.Label>) {
  return <Primitive.Label {...props} {...useMoePart('select-label')} />;
}

function SelectSeparator(props: ComponentPropsWithRef<typeof Primitive.Separator>) {
  return <Primitive.Separator {...props} {...useMoePart('select-separator')} />;
}

function SelectControl({ illustSlot, characterArt, options, contentProps, id, className, style, size, invalid, placeholder, indicator, decoration,
  ref, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid, ...props }: SelectProps) {
  return (
    <SelectRoot {...props}>
      <SelectTrigger id={id} ref={ref} className={className} style={style} size={size} invalid={invalid}
        aria-label={ariaLabel} aria-labelledby={ariaLabelledBy} aria-describedby={ariaDescribedBy} aria-invalid={ariaInvalid}
        placeholder={placeholder} indicator={indicator} decoration={decoration} illustSlot={illustSlot} characterArt={characterArt} />
      <SelectContent {...contentProps}>
        {options.map((option) => <SelectItem key={option.value} value={option.value} disabled={option.disabled}>{option.label}</SelectItem>)}
      </SelectContent>
    </SelectRoot>
  );
}

export const Select = Object.assign(SelectControl, {
  Root: SelectRoot, Trigger: SelectTrigger, Value: SelectValue, Content: SelectContent,
  Item: SelectItem, Group: SelectGroup, Label: SelectLabel, Separator: SelectSeparator,
});
