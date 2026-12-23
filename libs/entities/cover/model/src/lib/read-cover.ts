import type { Cover } from './cover';
import { COVER_STATUSES } from './cover-options';
import { moment, money, object, oneOf, text } from './readers';

const read = object<Cover>(
  {
    id: text,
    status: oneOf(COVER_STATUSES),
    product: text,
    userId: text,
    userName: text,
    premium: money,
    insured: money,
    excess: money,
    startsAt: moment,
    endsAt: moment,
  },
  {
    listingId: text,
    listingName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCover(value: unknown): Cover | undefined {
  return read(value);
}
