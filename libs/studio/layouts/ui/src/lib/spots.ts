import {
  OF_THE_LISTING,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

/**
 * A widget in a group, or the group itself when there is no index. Things are
 * put down before what stands there.
 */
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
  const group = slots[slot]?.[section];
  return group
    ? insertWidget(
        slots,
        { slot, section, index: group.widgets.length },
        placement,
      )
    : insertGroup(slots, { slot, section }, groupOf(placement));
}

export function replaceWidget(
  slots: Slots,
  spot: Spot,
  placement: WidgetPlacement,
): Slots {
  return changeWidgets(slots, spot, (widgets, index) =>
    index < widgets.length ? widgets.with(index, placement) : widgets,
  );
}

export function replaceGroup(slots: Slots, at: Spot, group: Section): Slots {
  return changeGroups(slots, at.slot, (groups) =>
    groups.with(at.section, group),
  );
}

/** Takes a widget or a whole group away. */
export function remove(slots: Slots, spot: Spot): Slots {
  return spot.index === undefined
    ? changeGroups(slots, spot.slot, (groups) =>
        groups.toSpliced(spot.section, 1),
      )
    : changeWidgets(slots, spot, (widgets, index) =>
        widgets.toSpliced(index, 1),
      );
}

/** The same once more, right behind it. */
export function duplicate(slots: Slots, spot: Spot): Slots {
  const placement = widgetAt(slots, spot);
  if (placement && spot.index !== undefined) {
    return insertWidget(slots, { ...spot, index: spot.index + 1 }, placement);
  }
  const group = slots[spot.slot]?.[spot.section];
  return group
    ? insertGroup(slots, { ...spot, section: spot.section + 1 }, group)
    : slots;
}

/**
 * Moves a widget or a group. A widget that is put between two groups gets one of
 * its own, and a group that lost its last widget goes.
 */
export function move(slots: Slots, from: Spot, to: Spot): Slots {
  const group = slots[from.slot]?.[from.section];
  if (!group || !canMove(slots, from, to)) return slots;
  const placement = widgetAt(slots, from);
  if (!placement) {
    return remove(insertGroup(slots, to, group), afterInserting(from, to));
  }
  const inserted =
    to.index === undefined
      ? insertGroup(slots, to, groupOf(placement))
      : insertWidget(slots, to, placement);
  const origin = afterInserting(from, to);
  const isLast = group.widgets.length === 1;
  return remove(
    inserted,
    isLast && !(isSameGroup(from, to) && to.index !== undefined)
      ? { slot: origin.slot, section: origin.section }
      : origin,
  );
}

/** Whether something would be different afterwards. */
export function canMove(slots: Slots, from: Spot, to: Spot): boolean {
  if (from.index === undefined) {
    return (
      to.index === undefined &&
      !(from.slot === to.slot && isNext(from.section, to.section))
    );
  }
  if (to.index === undefined) {
    const isAlone = slots[from.slot]?.[from.section]?.widgets.length === 1;
    return !(
      isAlone &&
      from.slot === to.slot &&
      isNext(from.section, to.section)
    );
  }
  const target = slots[to.slot]?.[to.section];
  if (!target || target.arrange === OF_THE_LISTING) return false;
  return !(isSameGroup(from, to) && isNext(from.index, to.index));
}

/** Before it or behind it, which is where it is already. */
const isNext = (from: number, to: number) => to === from || to === from + 1;

const isSameGroup = (one: Spot, other: Spot) =>
  one.slot === other.slot && one.section === other.section;

const groupOf = (placement: WidgetPlacement): Section => ({
  arrange: 'stack',
  widgets: [placement],
});

/** Where something is once something else stands before it. */
function afterInserting(from: Spot, to: Spot): Spot {
  if (from.slot !== to.slot) return from;
  if (to.index === undefined) {
    return to.section <= from.section
      ? { ...from, section: from.section + 1 }
      : from;
  }
  return from.index !== undefined &&
    to.section === from.section &&
    to.index <= from.index
    ? { ...from, index: from.index + 1 }
    : from;
}

function insertGroup(slots: Slots, to: Spot, group: Section): Slots {
  return changeGroups(slots, to.slot, (groups) =>
    groups.toSpliced(to.section, 0, group),
  );
}

function insertWidget(
  slots: Slots,
  to: Spot,
  placement: WidgetPlacement,
): Slots {
  return changeWidgets(slots, to, (widgets, index) =>
    widgets.toSpliced(index, 0, placement),
  );
}

function changeGroups(
  slots: Slots,
  slot: string,
  change: (groups: readonly Section[]) => readonly Section[],
): Slots {
  return { ...slots, [slot]: change(slots[slot] ?? []) };
}

function changeWidgets(
  slots: Slots,
  { slot, section, index }: Spot,
  change: (
    widgets: readonly WidgetPlacement[],
    index: number,
  ) => readonly WidgetPlacement[],
): Slots {
  const group = slots[slot]?.[section];
  if (!group || index === undefined) return slots;
  const widgets = change(group.widgets, index);
  return replaceGroup(slots, { slot, section }, { ...group, widgets });
}
