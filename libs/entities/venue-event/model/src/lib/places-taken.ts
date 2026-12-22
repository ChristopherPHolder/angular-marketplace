import {
  HallPlan,
  groupFinder,
  hasPlace,
  placesBehind,
  placesOf,
} from '@marketplace/toolkit/hall-plan';
import type { RoomLeft, VenueEvent } from './venue-event';
import { activeHolds } from './venue-event-rules';

/** What says that somebody has a place: a ticket, or a hold until they have paid. */
export interface PlaceBooking {
  readonly placeId: string;
  readonly status: string;
  readonly reservedUntil?: string;
}

type Selling = Pick<VenueEvent, 'zones' | 'holds'>;

/** Whether nobody else can have this place. A hold counts until it ends. */
export function isPlaceTaken(
  { status, reservedUntil }: PlaceBooking,
  now: Date,
): boolean {
  if (status === 'cancelled') return false;
  return (
    status !== 'reserved' ||
    (reservedUntil !== undefined && Date.parse(reservedUntil) > now.getTime())
  );
}

export interface PlacesTaken {
  /** Seats that are sold, held or in somebody's basket. Not the ones nobody can ever have. */
  readonly unavailable: readonly string[];
  readonly left: readonly RoomLeft[];
  /** How many places have a price. */
  readonly capacity: number;
}

/** @param bookings those of this event, also the ones that no longer count */
export function placesTaken(
  plan: HallPlan,
  event: Selling,
  bookings: readonly PlaceBooking[],
  now: Date,
): PlacesTaken {
  const taken = new Set(
    bookings
      .filter((one) => isPlaceTaken(one, now))
      .map(({ placeId }) => placeId),
  );
  const zoneOf = groupFinder(event.zones);
  const held = activeHolds(event, now).flatMap(({ places }) => places);
  const seats = placesOf(plan).filter(
    ({ id, mark }) => mark !== 'blocked' && zoneOf(id),
  );
  const areas = plan.parts.filter(
    (part) => part.kind === 'standing' && zoneOf(part.id),
  );
  const capacityOfAreas = areas.map((part) => ({
    partId: part.id,
    capacity: part.kind === 'standing' ? part.capacity : 0,
  }));
  return {
    unavailable: [
      ...new Set([
        ...seats.map(({ id }) => id).filter((id) => taken.has(id)),
        ...placesBehind(plan, held),
      ]),
    ],
    left: capacityOfAreas.map(({ partId, capacity }) => ({
      partId,
      places: hasPlace(held, partId)
        ? 0
        : Math.max(0, capacity - standingIn(partId, taken).length),
    })),
    capacity:
      seats.length +
      capacityOfAreas.reduce((sum, { capacity }) => sum + capacity, 0),
  };
}

export interface PlaceChoice {
  /** One for each that was asked for. In a standing area, a free number in it. */
  readonly placeIds: readonly string[];
  /** Asked for, and no longer there. The same area can be in here several times. */
  readonly gone: readonly string[];
}

/**
 * Finds a place for everything somebody asks for, or says that it is gone. Nothing is kept
 * by asking: whoever sells it has to write it down before anybody else is asked.
 *
 * @param wanted seats (`A/8/14`), and an area (`S`) once for each person who stands there
 * @param fromHolds the holds that may be used up, for guests and at the box office
 */
export function choosePlaces(
  plan: HallPlan,
  event: Selling,
  bookings: readonly PlaceBooking[],
  wanted: readonly string[],
  now: Date,
  fromHolds: readonly string[] = [],
): PlaceChoice {
  const taken = new Set(
    bookings
      .filter((one) => isPlaceTaken(one, now))
      .map(({ placeId }) => placeId),
  );
  const held = activeHolds(event, now)
    .filter(({ id }) => !fromHolds.includes(id))
    .flatMap(({ places }) => places);
  const zoneOf = groupFinder(event.zones);
  const seats = new Map(placesOf(plan).map((place) => [place.id, place]));
  const placeIds: string[] = [];
  const gone: string[] = [];
  for (const id of wanted) {
    const area = plan.parts.find(
      (part) => part.id === id && part.kind === 'standing',
    );
    const found =
      !zoneOf(id) || hasPlace(held, id)
        ? undefined
        : area?.kind === 'standing'
          ? freeNumber(area.id, area.capacity, taken)
          : seats.has(id) && seats.get(id)?.mark !== 'blocked' && !taken.has(id)
            ? id
            : undefined;
    if (found === undefined) gone.push(id);
    else {
      placeIds.push(found);
      // The same seat twice in one basket is one seat too many.
      taken.add(found);
    }
  }
  return { placeIds, gone };
}

const standingIn = (partId: string, taken: ReadonlySet<string>) =>
  [...taken].filter((id) => id.startsWith(`${partId}/`));

function freeNumber(
  partId: string,
  capacity: number,
  taken: ReadonlySet<string>,
): string | undefined {
  for (let number = 1; number <= capacity; number++) {
    const id = `${partId}/${number}`;
    if (!taken.has(id)) return id;
  }
  return undefined;
}
