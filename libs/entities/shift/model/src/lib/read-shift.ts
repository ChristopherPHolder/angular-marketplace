import type { Shift } from './shift';
import { SHIFT_STATUSES, SHIFT_TEAM_OPTIONS } from './shift-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Shift>(
  {
    id: text,
    status: oneOf(SHIFT_STATUSES),
    work: text,
    team: oneOf(SHIFT_TEAM_OPTIONS),
    startsAt: moment,
    endsAt: moment,
    breakMinutes: number,
  },
  {
    userId: text,
    userName: text,
    storeId: text,
    storeName: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readShift(value: unknown): Shift | undefined {
  return read(value);
}
