import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Goal } from './goal';

/** From the start, unless asked otherwise. */
export const STANDARD_GOAL_SORT = 'dueAt';

/** The words one is found by. */
export function goalWords(goal: Goal): string {
  return [goal.title, goal.measure, goal.ownerName].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectGoals(
  goals: readonly Goal[],
  {
    text = '',
    sort = STANDARD_GOAL_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Goal> {
  const { items, total } = searchWithin(
    goals,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: goalWords, values: (goal) => ({ ...goal }), pageSize },
  );
  return { items, total, page, pageSize };
}
