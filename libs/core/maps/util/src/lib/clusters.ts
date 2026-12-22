import { MapPlace } from './places';
import { MapView, Offset, offsetOf } from './view';

/** Places too close together to show apart. Often just one. */
export interface MapCluster {
  /** Stays the same while its first place does. */
  readonly id: string;
  readonly offset: Offset;
  readonly places: readonly MapPlace[];
}

/**
 * Joins markers that would cover each other. Only looks at neighbors on a
 * grid, so thousands of places are fine.
 */
export function clusterPlaces(
  places: readonly MapPlace[],
  view: MapView,
  distance = 44,
): MapCluster[] {
  const cells = new Map<string, Group[]>();
  const groups: Group[] = [];
  for (const place of places) {
    const offset = offsetOf(place.coordinates, view);
    const column = Math.floor(offset.x / distance);
    const row = Math.floor(offset.y / distance);
    const near = [-1, 0, 1]
      .flatMap((x) => [-1, 0, 1].map((y) => `${column + x}:${row + y}`))
      .flatMap((cell) => cells.get(cell) ?? [])
      .find(({ start }) => isNear(start, offset, distance));
    if (near) {
      near.members.push({ place, offset });
      continue;
    }
    const group = { start: offset, members: [{ place, offset }] };
    groups.push(group);
    const cell = `${column}:${row}`;
    cells.set(cell, [...(cells.get(cell) ?? []), group]);
  }
  return groups.map(toCluster);
}

interface Group {
  readonly start: Offset;
  readonly members: { place: MapPlace; offset: Offset }[];
}

function isNear(one: Offset, other: Offset, distance: number): boolean {
  return Math.hypot(one.x - other.x, one.y - other.y) < distance;
}

/** In the middle of its places, not where the first one happens to be. */
function toCluster({ members }: Group): MapCluster {
  const average = (axis: 'x' | 'y') =>
    members.reduce((sum, { offset }) => sum + offset[axis], 0) / members.length;
  return {
    id: members[0].place.id,
    offset: { x: average('x'), y: average('y') },
    places: members.map(({ place }) => place),
  };
}
