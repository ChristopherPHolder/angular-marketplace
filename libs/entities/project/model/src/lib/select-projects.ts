import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Project } from './project';

/** From the start, unless asked otherwise. */
export const STANDARD_PROJECT_SORT = 'dueAt';

/** The words one is found by. */
export function projectWords(project: Project): string {
  return [project.name, project.summary, project.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectProjects(
  projects: readonly Project[],
  {
    text = '',
    sort = STANDARD_PROJECT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Project> {
  const { items, total } = searchWithin(
    projects,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: projectWords, values: (project) => ({ ...project }), pageSize },
  );
  return { items, total, page, pageSize };
}
