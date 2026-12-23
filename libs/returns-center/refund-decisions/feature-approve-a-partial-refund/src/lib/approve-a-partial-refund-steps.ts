import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approve a partial refund” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Refund',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'amountEuros',
          label: 'Amount in euros',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'ground',
          label: 'Ground',
          type: 'choice',
          required: true,
          options: toOptions([
            'Signs of use',
            'Missing part',
            'Late delivery',
            'Agreed with the buyer',
          ]),
        },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
