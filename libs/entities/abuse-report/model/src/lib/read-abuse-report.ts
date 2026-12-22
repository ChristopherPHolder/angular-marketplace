import type { AbuseReport } from './abuse-report';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
} from './abuse-report-options';
import { moment, object, oneOf, text } from './readers';

const read = object<AbuseReport>(
  {
    id: text,
    status: oneOf(ABUSE_REPORT_STATUSES),
    subjectText: text,
    subject: oneOf(ABUSE_REPORT_SUBJECT_OPTIONS),
    reason: oneOf(ABUSE_REPORT_REASON_OPTIONS),
    description: text,
    reportedById: text,
    reportedByName: text,
    priority: oneOf(ABUSE_REPORT_PRIORITY_OPTIONS),
    reportedAt: moment,
  },
  {
    listingId: text,
    listingName: text,
    reportedUserId: text,
    reportedUserName: text,
    handledById: text,
    handledByName: text,
    decision: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readAbuseReport(value: unknown): AbuseReport | undefined {
  return read(value);
}
