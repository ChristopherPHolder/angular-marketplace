import { FormStep } from '@marketplace/core/forms/util';

/** What “Offer a payment pause” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer a payment pause',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'months',
          label: 'Months',
          type: 'number',
          required: true,
          min: 1,
          max: 6,
        },
        {
          name: 'keepAccessDuring',
          label: 'Keep access during pause',
          type: 'yes-no',
        },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
