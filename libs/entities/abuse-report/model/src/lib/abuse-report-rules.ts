import type { AbuseReport } from './abuse-report';
import type { AbuseReportStatus } from './abuse-report-options';

/** What to call one, in a list or a page title. */
export function abuseReportTitle(abuseReport: AbuseReport): string {
  return abuseReport.subjectText;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<AbuseReportStatus, readonly AbuseReportStatus[]>> =
  {
    open: ['investigating', 'dismissed'],
    investigating: ['action-taken', 'dismissed'],
    'action-taken': [],
    dismissed: ['open'],
  };

const OPEN: readonly AbuseReportStatus[] = ['open', 'investigating'];

export function nextAbuseReportStatuses({
  status,
}: Pick<AbuseReport, 'status'>): readonly AbuseReportStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canAbuseReportBecome(
  { status }: Pick<AbuseReport, 'status'>,
  next: AbuseReportStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isAbuseReportOpen({
  status,
}: Pick<AbuseReport, 'status'>): boolean {
  return OPEN.includes(status);
}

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
    .filter(isAbuseReportOpen)
    .sort(
      (one, other) =>
        URGENCY[one.priority] - URGENCY[other.priority] ||
        one.reportedAt.localeCompare(other.reportedAt),
    );
}
