import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { RateCard } from './rate-card';

/** From the start, unless asked otherwise. */
export const STANDARD_RATE_CARD_SORT = 'name';

/** The words one is found by. */
export function rateCardWords(rateCard: RateCard): string {
  return [rateCard.name, rateCard.carrierName, rateCard.service]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRateCards(
  rateCards: readonly RateCard[],
  {
    text = '',
    sort = STANDARD_RATE_CARD_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<RateCard> {
  const { items, total } = searchWithin(
    rateCards,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: rateCardWords, values: (rateCard) => ({ ...rateCard }), pageSize },
  );
  return { items, total, page, pageSize };
}
