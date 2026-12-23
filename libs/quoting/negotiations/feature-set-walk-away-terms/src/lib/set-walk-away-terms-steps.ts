import { FormStep } from '@marketplace/core/forms/util';

/** What “Set walk-away terms” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set walk-away terms',
    schema: {
      fields: [
        {
          name: 'highestDiscountPercent',
          label: 'Highest discount in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 60,
        },
        {
          name: 'longestPaymentDays',
          label: 'Longest payment days',
          type: 'number',
          min: 0,
          max: 120,
        },
        {
          name: 'lowestMarginPercent',
          label: 'Lowest margin in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 90,
        },
      ],
    },
  },
];
