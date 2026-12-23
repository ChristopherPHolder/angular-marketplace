import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Adjust a premium” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Adjust a premium',
    schema: {
      fields: [
        {
          name: 'quoteNumber',
          label: 'Quote number',
          type: 'text',
          required: true,
        },
        {
          name: 'newPremium',
          label: 'New premium',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions([
            'Wrong details',
            'Added protection',
            'Discount',
            'Higher risk',
          ]),
        },
      ],
    },
  },
];
