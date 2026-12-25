import { pagesOf } from '@marketplace/core/kinds/feature';
import { FunnelsStore } from '@marketplace/analytics/funnels/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Step by step to a sale. */
export const routes = pagesOf(
  {
    domain: 'analytics/funnels',
    access: 'permission',
    isAlwaysOn: true,
    store: FunnelsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'funnels',
      title: 'Funnels',
      intro: 'The ways through your market.',
      columns: [
        { name: 'funnel', label: 'Funnel', type: 'text' },
        { name: 'steps', label: 'Steps', type: 'number' },
        { name: 'getThrough', label: 'Get through', type: 'text' },
        { name: 'changed', label: 'Changed', type: 'date' },
      ],
    },
    {
      page: 'detail',
      name: 'funnel',
      title: 'Funnel',
    },
  ],
);
