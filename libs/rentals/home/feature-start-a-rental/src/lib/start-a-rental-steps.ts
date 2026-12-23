import { FormStep } from '@marketplace/core/forms/util';

/** What “Start a rental” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start a rental',
    schema: {
      fields: [
        { name: 'damage', label: 'Damage', type: 'long-text' },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'deposit',
          label: 'Deposit',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'returnedAt', label: 'Returned', type: 'date' },
      ],
    },
  },
];
