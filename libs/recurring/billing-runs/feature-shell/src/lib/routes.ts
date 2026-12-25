import { toOptions } from '@marketplace/core/forms/util';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BillingRunsStore } from '@marketplace/recurring/billing-runs/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Creating many invoices at once, on schedule. */
export const routes = pagesOf(
  {
    domain: 'recurring/billing-runs',
    access: 'permission',
    store: BillingRunsStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'billing-runs',
      title: 'Billing runs',
      intro: 'Invoices produced by recurring billing.',
    },
    {
      page: 'detail',
      name: 'billing-run',
      title: 'Billing run',
    },
    {
      page: 'ask',
      name: 'schedule-a-billing-run',
      title: 'Schedule a billing run',
      intro: 'Choose when and for whom invoices are made.',
      submit: 'Schedule it',
      done: 'The run is scheduled.',
      steps: [
        {
          name: 'Run',
          schema: {
            fields: [
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'plansBill',
                label: 'Plans to bill',
                type: 'choice',
                required: true,
                options: toOptions(['All', 'Monthly', 'Yearly']),
              },
              {
                name: 'holdReviewFirst',
                label: 'Hold for review first',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'billing-calendar',
      title: 'Billing calendar',
      intro: 'What is billed on which day.',
      views: SUBSCRIPTION_VIEWS,
      all: 'subscriptions',
      notes: [
        {
          heading: 'Month ends',
          text: 'Runs on the last days often fail at the bank.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'rerun-failed-invoices',
      title: 'Rerun failed invoices',
      intro: 'Retry the invoices that did not go through.',
      submit: 'Run them again',
      done: 'They are running again.',
      steps: [
        {
          name: 'Retry',
          schema: {
            fields: [
              {
                name: 'runReference',
                label: 'Run reference',
                type: 'text',
                required: true,
              },
              {
                name: 'onlyThose',
                label: 'Only those with',
                type: 'choice',
                options: toOptions([
                  'Any failure',
                  'Payment refused',
                  'Missing address',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
