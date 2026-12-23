import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { PriceList } from './price-list';

/** From the start, unless asked otherwise. */
export const STANDARD_PRICE_LIST_SORT = 'name';

/** The words one is found by. */
export function priceListWords(priceList: PriceList): string {
  return [priceList.name, priceList.companyName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPriceLists(
  priceLists: readonly PriceList[],
  {
    text = '',
    sort = STANDARD_PRICE_LIST_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<PriceList> {
  const { items, total } = searchWithin(
    priceLists,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: priceListWords,
      values: (priceList) => ({ ...priceList }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
