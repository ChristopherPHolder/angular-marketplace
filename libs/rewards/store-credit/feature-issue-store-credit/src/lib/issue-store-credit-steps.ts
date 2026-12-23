import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Issue store credit” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Credit',
    schema: {
      fields: [
        {
          name: 'customerEMail',
          label: 'Customer e-mail',
          type: 'text',
          required: true,
        },
        {
          name: 'amountEuros',
          label: 'Amount in euros',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions([
            'Return',
            'Goodwill',
            'Gift',
            'Price difference',
          ]),
        },
        { name: 'expires', label: 'Expires', type: 'date' },
      ],
    },
  },
];
