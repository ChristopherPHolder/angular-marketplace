import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AlertsStore } from '@marketplace/insights/alerts/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** Being told when a number moves. */
export const routes = pagesOf(
  {
    domain: 'insights/alerts',
    access: 'permission',
    store: AlertsStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'insight-alerts',
      title: 'Insight alerts',
      intro: 'We watch your numbers, so you don’t have to.',
    },
    {
      page: 'settings',
      name: 'create-an-alert',
      title: 'Create an alert',
      intro: 'Tell us which number matters, and when to speak up.',
      submit: 'Watch this',
      done: 'We are watching.',
      steps: [
        {
          name: 'Watch',
          schema: {
            fields: [
              {
                name: 'whichNumber',
                label: 'Which number',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Views',
                  'Sales',
                  'Revenue',
                  'Rating',
                  'Answers in time',
                ]),
              },
              {
                name: 'when',
                label: 'When it',
                type: 'choice',
                required: true,
                options: toOptions(['Falls', 'Rises', 'Does either']),
              },
              {
                name: 'byManyPercent',
                label: 'By how many percent',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Tell me',
          schema: {
            fields: [
              { name: 'byEMail', label: 'By e-mail', type: 'yes-no' },
              { name: 'phone', label: 'On my phone', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
