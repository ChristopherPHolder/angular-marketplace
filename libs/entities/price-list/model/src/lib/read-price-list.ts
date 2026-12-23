import type { PriceList, PriceListEntry } from './price-list';
import { PRICE_LIST_STATUSES } from './price-list-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const readPriceListEntry = object<PriceListEntry>(
  {
    product: text,
    price: money,
    from: number,
  },
  {},
);

const read = object<PriceList>(
  {
    id: text,
    status: oneOf(PRICE_LIST_STATUSES),
    name: text,
    discount: number,
    validFrom: moment,
    entries: listOf(readPriceListEntry),
  },
  {
    companyId: text,
    companyName: text,
    validUntil: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPriceList(value: unknown): PriceList | undefined {
  return read(value);
}
