import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { AbuseReport } from './abuse-report';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_ABUSE_REPORT_SORT = '-reportedAt';

/** The words one is found by. */
export function abuseReportWords(abuseReport: AbuseReport): string {
  return [
    abuseReport.subjectText,
    abuseReport.description,
    abuseReport.reportedByName,
    abuseReport.decision,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectAbuseReports(
  abuseReports: readonly AbuseReport[],
  {
    text = '',
    sort = STANDARD_ABUSE_REPORT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<AbuseReport> {
  const { items, total } = searchWithin(
    abuseReports,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: abuseReportWords,
      values: (abuseReport) => ({ ...abuseReport }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
