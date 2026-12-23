import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Experiment } from './experiment';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_EXPERIMENT_SORT = '-startedAt';

/** The words one is found by. */
export function experimentWords(experiment: Experiment): string {
  return [experiment.name, experiment.hypothesis, experiment.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectExperiments(
  experiments: readonly Experiment[],
  {
    text = '',
    sort = STANDARD_EXPERIMENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Experiment> {
  const { items, total } = searchWithin(
    experiments,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: experimentWords,
      values: (experiment) => ({ ...experiment }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
