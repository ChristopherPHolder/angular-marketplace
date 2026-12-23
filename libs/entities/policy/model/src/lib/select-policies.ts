import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Policy } from './policy';

/** From the start, unless asked otherwise. */
export const STANDARD_POLICY_SORT = 'title';

/** The words one is found by. */
export function policyWords(policy: Policy): string {
  return [policy.title, policy.summary, policy.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPolicies(
  policies: readonly Policy[],
  {
    text = '',
    sort = STANDARD_POLICY_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Policy> {
  const { items, total } = searchWithin(
    policies,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: policyWords, values: (policy) => ({ ...policy }), pageSize },
  );
  return { items, total, page, pageSize };
}
