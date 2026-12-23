import type { Rental } from './rental';
import { RENTAL_STATUSES } from './rental-options';
import { moment, money, object, oneOf, text } from './readers';

const read = object<Rental>(
  {
    id: text,
    status: oneOf(RENTAL_STATUSES),
    assetId: text,
    assetName: text,
    userId: text,
    userName: text,
    from: moment,
    until: moment,
    price: money,
    deposit: money,
  },
  {
    returnedAt: moment,
    damage: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRental(value: unknown): Rental | undefined {
  return read(value);
}
