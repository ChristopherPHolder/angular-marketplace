import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Charge a premium” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Charge',
    schema: {
      fields: [
        {
          name: 'coverNumber',
          label: 'Cover number',
          type: 'text',
          required: true,
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Due',
    schema: {
      fields: [
        { name: 'due', label: 'Due on', type: 'date', required: true },
        {
          name: 'method',
          label: 'Method',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Direct debit', 'Bank transfer']),
        },
      ],
    },
  },
];
