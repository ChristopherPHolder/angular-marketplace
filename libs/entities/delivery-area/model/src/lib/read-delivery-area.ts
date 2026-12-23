import type { DeliveryArea } from './delivery-area';
import { DELIVERY_AREA_STATUSES } from './delivery-area-options';
import { flag, listOf, money, number, object, oneOf, text } from './readers';

const read = object<DeliveryArea>(
  {
    id: text,
    status: oneOf(DELIVERY_AREA_STATUSES),
    name: text,
    postalCodes: listOf(text),
    fee: money,
    leadDays: number,
    weekdays: listOf(text),
    sameDay: flag,
  },
  {
    freeFrom: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readDeliveryArea(value: unknown): DeliveryArea | undefined {
  return read(value);
}
