import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Lot } from './lot';

/** From the start, unless asked otherwise. */
export const STANDARD_LOT_SORT = 'number';

/** The words one is found by. */
export function lotWords(lot: Lot): string {
  return [lot.title, lot.description, lot.saleName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectLots(
  lots: readonly Lot[],
  {
    text = '',
    sort = STANDARD_LOT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Lot> {
  const { items, total } = searchWithin(
    lots,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: lotWords, values: (lot) => ({ ...lot }), pageSize },
  );
  return { items, total, page, pageSize };
}
