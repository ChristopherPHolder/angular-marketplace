import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { WorkflowRun } from './workflow-run';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_WORKFLOW_RUN_SORT = '-startedAt';

/** The words one is found by. */
export function workflowRunWords(workflowRun: WorkflowRun): string {
  return [
    workflowRun.number,
    workflowRun.workflowName,
    workflowRun.aboutName,
    workflowRun.startedBy,
    workflowRun.problem,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectWorkflowRuns(
  workflowRuns: readonly WorkflowRun[],
  {
    text = '',
    sort = STANDARD_WORKFLOW_RUN_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<WorkflowRun> {
  const { items, total } = searchWithin(
    workflowRuns,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: workflowRunWords,
      values: (workflowRun) => ({ ...workflowRun }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
