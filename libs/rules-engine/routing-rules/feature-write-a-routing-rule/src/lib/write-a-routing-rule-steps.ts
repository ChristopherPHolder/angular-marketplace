import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a routing rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Match',
    schema: {
      fields: [
        {
          name: 'topic',
          label: 'Topic',
          type: 'choice',
          required: true,
          options: toOptions([
            'Account',
            'Order',
            'Payment',
            'Listing',
            'Other',
          ]),
        },
        {
          name: 'priority',
          label: 'Priority',
          type: 'choice',
          options: toOptions(['Low', 'Normal', 'Urgent']),
        },
      ],
    },
  },
  {
    name: 'Send',
    schema: {
      fields: [
        { name: 'team', label: 'Team', type: 'text', required: true },
        {
          name: 'orderAmongRules',
          label: 'Order among rules',
          type: 'number',
          min: 1,
          max: 100,
        },
      ],
    },
  },
];
