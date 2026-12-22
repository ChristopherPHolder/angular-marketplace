import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Promotion } from './promotion';

/** From the start, unless asked otherwise. */
export const STANDARD_PROMOTION_SORT = 'endsAt';

/** The words one is found by. */
export function promotionWords(promotion: Promotion): string {
  return [promotion.name, promotion.code, promotion.terms]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPromotions(
  promotions: readonly Promotion[],
  {
    text = '',
    sort = STANDARD_PROMOTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Promotion> {
  const { items, total } = searchWithin(
    promotions,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: promotionWords,
      values: (promotion) => ({ ...promotion }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
