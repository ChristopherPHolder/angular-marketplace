import type { Absence } from './absence';
import { ABSENCE_KIND_OPTIONS, ABSENCE_STATUSES } from './absence-options';
import { flag, moment, object, oneOf, text } from './readers';

const read = object<Absence>(
  {
    id: text,
    status: oneOf(ABSENCE_STATUSES),
    summary: text,
    userId: text,
    userName: text,
    kind: oneOf(ABSENCE_KIND_OPTIONS),
    from: moment,
    until: moment,
    halfDay: flag,
  },
  {
    standInId: text,
    standInName: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readAbsence(value: unknown): Absence | undefined {
  return read(value);
}
