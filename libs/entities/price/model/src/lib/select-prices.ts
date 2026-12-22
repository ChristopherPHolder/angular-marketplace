import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Price } from './price';

/** From the start, unless asked otherwise. */
export const STANDARD_PRICE_SORT = 'amount';

/** The words one is found by. */
export function priceWords(price: Price): string {
  return [price.note].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPrices(
  prices: readonly Price[],
  {
    text = '',
    sort = STANDARD_PRICE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Price> {
  const { items, total } = searchWithin(
    prices,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: priceWords, values: (price) => ({ ...price }), pageSize },
  );
  return { items, total, page, pageSize };
}
