import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { TimeEntry } from './time-entry';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_TIME_ENTRY_SORT = '-startedAt';

/** The words one is found by. */
export function timeEntryWords(timeEntry: TimeEntry): string {
  return [timeEntry.work, timeEntry.userName, timeEntry.note]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectTimeEntries(
  timeEntries: readonly TimeEntry[],
  {
    text = '',
    sort = STANDARD_TIME_ENTRY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<TimeEntry> {
  const { items, total } = searchWithin(
    timeEntries,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: timeEntryWords,
      values: (timeEntry) => ({ ...timeEntry }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
