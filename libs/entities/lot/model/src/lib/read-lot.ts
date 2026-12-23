import type { Lot } from './lot';
import { LOT_STATUSES } from './lot-options';
import { moment, money, number, object, oneOf, picture, text } from './readers';

const read = object<Lot>(
  {
    id: text,
    status: oneOf(LOT_STATUSES),
    number: number,
    title: text,
    description: text,
    saleId: text,
    saleName: text,
    estimate: money,
    startingPrice: money,
    bids: number,
    closesAt: moment,
  },
  {
    picture: picture,
    listingId: text,
    listingName: text,
    reserve: money,
    highest: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readLot(value: unknown): Lot | undefined {
  return read(value);
}
