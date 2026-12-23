import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a customer price” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a customer price',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
