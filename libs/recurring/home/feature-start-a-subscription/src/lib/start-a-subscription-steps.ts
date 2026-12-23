import { FormStep } from '@marketplace/core/forms/util';
import { SUBSCRIPTION_PERIOD_OPTIONS } from '@marketplace/entities/subscription/model';

/** What “Start a subscription” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start a subscription',
    schema: {
      fields: [
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'period',
          label: 'Paid',
          type: 'choice',
          required: true,
          options: [...SUBSCRIPTION_PERIOD_OPTIONS],
        },
        {
          name: 'quantity',
          label: 'How many',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'nextAt', label: 'Next payment', type: 'date', required: true },
      ],
    },
  },
];
