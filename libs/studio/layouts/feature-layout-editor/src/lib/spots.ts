import {
  PageConfiguration,
  Section,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

type Slots = PageConfiguration['slots'];

/** Where a widget stands, or where the next one goes when there is no index. */
export interface Spot {
  readonly slot: string;
  readonly section: number;
  readonly index?: number;
}

export const widgetAt = (slots: Slots, { slot, section, index }: Spot) =>
  index === undefined ? undefined : slots[slot]?.[section]?.widgets[index];

/** Puts it at the end of a group, which is made when it isn't there. */
export function addWidget(
  slots: Slots,
  { slot, section }: Spot,
  placement: WidgetPlacement,
): Slots {
  const sections = slots[slot] ?? [];
  const group = sections[section] ?? { arrange: 'stack', widgets: [] };
  const widgets = [...group.widgets, placement];
  return {
    ...slots,
    [slot]: sections[section]
      ? sections.with(section, { ...group, widgets })
      : [...sections, { ...group, widgets }],
  };
}

export function replaceWidget(
  slots: Slots,
  spot: Spot,
  placement: WidgetPlacement,
): Slots {
  return changeWidgets(slots, spot, (widgets, index) =>
    widgets.with(index, placement),
  );
}

export function removeWidget(slots: Slots, spot: Spot): Slots {
  return changeWidgets(slots, spot, (widgets, index) =>
    widgets.toSpliced(index, 1),
  );
}

function changeWidgets(
  slots: Slots,
  { slot, section, index }: Spot,
  change: (
    widgets: readonly WidgetPlacement[],
    index: number,
  ) => readonly WidgetPlacement[],
): Slots {
  const sections: readonly Section[] = slots[slot] ?? [];
  const group = sections[section];
  if (!group || index === undefined || !group.widgets[index]) return slots;
  const widgets = change(group.widgets, index);
  return { ...slots, [slot]: sections.with(section, { ...group, widgets }) };
}
