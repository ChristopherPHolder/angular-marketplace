import type { Carrier } from './carrier';
import { CARRIER_STATUSES } from './carrier-options';
import { flag, listOf, number, object, oneOf, text } from './readers';

const read = object<Carrier>(
  {
    id: text,
    status: oneOf(CARRIER_STATUSES),
    name: text,
    code: text,
    services: listOf(text),
    countries: listOf(text),
    maxWeight: number,
    onTime: number,
    tracking: flag,
  },
  {
    addressId: text,
    addressName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCarrier(value: unknown): Carrier | undefined {
  return read(value);
}
