import { FormStep } from '@marketplace/core/forms/util';

/** What “Correct usage records” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Correct usage records',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'correctQuantity',
          label: 'Correct quantity',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
