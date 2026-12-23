import type {
  PlaceHold,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import {
  HallPlan,
  capacityIn,
  groupFinder,
  placesBehind,
} from '@marketplace/toolkit/hall-plan';

const DAY = 24 * 60 * 60 * 1000;
/** So long before a hold ends, somebody should ask. */
const DAYS_TO_ASK = 3;

export interface HoldNumbers {
  readonly places: number;
  /** What these places would bring if anybody could buy them. */
  readonly worth: number;
}

export interface HoldRow extends HoldNumbers {
  readonly event: VenueEvent;
  readonly hold: PlaceHold;
  readonly state: HoldState;
}

/** `ended` holds nothing any more: everybody can buy these places. */
export type HoldState = 'open' | 'soon' | 'ended';

export function holdState(
  { until }: Pick<PlaceHold, 'until'>,
  now: Date,
): HoldState {
  if (until === undefined) return 'open';
  const left = Date.parse(until) - now.getTime();
  if (left <= 0) return 'ended';
  return left < DAYS_TO_ASK * DAY ? 'soon' : 'open';
}

export function holdNumbers(
  plan: HallPlan,
  { zones }: Pick<VenueEvent, 'zones'>,
  { places }: Pick<PlaceHold, 'places'>,
): HoldNumbers {
  const zoneOf = groupFinder(zones);
  const room = new Map(plan.parts.map((part) => [part.id, capacityIn(part)]));
  return placesBehind(plan, places).reduce(
    (sum, id) => {
      const count = room.get(id) ?? 1;
      return {
        places: sum.places + count,
        worth: sum.worth + count * (zoneOf(id)?.price.amount ?? 0),
      };
    },
    { places: 0, worth: 0 },
  );
}

/** Every hold of these events, the one that ends first on top. Those without an end come last. */
export function holdRows(
  events: readonly VenueEvent[],
  planOf: (venueId: string) => HallPlan | undefined,
  now: Date,
): readonly HoldRow[] {
  const endOf = ({ hold }: HoldRow) =>
    hold.until === undefined ? Infinity : Date.parse(hold.until);
  return events
    .flatMap((event) =>
      (event.holds ?? []).map((hold): HoldRow => {
        const plan = planOf(event.venueId);
        return {
          event,
          hold,
          state: holdState(hold, now),
          ...(plan
            ? holdNumbers(plan, event, hold)
            : { places: hold.places.length, worth: 0 }),
        };
      }),
    )
    .sort((one, other) => {
      const [first, second] = [endOf(one), endOf(other)];
      return first === second
        ? one.event.startsAt.localeCompare(other.event.startsAt)
        : first - second;
    });
}
