import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Job } from './job';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_JOB_SORT = '-publishedAt';

/** The words one is found by. */
export function jobWords(job: Job): string {
  return [job.title, job.city, job.summary, ...job.skills]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectJobs(
  jobs: readonly Job[],
  {
    text = '',
    sort = STANDARD_JOB_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Job> {
  const { items, total } = searchWithin(
    jobs,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: jobWords, values: (job) => ({ ...job }), pageSize },
  );
  return { items, total, page, pageSize };
}
