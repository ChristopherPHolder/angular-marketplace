import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Absence } from './absence';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_ABSENCE_SORT = '-from';

/** The words one is found by. */
export function absenceWords(absence: Absence): string {
  return [absence.summary, absence.userName, absence.note]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectAbsences(
  absences: readonly Absence[],
  {
    text = '',
    sort = STANDARD_ABSENCE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Absence> {
  const { items, total } = searchWithin(
    absences,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: absenceWords, values: (absence) => ({ ...absence }), pageSize },
  );
  return { items, total, page, pageSize };
}
