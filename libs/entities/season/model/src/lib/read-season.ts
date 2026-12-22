import type { Season } from './season';
import { SEASON_STATUSES } from './season-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const read = object<Season>(
  {
    id: text,
    status: oneOf(SEASON_STATUSES),
    name: text,
    venueId: text,
    venueName: text,
    eventIds: listOf(text),
    discount: number,
    sold: number,
    startsAt: moment,
    endsAt: moment,
  },
  {
    description: text,
    atMost: number,
    keepSeatUntil: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSeason(value: unknown): Season | undefined {
  return read(value);
}
