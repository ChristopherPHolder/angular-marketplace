import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Store } from './store';

/** From the start, unless asked otherwise. */
export const STANDARD_STORE_SORT = 'name';

/** The words one is found by. */
export function storeWords(shop: Store): string {
  return [shop.name, shop.street, shop.city, ...shop.services]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectStores(
  stores: readonly Store[],
  {
    text = '',
    sort = STANDARD_STORE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Store> {
  const { items, total } = searchWithin(
    stores,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: storeWords, values: (shop) => ({ ...shop }), pageSize },
  );
  return { items, total, page, pageSize };
}
