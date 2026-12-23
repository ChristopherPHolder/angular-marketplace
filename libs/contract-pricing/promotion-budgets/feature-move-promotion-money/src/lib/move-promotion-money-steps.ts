import { FormStep } from '@marketplace/core/forms/util';

/** What “Move promotion money” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move promotion money',
    schema: {
      fields: [
        {
          name: 'fromBudget',
          label: 'From budget',
          type: 'text',
          required: true,
        },
        { name: 'budget', label: 'To budget', type: 'text', required: true },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        { name: 'why', label: 'Why?', type: 'long-text' },
      ],
    },
  },
];
