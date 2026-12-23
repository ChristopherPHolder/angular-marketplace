import type { Report } from './report';
import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
} from './report-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Report>(
  {
    id: text,
    status: oneOf(REPORT_STATUSES),
    title: text,
    topic: oneOf(REPORT_TOPIC_OPTIONS),
    schedule: oneOf(REPORT_SCHEDULE_OPTIONS),
    ownerId: text,
    ownerName: text,
    rows: number,
  },
  {
    summary: text,
    lastRunAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readReport(value: unknown): Report | undefined {
  return read(value);
}
