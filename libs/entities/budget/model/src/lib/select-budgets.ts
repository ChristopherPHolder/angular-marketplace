import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Budget } from './budget';

/** From the start, unless asked otherwise. */
export const STANDARD_BUDGET_SORT = 'title';

/** The words one is found by. */
export function budgetWords(budget: Budget): string {
  return [budget.title, budget.team, budget.companyName, budget.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectBudgets(
  budgets: readonly Budget[],
  {
    text = '',
    sort = STANDARD_BUDGET_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Budget> {
  const { items, total } = searchWithin(
    budgets,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: budgetWords, values: (budget) => ({ ...budget }), pageSize },
  );
  return { items, total, page, pageSize };
}
