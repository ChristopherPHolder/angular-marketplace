import type { Price } from './price';
import { PRICE_PER_OPTIONS } from './price-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<Price>(
  {
    id: text,
    amount: money,
    per: oneOf(PRICE_PER_OPTIONS),
    note: text,
    taxIncluded: flag,
    negotiable: flag,
  },
  {
    before: money,
    onRequest: flag,
    taxRate: number,
    validUntil: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPrice(value: unknown): Price | undefined {
  return read(value);
}
