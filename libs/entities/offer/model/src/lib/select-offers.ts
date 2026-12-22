import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Offer } from './offer';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_OFFER_SORT = '-madeAt';

/** The words one is found by. */
export function offerWords(offer: Offer): string {
  return [offer.listingName, offer.buyerName, offer.message]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectOffers(
  offers: readonly Offer[],
  {
    text = '',
    sort = STANDARD_OFFER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Offer> {
  const { items, total } = searchWithin(
    offers,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: offerWords, values: (offer) => ({ ...offer }), pageSize },
  );
  return { items, total, page, pageSize };
}
