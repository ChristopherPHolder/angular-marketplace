import type { Consignment } from './consignment';
import { CONSIGNMENT_STATUSES } from './consignment-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Consignment>(
  {
    id: text,
    status: oneOf(CONSIGNMENT_STATUSES),
    title: text,
    description: text,
    consignorId: text,
    consignorName: text,
    estimate: money,
    commission: number,
    pieces: number,
    receivedAt: moment,
  },
  {
    reserve: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readConsignment(value: unknown): Consignment | undefined {
  return read(value);
}
