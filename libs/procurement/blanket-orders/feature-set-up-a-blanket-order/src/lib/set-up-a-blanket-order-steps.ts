import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up a blanket order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Terms',
    schema: {
      fields: [
        { name: 'supplier', label: 'Supplier', type: 'text', required: true },
        {
          name: 'ordered',
          label: 'What is ordered',
          type: 'text',
          required: true,
        },
        {
          name: 'totalQuantity',
          label: 'Total quantity',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'agreedUnitPrice',
          label: 'Agreed unit price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Period',
    schema: {
      fields: [
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        { name: 'ends', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
