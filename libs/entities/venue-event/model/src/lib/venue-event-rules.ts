import type { Money } from '@marketplace/toolkit/money';
import { groupFinder } from '@marketplace/toolkit/hall-plan';
import type { PlaceHold, PriceZone, VenueEvent } from './venue-event';

/** What a place costs, by the most exact entry. Nothing is sold where no price is. */
export function zoneAt(
  { zones }: Pick<VenueEvent, 'zones'>,
  placeId: string,
): PriceZone | undefined {
  return groupFinder(zones)(placeId);
}

export function cheapestPrice({
  zones,
}: Pick<VenueEvent, 'zones'>): Money | undefined {
  return zones
    .filter(({ places }) => places.length)
    .map(({ price }) => price)
    .sort((one, other) => one.amount - other.amount)[0];
}

/** Those that still count. What was kept until yesterday is for everybody now. */
export function activeHolds(
  { holds = [] }: Pick<VenueEvent, 'holds'>,
  now: Date,
): readonly PlaceHold[] {
  return holds.filter(
    ({ until }) => until === undefined || Date.parse(until) > now.getTime(),
  );
}

/** Free places, without the ones that are held or in somebody's basket. */
export function placesLeft({
  capacity,
  sold,
}: Pick<VenueEvent, 'capacity' | 'sold'>): number {
  return Math.max(0, capacity - sold);
}

export function isOnSale(
  { status, endsAt }: Pick<VenueEvent, 'status' | 'endsAt'>,
  now: Date,
): boolean {
  return status === 'on-sale' && Date.parse(endsAt) > now.getTime();
}

/** Why it can't be like this, in words for people. */
export function venueEventProblem(event: VenueEvent): string | undefined {
  if (event.endsAt <= event.startsAt) return 'It ends before it starts';
  if (event.doorsAt && event.doorsAt > event.startsAt)
    return 'The doors open after it starts';
  if (event.zones.some(({ price }) => price.amount < 0))
    return 'A price is less than nothing';
  const ids = event.zones.map(({ id }) => id);
  if (new Set(ids).size !== ids.length) return 'Two price groups are the same';
  if (event.status === 'on-sale' && !cheapestPrice(event))
    return 'No place has a price yet';
  return undefined;
}
