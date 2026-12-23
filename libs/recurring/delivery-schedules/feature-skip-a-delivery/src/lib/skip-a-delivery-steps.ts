import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Skip a delivery” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Skip a delivery',
    schema: {
      fields: [
        {
          name: 'subscriptionReference',
          label: 'Subscription reference',
          type: 'text',
          required: true,
        },
        {
          name: 'deliveryDate',
          label: 'Delivery date',
          type: 'date',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          options: toOptions(['Travelling', 'Too much', 'Other']),
        },
      ],
    },
  },
];
