import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Shift } from './shift';

/** From the start, unless asked otherwise. */
export const STANDARD_SHIFT_SORT = 'startsAt';

/** The words one is found by. */
export function shiftWords(shift: Shift): string {
  return [shift.work, shift.userName, shift.storeName, shift.note]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectShifts(
  shifts: readonly Shift[],
  {
    text = '',
    sort = STANDARD_SHIFT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Shift> {
  const { items, total } = searchWithin(
    shifts,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: shiftWords, values: (shift) => ({ ...shift }), pageSize },
  );
  return { items, total, page, pageSize };
}
