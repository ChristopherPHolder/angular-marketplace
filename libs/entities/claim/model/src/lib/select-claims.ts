import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Claim } from './claim';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_CLAIM_SORT = '-openedAt';

/** The words one is found by. */
export function claimWords(claim: Claim): string {
  return [claim.subject, claim.description, claim.orderName, claim.openedByName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectClaims(
  claims: readonly Claim[],
  {
    text = '',
    sort = STANDARD_CLAIM_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Claim> {
  const { items, total } = searchWithin(
    claims,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: claimWords, values: (claim) => ({ ...claim }), pageSize },
  );
  return { items, total, page, pageSize };
}
