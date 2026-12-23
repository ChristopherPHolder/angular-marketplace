import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Filter a subscription” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Subscription',
    schema: {
      fields: [
        {
          name: 'subscriptionName',
          label: 'Subscription name',
          type: 'text',
          required: true,
        },
        {
          name: 'onlyEventsAbout',
          label: 'Only events about',
          type: 'choices',
          required: true,
          options: toOptions(['Orders', 'Listings', 'Payments', 'Accounts']),
        },
      ],
    },
  },
  {
    name: 'Condition',
    schema: {
      fields: [
        { name: 'extraCondition', label: 'Extra condition', type: 'long-text' },
      ],
    },
  },
];
