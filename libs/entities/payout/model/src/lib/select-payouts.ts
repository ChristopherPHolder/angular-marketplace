import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Payout } from './payout';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_PAYOUT_SORT = '-createdAt';

/** The words one is found by. */
export function payoutWords(payout: Payout): string {
  return [payout.reference, payout.sellerName, payout.accountText]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPayouts(
  payouts: readonly Payout[],
  {
    text = '',
    sort = STANDARD_PAYOUT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Payout> {
  const { items, total } = searchWithin(
    payouts,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: payoutWords, values: (payout) => ({ ...payout }), pageSize },
  );
  return { items, total, page, pageSize };
}
