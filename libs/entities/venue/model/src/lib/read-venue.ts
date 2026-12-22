import type { Venue } from './venue';
import { VENUE_KIND_OPTIONS, VENUE_STATUSES } from './venue-options';
import {
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';
import { readHallPlan } from '@marketplace/toolkit/hall-plan';

const read = object<Venue>(
  {
    id: text,
    status: oneOf(VENUE_STATUSES),
    name: text,
    kind: oneOf(VENUE_KIND_OPTIONS),
    city: text,
    plan: readHallPlan,
    rooms: listOf(text),
    access: listOf(text),
    capacity: number,
    updatedAt: moment,
  },
  {
    addressId: text,
    addressName: text,
    picture: picture,
    description: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readVenue(value: unknown): Venue | undefined {
  return read(value);
}
