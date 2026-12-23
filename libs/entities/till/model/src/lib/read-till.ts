import type { Till } from './till';
import { TILL_STATUSES } from './till-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Till>(
  {
    id: text,
    status: oneOf(TILL_STATUSES),
    name: text,
    storeId: text,
    storeName: text,
    float: money,
    expected: money,
    sales: number,
  },
  {
    userId: text,
    userName: text,
    counted: money,
    openedAt: moment,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readTill(value: unknown): Till | undefined {
  return read(value);
}
