import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { JobApplication } from './job-application';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_JOB_APPLICATION_SORT = '-appliedAt';

/** The words one is found by. */
export function jobApplicationWords(jobApplication: JobApplication): string {
  return [jobApplication.name, jobApplication.jobName, jobApplication.city]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectJobApplications(
  jobApplications: readonly JobApplication[],
  {
    text = '',
    sort = STANDARD_JOB_APPLICATION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<JobApplication> {
  const { items, total } = searchWithin(
    jobApplications,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: jobApplicationWords,
      values: (jobApplication) => ({ ...jobApplication }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
