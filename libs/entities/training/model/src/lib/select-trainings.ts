import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Training } from './training';

/** From the start, unless asked otherwise. */
export const STANDARD_TRAINING_SORT = 'dueAt';

/** The words one is found by. */
export function trainingWords(training: Training): string {
  return [training.title, training.userName, training.trainer]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectTrainings(
  trainings: readonly Training[],
  {
    text = '',
    sort = STANDARD_TRAINING_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Training> {
  const { items, total } = searchWithin(
    trainings,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: trainingWords, values: (training) => ({ ...training }), pageSize },
  );
  return { items, total, page, pageSize };
}
