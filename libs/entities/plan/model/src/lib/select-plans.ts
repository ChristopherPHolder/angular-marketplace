import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Plan } from './plan';

/** From the start, unless asked otherwise. */
export const STANDARD_PLAN_SORT = 'name';

/** The words one is found by. */
export function planWords(chosenPlan: Plan): string {
  return [chosenPlan.name, chosenPlan.summary].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectPlans(
  plans: readonly Plan[],
  {
    text = '',
    sort = STANDARD_PLAN_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Plan> {
  const { items, total } = searchWithin(
    plans,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: planWords, values: (chosenPlan) => ({ ...chosenPlan }), pageSize },
  );
  return { items, total, page, pageSize };
}
