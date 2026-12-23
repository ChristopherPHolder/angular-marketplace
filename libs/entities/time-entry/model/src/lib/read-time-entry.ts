import type { TimeEntry } from './time-entry';
import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
} from './time-entry-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<TimeEntry>(
  {
    id: text,
    status: oneOf(TIME_ENTRY_STATUSES),
    work: text,
    userId: text,
    userName: text,
    startedAt: moment,
    breakMinutes: number,
    source: oneOf(TIME_ENTRY_SOURCE_OPTIONS),
  },
  {
    endedAt: moment,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readTimeEntry(value: unknown): TimeEntry | undefined {
  return read(value);
}
