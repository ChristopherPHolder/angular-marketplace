import {
  OF_THE_LISTING,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

/** More of them inside each other aren't drawn, because nobody can follow them. */
const DEEPEST = 4;

/**
 * A widget in a group, or the group itself when there is no index. Things are
 * put down before what stands there.
 */
export interface Spot {
  readonly slot: string;
  /** `[1]` is the second group of the place, `[1, 0]` the first one inside of that. */
  readonly path: readonly number[];
  readonly index?: number;
}

type Groups = readonly Section[];

export function groupAt(slots: Slots, { slot, path }: Spot) {
  let groups: Groups | undefined = slots[slot];
  let group: Section | undefined;
  for (const index of path) {
    group = groups?.[index];
    groups = group?.sections;
  }
  return group;
}

export const widgetAt = (slots: Slots, spot: Spot) =>
  spot.index === undefined
    ? undefined
    : groupAt(slots, spot)?.widgets[spot.index];

/** Puts it at the end of a group, which is made when it isn't there. */
export function addWidget(
  slots: Slots,
  { slot, path }: Spot,
  placement: WidgetPlacement,
): Slots {
  const group = groupAt(slots, { slot, path });
  return group
    ? insertWidget(
        slots,
        { slot, path, index: group.widgets.length },
        placement,
      )
    : insertGroup(slots, { slot, path }, groupOf(placement));
}

export function replaceWidget(
  slots: Slots,
  spot: Spot,
  placement: WidgetPlacement,
): Slots {
  return changeWidgets(slots, spot, (widgets, index) =>
    index < widgets.length ? widgets.with(index, clean(placement)) : widgets,
  );
}

export function replaceGroup(slots: Slots, at: Spot, group: Section): Slots {
  return changeGroups(slots, at, (groups, index) =>
    index < groups.length ? groups.with(index, clean(group)) : groups,
  );
}

/** Takes a widget, or a whole group with everything in it, away. */
export function remove(slots: Slots, spot: Spot): Slots {
  return spot.index === undefined
    ? changeGroups(slots, spot, (groups, index) => groups.toSpliced(index, 1))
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
  const group = groupAt(slots, spot);
  return group ? insertGroup(slots, behind(spot), group) : slots;
}

/**
 * Moves a widget or a group. A widget that is put between two groups gets one of
 * its own, and a group that lost the last thing in it goes.
 */
export function move(slots: Slots, from: Spot, to: Spot): Slots {
  const group = groupAt(slots, from);
  if (!group || !canMove(slots, from, to)) return slots;
  const placement = widgetAt(slots, from);
  // Something stands in for it until all is done, so every place stays where it is.
  if (!placement) {
    const left = replaceGroup(slots, from, LEFT_GROUP);
    return sweep(insertGroup(left, to, group), from.slot);
  }
  const left = replaceWidget(slots, from, LEFT_WIDGET);
  const inserted =
    to.index === undefined
      ? insertGroup(left, to, groupOf(placement))
      : insertWidget(left, to, placement);
  return sweep(inserted, from.slot);
}

/** Whether something would be different afterwards, and people could still follow it. */
export function canMove(slots: Slots, from: Spot, to: Spot): boolean {
  const group = groupAt(slots, from);
  if (!group || !hasRoom(slots, to)) return false;
  if (from.index === undefined) {
    if (to.index !== undefined || isInside(from, to)) return false;
    if (group.arrange === OF_THE_LISTING && to.path.length > 1) return false;
    const depth = to.path.length - 1 + heightOf(group);
    return depth <= DEEPEST && !isBeside(from, to);
  }
  if (to.index !== undefined) {
    return !(isSameGroup(from, to) && isNext(from.index, to.index));
  }
  const isAlone = group.widgets.length === 1 && !group.sections?.length;
  return !(isAlone && (isBeside(from, to) || isInside(from, to)));
}

/** Whether another group can go inside of the one there. */
export const canHoldGroups = ({ path }: Spot) => path.length < DEEPEST;

const LEFT_WIDGET: WidgetPlacement = { widget: '' };
const LEFT_GROUP: Section = { arrange: '', widgets: [] };

function sweep(slots: Slots, slot: string): Slots {
  const keep = (groups: Groups): Groups =>
    groups.flatMap((group): Groups => {
      if (group === LEFT_GROUP) return [];
      const widgets = group.widgets.filter((one) => one !== LEFT_WIDGET);
      const sections = group.sections && keep(group.sections);
      const isSame =
        widgets.length === group.widgets.length &&
        sections?.every((one, index) => one === group.sections?.[index]) !==
          false &&
        sections?.length === group.sections?.length;
      if (isSame) return [group];
      return widgets.length || sections?.length
        ? [withSections({ ...group, widgets }, sections)]
        : [];
    });
  return { ...slots, [slot]: keep(slots[slot] ?? []) };
}

/** What it goes into has to be there, and to hold more than what a listing brings. */
function hasRoom(slots: Slots, { slot, path, index }: Spot): boolean {
  const holder = index === undefined ? path.slice(0, -1) : path;
  if (!holder.length) return true;
  const group = groupAt(slots, { slot, path: holder });
  return (
    path.length <= DEEPEST &&
    group !== undefined &&
    group.arrange !== OF_THE_LISTING
  );
}

const heightOf = ({ sections = [] }: Section): number =>
  1 + Math.max(0, ...sections.map(heightOf));

/** Before it or behind it, which is where it is already. */
const isNext = (from: number, to: number) => to === from || to === from + 1;

const isSamePath = (one: readonly number[], other: readonly number[]) =>
  one.length === other.length && one.every((step, at) => step === other[at]);

const isSameGroup = (one: Spot, other: Spot) =>
  one.slot === other.slot && isSamePath(one.path, other.path);

/** Both are places for a group, one right after the other. */
const isBeside = (from: Spot, to: Spot) =>
  from.slot === to.slot &&
  isSamePath(from.path.slice(0, -1), to.path.slice(0, -1)) &&
  isNext(from.path[from.path.length - 1], to.path[to.path.length - 1]);

const isInside = (group: Spot, other: Spot) =>
  group.slot === other.slot &&
  other.path.length > group.path.length &&
  isSamePath(group.path, other.path.slice(0, group.path.length));

const behind = ({ slot, path }: Spot): Spot => ({
  slot,
  path: path.with(-1, path[path.length - 1] + 1),
});

const groupOf = (placement: WidgetPlacement): Section => ({
  arrange: 'stack',
  widgets: [placement],
});

function insertGroup(slots: Slots, to: Spot, group: Section): Slots {
  return changeGroups(slots, to, (groups, index) =>
    groups.toSpliced(index, 0, group),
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

/** Changes the groups beside the one a path leads to, however deep they are. */
function changeGroups(
  slots: Slots,
  { slot, path }: Spot,
  change: (groups: Groups, index: number) => Groups,
): Slots {
  const go = (groups: Groups, [index, ...deeper]: readonly number[]): Groups =>
    !deeper.length
      ? change(groups, index)
      : groups.map((group, at) =>
          at === index
            ? withSections(group, go(group.sections ?? [], deeper))
            : group,
        );
  return { ...slots, [slot]: go(slots[slot] ?? [], path) };
}

function changeWidgets(
  slots: Slots,
  { slot, path, index }: Spot,
  change: (
    widgets: readonly WidgetPlacement[],
    index: number,
  ) => readonly WidgetPlacement[],
): Slots {
  const group = groupAt(slots, { slot, path });
  if (!group || index === undefined) return slots;
  const widgets = change(group.widgets, index);
  return replaceGroup(slots, { slot, path }, { ...group, widgets });
}

/** What nobody chose isn't in the configuration at all. */
const clean = <T extends object>(one: T): T =>
  Object.values(one).includes(undefined)
    ? (Object.fromEntries(
        Object.entries(one).filter(([, value]) => value !== undefined),
      ) as T)
    : one;

/** A group without others inside doesn't mention them. */
function withSections(
  { sections: _, ...group }: Section,
  sections: Groups | undefined,
): Section {
  return sections?.length ? { ...group, sections } : group;
}
