import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Partner } from './partner';

/** From the start, unless asked otherwise. */
export const STANDARD_PARTNER_SORT = 'name';

/** The words one is found by. */
export function partnerWords(partner: Partner): string {
  return [partner.name, partner.city, partner.about].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPartners(
  partners: readonly Partner[],
  {
    text = '',
    sort = STANDARD_PARTNER_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Partner> {
  const { items, total } = searchWithin(
    partners,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: partnerWords, values: (partner) => ({ ...partner }), pageSize },
  );
  return { items, total, page, pageSize };
}
