import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Bid } from './bid';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_BID_SORT = '-placedAt';

/** The words one is found by. */
export function bidWords(bid: Bid): string {
  return [bid.listingName, bid.bidderName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBids(
  bids: readonly Bid[],
  {
    text = '',
    sort = STANDARD_BID_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Bid> {
  const { items, total } = searchWithin(
    bids,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: bidWords, values: (bid) => ({ ...bid }), pageSize },
  );
  return { items, total, page, pageSize };
}
