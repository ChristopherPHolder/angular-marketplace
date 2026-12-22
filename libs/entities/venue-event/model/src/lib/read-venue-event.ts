import type { PlaceHold, PriceZone, RoomLeft, VenueEvent } from './venue-event';
import {
  PLACE_HOLD_REASON_OPTIONS,
  VENUE_EVENT_KIND_OPTIONS,
  VENUE_EVENT_STATUSES,
} from './venue-event-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readPriceZone = object<PriceZone>(
  {
    id: text,
    name: text,
    color: text,
    price: money,
    places: listOf(text),
  },
  {
    reduced: money,
    includes: text,
  },
);

const readPlaceHold = object<PlaceHold>(
  {
    id: text,
    name: text,
    reason: oneOf(PLACE_HOLD_REASON_OPTIONS),
    places: listOf(text),
  },
  {
    until: moment,
    note: text,
  },
);

const readRoomLeft = object<RoomLeft>(
  {
    partId: text,
    places: number,
  },
  {},
);

const read = object<VenueEvent>(
  {
    id: text,
    status: oneOf(VENUE_EVENT_STATUSES),
    title: text,
    kind: oneOf(VENUE_EVENT_KIND_OPTIONS),
    venueId: text,
    venueName: text,
    startsAt: moment,
    endsAt: moment,
    ticketsEach: number,
    resaleLimit: number,
    zones: listOf(readPriceZone),
    unavailable: listOf(text),
    left: listOf(readRoomLeft),
    capacity: number,
    sold: number,
  },
  {
    subtitle: text,
    managerId: text,
    managerName: text,
    picture: picture,
    description: text,
    doorsAt: moment,
    fromAge: number,
    holds: listOf(readPlaceHold),
    inside: number,
    revenue: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readVenueEvent(value: unknown): VenueEvent | undefined {
  return read(value);
}
