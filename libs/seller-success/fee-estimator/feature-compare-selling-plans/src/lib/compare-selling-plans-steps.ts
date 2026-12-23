import { FormStep } from '@marketplace/core/forms/util';

/** What “Compare selling plans” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compare selling plans',
    schema: {
      fields: [
        {
          name: 'salesPerMonth',
          label: 'Sales per month',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'listings',
          label: 'Listings',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        { name: 'useAdvertising', label: 'Use advertising', type: 'yes-no' },
      ],
    },
  },
];
