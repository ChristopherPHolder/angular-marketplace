import type { Report } from './report';
import type { ReportStatus } from './report-options';

/** What to call one, in a list or a page title. */
export function reportTitle(report: Report): string {
  return report.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ReportStatus, readonly ReportStatus[]>> = {
  draft: ['published', 'archived'],
  published: ['archived'],
  archived: [],
};

const OPEN: readonly ReportStatus[] = ['draft'];

export function nextReportStatuses({
  status,
}: Pick<Report, 'status'>): readonly ReportStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canReportBecome(
  { status }: Pick<Report, 'status'>,
  next: ReportStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isReportOpen({ status }: Pick<Report, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function reportProblem({
  status,
  summary,
}: Pick<Report, 'status' | 'summary'>): string | undefined {
  return status === 'published' && !summary
    ? 'Say what it shows first'
    : undefined;
}
