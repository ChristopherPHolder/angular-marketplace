import { pagesOf } from '@marketplace/core/kinds/feature';
import { TasksStore } from '@marketplace/staff/tasks/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Things somebody has to do. */
export const routes = pagesOf(
  {
    domain: 'staff/tasks',
    access: 'permission',
    store: TasksStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-tasks',
      title: 'My tasks',
      intro: 'What is yours, the most urgent first.',
    },
    {
      page: 'detail',
      name: 'task',
      title: 'Task',
    },
    {
      page: 'create',
      name: 'hand-out-a-task',
      title: 'Hand out a task',
      intro: 'Say what, for whom and by when.',
      submit: 'Hand it out',
      done: 'It is on their list.',
    },
  ],
);
