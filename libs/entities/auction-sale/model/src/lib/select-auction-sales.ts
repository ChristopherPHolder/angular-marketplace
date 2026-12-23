import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { AuctionSale } from './auction-sale';

/** From the start, unless asked otherwise. */
export const STANDARD_AUCTION_SALE_SORT = 'startsAt';

/** The words one is found by. */
export function auctionSaleWords(auctionSale: AuctionSale): string {
  return [auctionSale.name, auctionSale.city, auctionSale.about]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectAuctionSales(
  auctionSales: readonly AuctionSale[],
  {
    text = '',
    sort = STANDARD_AUCTION_SALE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<AuctionSale> {
  const { items, total } = searchWithin(
    auctionSales,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: auctionSaleWords,
      values: (auctionSale) => ({ ...auctionSale }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
