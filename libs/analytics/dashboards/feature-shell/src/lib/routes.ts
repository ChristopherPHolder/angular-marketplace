import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DashboardsStore } from '@marketplace/analytics/dashboards/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Numbers on one page. */
export const routes = pagesOf(
  {
    domain: 'analytics/dashboards',
    access: 'permission',
    isAlwaysOn: true,
    store: DashboardsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'own-list',
      name: 'dashboards',
      title: 'Dashboards',
      intro: 'The numbers you want to see together.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'numbers', label: 'Numbers', type: 'number' },
        { name: 'shared', label: 'Shared with', type: 'text' },
        { name: 'changed', label: 'Changed', type: 'date' },
      ],
    },
    {
      page: 'detail',
      name: 'dashboard',
      title: 'Dashboard',
    },
    {
      page: 'settings',
      name: 'dashboard-editor',
      title: 'Dashboard editor',
      intro: 'Up to twelve numbers. Fewer are read more often.',
      submit: 'Save the dashboard',
      done: 'Saved.',
      steps: [
        {
          name: 'Dashboard',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'numbers',
                label: 'Numbers',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Sales',
                  'Visitors',
                  'New sellers',
                  'Open claims',
                  'Answer time',
                ]),
              },
              {
                name: 'compare',
                label: 'Compare with',
                type: 'choice',
                options: toOptions(['The time before', 'Last year', 'Nothing']),
              },
            ],
          },
        },
        {
          name: 'Share',
          schema: {
            fields: [
              {
                name: 'share',
                label: 'Share with',
                type: 'choice',
                options: toOptions(['Only me', 'The team', 'Everyone']),
              },
            ],
          },
        },
      ],
    },
  ],
);
