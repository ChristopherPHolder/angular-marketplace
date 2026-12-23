import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
  Task,
  taskTitle,
} from '@marketplace/entities/task/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load tasks, and what is worth knowing about each. */
export const taskData = recordData<Task>({
  loader: TaskLoader,
  repository: TaskRepository,
  label: 'Task',
  failed: 'We couldn’t load the tasks',
  titleOf: taskTitle,
  sort: 'dueAt',
  statuses: TASK_STATUSES,
  choices: {
    status: TASK_STATUSES,
    kind: TASK_KIND_OPTIONS,
    priority: TASK_PRIORITY_OPTIONS,
    aboutKind: TASK_ABOUT_KIND_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'dueAt', label: 'Due', kind: 'date' },
  ],
});
