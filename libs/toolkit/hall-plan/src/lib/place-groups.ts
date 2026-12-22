import { placesIn } from './hall-places';
import type { HallPlan } from './hall-plan';

/**
 * Some places that belong together, such as all with the same price or those kept
 * for the press. Each entry is a whole part (`A`), a row (`A/8`) or one place (`A/8/14`).
 */
export interface PlaceGroup {
  readonly id: string;
  readonly places: readonly string[];
}

/** The place itself, its row and its part: `A/8/14`, `A/8`, `A`. */
export function levelsOf(placeId: string): readonly string[] {
  const names = placeId.split('/');
  return names.map((_, index) =>
    names.slice(0, names.length - index).join('/'),
  );
}

/** Whether these entries cover a place. */
export function hasPlace(places: Iterable<string>, placeId: string): boolean {
  const known = new Set(places);
  return levelsOf(placeId).some((level) => known.has(level));
}

/** Says for any place which group it is in. The most exact entry wins. */
export function groupFinder<Group extends PlaceGroup>(
  groups: readonly Group[],
): (placeId: string) => Group | undefined {
  const byEntry = new Map(
    groups.flatMap((group) => group.places.map((entry) => [entry, group])),
  );
  return (placeId) => {
    const level = levelsOf(placeId).find((one) => byEntry.has(one));
    return level === undefined ? undefined : byEntry.get(level);
  };
}

/** Every single place an entry stands for. Room to stand stays one entry. */
export function placesBehind(
  { parts }: HallPlan,
  entries: Iterable<string>,
): readonly string[] {
  const wanted = new Set(entries);
  return parts.flatMap((part) =>
    part.kind === 'standing'
      ? wanted.has(part.id)
        ? [part.id]
        : []
      : placesIn(part)
          .filter(({ id }) => levelsOf(id).some((level) => wanted.has(level)))
          .map(({ id }) => id),
  );
}

/**
 * Puts places into a group and takes them out of every other one. Without a group, they
 * are in none. What is left is written as short as it goes: a whole row is one entry.
 */
export function moveToGroup<Group extends PlaceGroup>(
  plan: HallPlan,
  groups: readonly Group[],
  groupId: string | undefined,
  entries: Iterable<string>,
): readonly Group[] {
  const moved = new Set(placesBehind(plan, entries));
  const find = groupFinder(groups);
  const groupOf = (id: string) => (moved.has(id) ? groupId : find(id)?.id);
  const placesOfGroup = new Map<string, string[]>();
  const put = (group: string | undefined, entry: string) => {
    if (group === undefined) return;
    placesOfGroup.set(group, [...(placesOfGroup.get(group) ?? []), entry]);
  };

  for (const part of plan.parts) {
    if (part.kind === 'standing') {
      put(groupOf(part.id), part.id);
      continue;
    }
    const places = placesIn(part);
    const whole = shared(places.map(({ id }) => groupOf(id)));
    if (whole) {
      put(whole.group, part.id);
      continue;
    }
    for (const row of new Set(places.map((place) => place.row))) {
      const inRow = places.filter((place) => place.row === row);
      const all =
        row === undefined
          ? undefined
          : shared(inRow.map(({ id }) => groupOf(id)));
      if (all) put(all.group, `${part.id}/${row}`);
      else for (const { id } of inRow) put(groupOf(id), id);
    }
  }
  return groups.map((group) => ({
    ...group,
    places: placesOfGroup.get(group.id) ?? [],
  }));
}

/** The one group all of them are in, which may be none. */
function shared(
  groups: readonly (string | undefined)[],
): { readonly group: string | undefined } | undefined {
  const [group] = groups;
  return groups.length && groups.every((one) => one === group)
    ? { group }
    : undefined;
}
