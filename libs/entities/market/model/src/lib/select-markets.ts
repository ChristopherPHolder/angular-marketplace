import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Market } from './market';

/** From the start, unless asked otherwise. */
export const STANDARD_MARKET_SORT = 'name';

/** The words one is found by. */
export function marketWords(market: Market): string {
  return [market.name, market.address, market.clientName, market.country]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectMarkets(
  markets: readonly Market[],
  {
    text = '',
    sort = STANDARD_MARKET_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Market> {
  const { items, total } = searchWithin(
    markets,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: marketWords, values: (market) => ({ ...market }), pageSize },
  );
  return { items, total, page, pageSize };
}
