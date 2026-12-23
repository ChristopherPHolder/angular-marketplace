import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Subscription } from './subscription';

/** From the start, unless asked otherwise. */
export const STANDARD_SUBSCRIPTION_SORT = 'nextAt';

/** The words one is found by. */
export function subscriptionWords(subscription: Subscription): string {
  return [subscription.planName, subscription.userName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectSubscriptions(
  subscriptions: readonly Subscription[],
  {
    text = '',
    sort = STANDARD_SUBSCRIPTION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Subscription> {
  const { items, total } = searchWithin(
    subscriptions,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: subscriptionWords,
      values: (subscription) => ({ ...subscription }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
