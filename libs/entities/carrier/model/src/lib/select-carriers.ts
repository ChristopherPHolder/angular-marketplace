import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Carrier } from './carrier';

/** From the start, unless asked otherwise. */
export const STANDARD_CARRIER_SORT = 'name';

/** The words one is found by. */
export function carrierWords(carrier: Carrier): string {
  return [carrier.name, carrier.code, carrier.addressName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectCarriers(
  carriers: readonly Carrier[],
  {
    text = '',
    sort = STANDARD_CARRIER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Carrier> {
  const { items, total } = searchWithin(
    carriers,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: carrierWords, values: (carrier) => ({ ...carrier }), pageSize },
  );
  return { items, total, page, pageSize };
}
