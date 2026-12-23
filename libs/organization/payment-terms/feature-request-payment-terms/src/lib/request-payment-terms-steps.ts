import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Request payment terms” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Request payment terms',
    schema: {
      fields: [
        {
          name: 'daysPay',
          label: 'Days to pay',
          type: 'choice',
          required: true,
          options: toOptions(['14', '30', '45', '60']),
        },
        {
          name: 'creditLimitWanted',
          label: 'Credit limit wanted',
          type: 'number',
          required: true,
          min: 1000,
          max: 5000000,
        },
        {
          name: 'expectedYearlyPurchases',
          label: 'Expected yearly purchases',
          type: 'number',
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
];
