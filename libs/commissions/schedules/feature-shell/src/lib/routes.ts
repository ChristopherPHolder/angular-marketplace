import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SchedulesStore } from '@marketplace/commissions/schedules/data-access';
import { RATE_CARD_VIEWS } from '@marketplace/entities/rate-card/ui';

/** Rates by category. */
export const routes = pagesOf(
  {
    domain: 'commissions/schedules',
    access: 'permission',
    store: SchedulesStore,
    views: RATE_CARD_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'commission-schedules',
      title: 'Commission schedules',
      intro: 'The rate tables and when each applies.',
    },
    {
      page: 'detail',
      name: 'commission-schedule',
      title: 'Commission schedule',
    },
    {
      page: 'create',
      name: 'create-a-commission-schedule',
      title: 'Create a commission schedule',
      intro: 'Name the table and set its terms.',
      submit: 'Create it',
      done: 'The schedule is saved. Simulate it before it applies.',
    },
    {
      page: 'overview',
      name: 'rate-coverage',
      title: 'Rate coverage',
      intro:
        'Categories that have a rate, and those that fall back to the default.',
    },
    {
      page: 'ask',
      name: 'simulate-a-schedule',
      title: 'Simulate a schedule',
      intro: 'See what a new table would have earned.',
      submit: 'Run the simulation',
      done: 'The simulation runs on last quarter’s sales.',
      steps: [
        {
          name: 'Compare',
          schema: {
            fields: [
              {
                name: 'scheduleName',
                label: 'Schedule name',
                type: 'text',
                required: true,
              },
              {
                name: 'against',
                label: 'Against',
                type: 'choice',
                required: true,
                options: toOptions(['The current rates', 'Another draft']),
              },
            ],
          },
        },
        {
          name: 'Assume',
          schema: {
            fields: [
              {
                name: 'changeSalesVolume',
                label: 'Change in sales volume in percent',
                type: 'number',
                min: -50,
                max: 100,
              },
              {
                name: 'leaveOutNegotiated',
                label: 'Leave out negotiated sellers',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
