import type { Quote } from './quote';
import { QUOTE_KIND_OPTIONS, QUOTE_STATUSES } from './quote-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const read = object<Quote>(
  {
    id: text,
    status: oneOf(QUOTE_STATUSES),
    title: text,
    provider: text,
    kind: oneOf(QUOTE_KIND_OPTIONS),
    customerId: text,
    customerName: text,
    total: money,
    includes: listOf(text),
    createdAt: moment,
    validUntil: moment,
  },
  {
    listingId: text,
    listingName: text,
    monthly: money,
    interest: number,
    months: number,
    conditions: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readQuote(value: unknown): Quote | undefined {
  return read(value);
}
