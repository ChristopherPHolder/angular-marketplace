import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Till } from './till';

/** From the start, unless asked otherwise. */
export const STANDARD_TILL_SORT = 'name';

/** The words one is found by. */
export function tillWords(till: Till): string {
  return [till.name, till.storeName, till.userName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectTills(
  tills: readonly Till[],
  {
    text = '',
    sort = STANDARD_TILL_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Till> {
  const { items, total } = searchWithin(
    tills,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: tillWords, values: (till) => ({ ...till }), pageSize },
  );
  return { items, total, page, pageSize };
}
