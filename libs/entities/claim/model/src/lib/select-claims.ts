import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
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
 * Answers a request from a list that is already here: words, exact filters,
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
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: claimWords, values: (claim) => ({ ...claim }), pageSize },
  );
  return { items, total, page, pageSize };
}
