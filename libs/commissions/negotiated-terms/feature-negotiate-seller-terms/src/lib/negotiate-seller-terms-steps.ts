import { FormStep } from '@marketplace/core/forms/util';

/** What “Negotiate seller terms” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Seller',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'expectedYearlySales',
          label: 'Expected yearly sales in euro',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
  {
    name: 'Proposal',
    schema: {
      fields: [
        {
          name: 'commissionPercent',
          label: 'Commission in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 50,
        },
        {
          name: 'runsManyMonths',
          label: 'Runs for how many months',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        { name: 'conditions', label: 'Conditions', type: 'long-text' },
      ],
    },
  },
];
