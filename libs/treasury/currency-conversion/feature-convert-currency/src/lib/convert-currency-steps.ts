import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Convert currency” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Convert currency',
    schema: {
      fields: [
        {
          name: 'sellAmount',
          label: 'Sell amount',
          type: 'number',
          required: true,
          min: 1,
          max: 100000000,
        },
        {
          name: 'fromCurrency',
          label: 'From currency',
          type: 'choice',
          required: true,
          options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
        },
        {
          name: 'into',
          label: 'Into',
          type: 'choice',
          required: true,
          options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
        },
      ],
    },
  },
];
