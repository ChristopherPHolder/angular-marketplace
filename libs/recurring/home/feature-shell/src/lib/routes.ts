import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/recurring/home/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** Everything customers pay for again and again. */
export const routes = pagesOf(
  {
    domain: 'recurring/home',
    access: 'permission',
    store: HomeStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'subscriptions',
      title: 'Subscriptions',
      intro: 'All subscriptions, their plan and next charge.',
    },
    {
      page: 'detail',
      name: 'subscription-file',
      title: 'Subscription file',
    },
    {
      page: 'create',
      name: 'start-a-subscription',
      title: 'Start a subscription',
      intro: 'Sign a customer up to a plan.',
      submit: 'Start it',
      done: 'The subscription is active from its start date.',
    },
    {
      page: 'overview',
      name: 'recurring-overview',
      title: 'Recurring overview',
      intro: 'Recurring revenue, new starts and departures.',
      views: PLAN_VIEWS,
      all: 'plans',
      notes: [
        {
          heading: 'Net change',
          text: 'Watch new and lost together. Either alone misleads.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'change-a-subscription-in-bulk',
      title: 'Change a subscription in bulk',
      intro: 'Change many subscriptions at once.',
      submit: 'Apply the change',
      done: 'The changes are being applied.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'whichPlan',
                label: 'Which plan?',
                type: 'text',
                required: true,
              },
              {
                name: 'changes',
                label: 'What changes?',
                type: 'choice',
                required: true,
                options: toOptions(['Plan', 'Price', 'Billing day']),
              },
              {
                name: 'newValue',
                label: 'New value',
                type: 'text',
                required: true,
              },
              {
                name: 'effectiveFrom',
                label: 'Effective from',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
