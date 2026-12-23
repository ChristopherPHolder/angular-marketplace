import type { Repair } from './repair';
import { REPAIR_STATUSES } from './repair-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<Repair>(
  {
    id: text,
    status: oneOf(REPAIR_STATUSES),
    fault: text,
    userId: text,
    userName: text,
    warranty: flag,
    minutesWorked: number,
    receivedAt: moment,
    promisedAt: moment,
  },
  {
    itemId: text,
    itemName: text,
    diagnosis: text,
    estimate: money,
    cost: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRepair(value: unknown): Repair | undefined {
  return read(value);
}
