import type { AbuseReport } from './abuse-report';
import { ABUSE_REPORT_KIND } from './abuse-report-kind';

const URGENCY: Readonly<Record<AbuseReport['priority'], number>> = {
  high: 0,
  normal: 1,
  low: 2,
};

/** The queue: what is still open, urgent first, and the oldest of those first. */
export function mostUrgentReports(
  reports: readonly AbuseReport[],
): readonly AbuseReport[] {
  return reports
    .filter(ABUSE_REPORT_KIND.isOpen)
    .sort(
      (one, other) =>
        URGENCY[one.priority] - URGENCY[other.priority] ||
        one.reportedAt.localeCompare(other.reportedAt),
    );
}
