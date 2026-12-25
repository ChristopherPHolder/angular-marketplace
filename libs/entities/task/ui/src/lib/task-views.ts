import { KindViews } from '@marketplace/core/kinds/util';
import { Task, TASK_KIND } from '@marketplace/entities/task/model';
import { TaskHighlight } from './task-highlight/task-highlight';

/** What only tasks have, for the views and pages that all kinds share. */
export const TASK_VIEWS: KindViews<Task> = {
  kind: TASK_KIND,
  highlight: TaskHighlight,
};
