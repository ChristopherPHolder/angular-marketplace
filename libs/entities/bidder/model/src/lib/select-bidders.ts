import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Bidder } from './bidder';

/** From the start, unless asked otherwise. */
export const STANDARD_BIDDER_SORT = 'paddle';

/** The words one is found by. */
export function bidderWords(bidder: Bidder): string {
  return [bidder.paddle, bidder.userName, bidder.saleName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBidders(
  bidders: readonly Bidder[],
  {
    text = '',
    sort = STANDARD_BIDDER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Bidder> {
  const { items, total } = searchWithin(
    bidders,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: bidderWords, values: (bidder) => ({ ...bidder }), pageSize },
  );
  return { items, total, page, pageSize };
}
