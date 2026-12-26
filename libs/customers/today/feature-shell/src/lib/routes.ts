import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/customers/today/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** What to do for customers today. */
export const routes = pagesOf(
  {
    domain: 'customers/today',
    access: 'permission',
    store: TodayStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'customers-today',
      title: 'Customers today',
      intro: 'Follow-ups that are due, calls to make and who is new.',
    },
  ],
);
