import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Check a supplier bill” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'billNumber',
          label: 'Bill number',
          type: 'text',
          required: true,
        },
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Check',
    schema: {
      fields: [
        {
          name: 'amountBill',
          label: 'Amount on the bill',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'everythingMatch',
          label: 'Does everything match?',
          type: 'choice',
          required: true,
          options: toOptions(['Yes', 'Price differs', 'Goods missing']),
        },
        { name: 'wrong', label: 'What is wrong', type: 'long-text' },
      ],
    },
  },
];
