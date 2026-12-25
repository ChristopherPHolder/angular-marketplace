import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** When prepaid money counts as revenue. */
export const routes = pagesOf(
  {
    domain: 'recurring/revenue-schedules',
    access: 'permission',
    store: RevenueSchedulesStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'revenue-schedules',
      title: 'Revenue schedules',
      intro: 'Subscriptions with revenue spread over time.',
      views: SUBSCRIPTION_VIEWS,
      all: 'subscriptions',
    },
    {
      page: 'detail',
      name: 'revenue-schedule',
      title: 'Revenue schedule',
    },
    {
      page: 'ask',
      name: 'adjust-a-schedule',
      title: 'Adjust a schedule',
      intro: 'Change how the rest is spread.',
      submit: 'Save the adjustment',
      done: 'Adjusted. The entries are updated.',
      steps: [
        {
          name: 'Adjustment',
          schema: {
            fields: [
              {
                name: 'subscriptionReference',
                label: 'Subscription reference',
                type: 'text',
                required: true,
              },
              {
                name: 'amountStillRecognise',
                label: 'Amount still to recognise',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'overMonths',
                label: 'Over months',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'deferred-revenue',
      title: 'Deferred revenue',
      intro: 'Money received that is not yet earned.',
      notes: [
        {
          heading: 'Not yet income',
          text: 'Prepayments count only as the service is delivered.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'close-a-revenue-month',
      title: 'Close a revenue month',
      intro: 'Lock entries once they are checked.',
      submit: 'Close the month',
      done: 'The month is closed. Entries are locked.',
      steps: [
        {
          name: 'Month',
          schema: {
            fields: [
              {
                name: 'anyDayMonth',
                label: 'Any day in the month',
                type: 'date',
                required: true,
              },
              {
                name: 'allEntriesChecked',
                label: 'All entries checked',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
