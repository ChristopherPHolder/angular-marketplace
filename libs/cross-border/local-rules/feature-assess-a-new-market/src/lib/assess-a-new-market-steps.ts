import { FormStep } from '@marketplace/core/forms/util';

/** What “Assess a new market” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assess a new market',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'categoriesSell',
          label: 'Categories to sell',
          type: 'long-text',
          required: true,
        },
        { name: 'decideBy', label: 'Decide by', type: 'date' },
      ],
    },
  },
];
