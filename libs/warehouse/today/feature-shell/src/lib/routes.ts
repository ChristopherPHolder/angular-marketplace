import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/warehouse/today/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** What the warehouse has to do today. */
export const routes = pagesOf(
  {
    domain: 'warehouse/today',
    access: 'permission',
    store: TodayStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'warehouse-today',
      title: 'Warehouse today',
      intro:
        'What has to be received, picked and sent before the last van leaves.',
    },
  ],
);
