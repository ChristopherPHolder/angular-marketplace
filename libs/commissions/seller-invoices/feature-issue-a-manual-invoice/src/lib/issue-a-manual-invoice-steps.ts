import { FormStep } from '@marketplace/core/forms/util';

/** What “Issue a manual invoice” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        { name: 'due', label: 'Due on', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Lines',
    schema: {
      fields: [
        {
          name: 'charged',
          label: 'What is charged',
          type: 'long-text',
          required: true,
        },
        {
          name: 'netAmountEuro',
          label: 'Net amount in euro',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
];
