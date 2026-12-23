import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add an expected payment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add an expected payment',
    schema: {
      fields: [
        {
          name: 'payerPayee',
          label: 'Payer or payee',
          type: 'text',
          required: true,
        },
        { name: 'dueDate', label: 'Due date', type: 'date', required: true },
        {
          name: 'amountExpected',
          label: 'Amount expected',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'direction',
          label: 'Direction',
          type: 'choice',
          required: true,
          options: toOptions(['Coming in', 'Going out']),
        },
      ],
    },
  },
];
