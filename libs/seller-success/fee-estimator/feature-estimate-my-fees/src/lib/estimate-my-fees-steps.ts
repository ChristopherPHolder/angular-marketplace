import { FormStep } from '@marketplace/core/forms/util';

/** What “Estimate my fees” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Estimate my fees',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'sellingPrice',
          label: 'Selling price',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        {
          name: 'shippingCharged',
          label: 'Shipping charged',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'itemsPerMonth',
          label: 'Items per month',
          type: 'number',
          min: 1,
          max: 100000,
        },
      ],
    },
  },
];
