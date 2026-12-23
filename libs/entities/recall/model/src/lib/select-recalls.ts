import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Recall } from './recall';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_RECALL_SORT = '-startedAt';

/** The words one is found by. */
export function recallWords(recall: Recall): string {
  return [recall.title, recall.number, recall.itemName, recall.reason]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectRecalls(
  recalls: readonly Recall[],
  {
    text = '',
    sort = STANDARD_RECALL_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Recall> {
  const { items, total } = searchWithin(
    recalls,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: recallWords, values: (recall) => ({ ...recall }), pageSize },
  );
  return { items, total, page, pageSize };
}
