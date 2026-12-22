import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Seller } from './seller';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_SELLER_SORT = '-rating';

/** The words one is found by. */
export function sellerWords(seller: Seller): string {
  return [seller.name, seller.about, seller.city, ...seller.specialties]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSellers(
  sellers: readonly Seller[],
  {
    text = '',
    sort = STANDARD_SELLER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Seller> {
  const { items, total } = searchWithin(
    sellers,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: sellerWords, values: (seller) => ({ ...seller }), pageSize },
  );
  return { items, total, page, pageSize };
}
