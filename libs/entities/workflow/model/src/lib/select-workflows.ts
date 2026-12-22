import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Workflow } from './workflow';

/** From the start, unless asked otherwise. */
export const STANDARD_WORKFLOW_SORT = 'name';

/** The words one is found by. */
export function workflowWords(workflow: Workflow): string {
  return [workflow.name, workflow.purpose, workflow.trigger, workflow.ownerName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectWorkflows(
  workflows: readonly Workflow[],
  {
    text = '',
    sort = STANDARD_WORKFLOW_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Workflow> {
  const { items, total } = searchWithin(
    workflows,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: workflowWords, values: (workflow) => ({ ...workflow }), pageSize },
  );
  return { items, total, page, pageSize };
}
