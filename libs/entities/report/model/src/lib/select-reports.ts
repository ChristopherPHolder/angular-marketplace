import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Report } from './report';

/** From the start, unless asked otherwise. */
export const STANDARD_REPORT_SORT = 'title';

/** The words one is found by. */
export function reportWords(report: Report): string {
  return [report.title, report.summary, report.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectReports(
  reports: readonly Report[],
  {
    text = '',
    sort = STANDARD_REPORT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Report> {
  const { items, total } = searchWithin(
    reports,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: reportWords, values: (report) => ({ ...report }), pageSize },
  );
  return { items, total, page, pageSize };
}
