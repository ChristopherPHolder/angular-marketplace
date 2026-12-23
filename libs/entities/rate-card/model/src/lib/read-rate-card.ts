import type { RateCard } from './rate-card';
import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
} from './rate-card-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<RateCard>(
  {
    id: text,
    status: oneOf(RATE_CARD_STATUSES),
    name: text,
    carrierId: text,
    carrierName: text,
    service: text,
    zone: oneOf(RATE_CARD_ZONE_OPTIONS),
    base: money,
    perKilo: money,
    leadDays: number,
    validFrom: moment,
  },
  {},
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRateCard(value: unknown): RateCard | undefined {
  return read(value);
}
