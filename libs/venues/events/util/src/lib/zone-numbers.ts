import { chartColor } from '@marketplace/core/charts/util';
import type {
  PriceZone,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import {
  HallPlan,
  groupFinder,
  placesOf,
} from '@marketplace/toolkit/hall-plan';

export interface ZoneNumbers {
  readonly zone: PriceZone;
  readonly places: number;
  /** Free for everybody: not sold, held or in somebody's basket. */
  readonly left: number;
  /** When every place in it is sold at the full price. */
  readonly full: number;
}

type Selling = Pick<VenueEvent, 'zones'> &
  Partial<Pick<VenueEvent, 'unavailable' | 'left'>>;

/** How many places each price has, and how many of them are left. */
export function zoneNumbers(
  plan: HallPlan,
  { zones, unavailable = [], left }: Selling,
): readonly ZoneNumbers[] {
  const zoneOf = groupFinder(zones);
  const gone = new Set(unavailable);
  const counts = new Map(zones.map(({ id }) => [id, { places: 0, left: 0 }]));
  const add = (id: string, places: number, free: number) => {
    const count = counts.get(zoneOf(id)?.id ?? '');
    if (!count) return;
    count.places += places;
    count.left += free;
  };
  for (const { id, mark } of placesOf(plan)) {
    if (mark !== 'blocked') add(id, 1, gone.has(id) ? 0 : 1);
  }
  for (const part of plan.parts) {
    if (part.kind !== 'standing') continue;
    const free = left?.find(({ partId }) => partId === part.id)?.places;
    add(part.id, part.capacity, free ?? part.capacity);
  }
  return zones.map((zone) => {
    const { places, left } = counts.get(zone.id) ?? { places: 0, left: 0 };
    return { zone, places, left, full: places * zone.price.amount };
  });
}

/** Places nobody can buy, because they have no price. Blocked ones never do. */
export function placesWithoutPrice(
  plan: HallPlan,
  { zones }: Pick<VenueEvent, 'zones'>,
): number {
  const zoneOf = groupFinder(zones);
  const seats = placesOf(plan).filter(
    ({ id, mark }) => mark !== 'blocked' && !zoneOf(id),
  ).length;
  return plan.parts.reduce(
    (sum, part) =>
      part.kind === 'standing' && !zoneOf(part.id) ? sum + part.capacity : sum,
    seats,
  );
}

/** Its number in the colors of the market. Anything else is a color of its own. */
export function zoneColor({ color }: Pick<PriceZone, 'color'>): string {
  const number = Number(color);
  return Number.isInteger(number) && number > 0
    ? chartColor(number - 1)
    : color;
}
