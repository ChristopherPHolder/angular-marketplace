import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Rental } from './rental';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_RENTAL_SORT = '-from';

/** The words one is found by. */
export function rentalWords(rental: Rental): string {
  return [rental.assetName, rental.userName, rental.damage]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRentals(
  rentals: readonly Rental[],
  {
    text = '',
    sort = STANDARD_RENTAL_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Rental> {
  const { items, total } = searchWithin(
    rentals,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: rentalWords, values: (rental) => ({ ...rental }), pageSize },
  );
  return { items, total, page, pageSize };
}
