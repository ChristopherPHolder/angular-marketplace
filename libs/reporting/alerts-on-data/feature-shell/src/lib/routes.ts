import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Warnings when a figure moves. */
export const routes = pagesOf(
  {
    domain: 'reporting/alerts-on-data',
    access: 'permission',
    store: AlertsOnDataStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'data-alerts',
      title: 'Data alerts',
      intro: 'Figures that are watched.',
    },
    {
      page: 'detail',
      name: 'data-alert',
      title: 'Data alert',
    },
    {
      page: 'settings',
      name: 'watch-a-figure',
      title: 'Watch a figure',
      intro: 'No more checking by hand.',
      submit: 'Start watching',
      done: 'We warn you when the figure crosses your limit.',
      steps: [
        {
          name: 'Watch',
          schema: {
            fields: [
              { name: 'figureName', label: 'Figure name', type: 'text' },
              {
                name: 'warnWhen',
                label: 'Warn when it',
                type: 'choice',
                options: toOptions([
                  'Rises above',
                  'Falls below',
                  'Changes by percent',
                ]),
              },
              {
                name: 'limit',
                label: 'Limit',
                type: 'number',
                min: 0,
                max: 1000000000,
              },
            ],
          },
        },
        {
          name: 'Notify',
          schema: {
            fields: [
              {
                name: 'how',
                label: 'How',
                type: 'choice',
                options: toOptions(['E-mail', 'In the app', 'Both']),
              },
              {
                name: 'onlyWorkdays',
                label: 'Only on workdays',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'alert-activity',
      title: 'Alert activity',
      intro: 'What fired, how often and what was noise.',
    },
    {
      page: 'ask',
      name: 'tune-a-threshold',
      title: 'Tune a threshold',
      intro: 'An alert that always fires is ignored.',
      submit: 'Tune it',
      done: 'The new limit applies from the next check.',
      steps: [
        {
          name: 'Alert',
          schema: {
            fields: [
              {
                name: 'alertName',
                label: 'Alert name',
                type: 'text',
                required: true,
              },
              {
                name: 'newLimit',
                label: 'New limit',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000000,
              },
              {
                name: 'stayQuietHours',
                label: 'Stay quiet for hours after firing',
                type: 'number',
                min: 0,
                max: 168,
              },
            ],
          },
        },
      ],
    },
  ],
);
