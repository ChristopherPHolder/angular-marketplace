import type { Promotion } from './promotion';
import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
} from './promotion-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Promotion>(
  {
    id: text,
    status: oneOf(PROMOTION_STATUSES),
    name: text,
    kind: oneOf(PROMOTION_KIND_OPTIONS),
    used: number,
    startsAt: moment,
    endsAt: moment,
  },
  {
    sellerId: text,
    sellerName: text,
    code: text,
    percentage: number,
    amount: money,
    minimum: money,
    terms: text,
    limit: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPromotion(value: unknown): Promotion | undefined {
  return read(value);
}
