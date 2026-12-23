import { FormStep } from '@marketplace/core/forms/util';

/** What “Match a seller to help” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Need',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'helpNeeded',
          label: 'Help needed with',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Budget',
    schema: {
      fields: [
        {
          name: 'monthlyBudgetEuro',
          label: 'Monthly budget in euro',
          type: 'number',
          min: 0,
          max: 100000,
        },
        { name: 'startBy', label: 'Start by', type: 'date' },
      ],
    },
  },
];
