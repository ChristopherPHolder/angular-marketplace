import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Fix conversion errors” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fix conversion errors',
    schema: {
      fields: [
        {
          name: 'quoteNumber',
          label: 'Quote number',
          type: 'text',
          required: true,
        },
        {
          name: 'problem',
          label: 'Problem',
          type: 'choice',
          required: true,
          options: toOptions([
            'Missing address',
            'Price expired',
            'Out of stock',
            'Customer on hold',
          ]),
        },
        {
          name: 'correction',
          label: 'Correction',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
