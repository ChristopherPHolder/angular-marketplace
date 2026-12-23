import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Repair } from './repair';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_REPAIR_SORT = '-receivedAt';

/** The words one is found by. */
export function repairWords(repair: Repair): string {
  return [repair.fault, repair.userName, repair.itemName, repair.diagnosis]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRepairs(
  repairs: readonly Repair[],
  {
    text = '',
    sort = STANDARD_REPAIR_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Repair> {
  const { items, total } = searchWithin(
    repairs,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: repairWords, values: (repair) => ({ ...repair }), pageSize },
  );
  return { items, total, page, pageSize };
}
