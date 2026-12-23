import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Record a settlement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Settlement',
    schema: {
      fields: [
        {
          name: 'claimNumber',
          label: 'Claim number',
          type: 'text',
          required: true,
        },
        {
          name: 'amountPaid',
          label: 'Amount paid',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'method',
          label: 'Method',
          type: 'choice',
          required: true,
          options: toOptions(['Payment', 'Repair', 'Replacement']),
        },
        { name: 'finalSettlement', label: 'Final settlement', type: 'yes-no' },
      ],
    },
  },
];
