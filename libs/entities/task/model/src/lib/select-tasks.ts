import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Task } from './task';

/** From the start, unless asked otherwise. */
export const STANDARD_TASK_SORT = 'dueAt';

/** The words one is found by. */
export function taskWords(task: Task): string {
  return [task.title, task.note, task.aboutName, task.assigneeName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectTasks(
  tasks: readonly Task[],
  {
    text = '',
    sort = STANDARD_TASK_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Task> {
  const { items, total } = searchWithin(
    tasks,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: taskWords, values: (task) => ({ ...task }), pageSize },
  );
  return { items, total, page, pageSize };
}
