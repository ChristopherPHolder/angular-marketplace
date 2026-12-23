import { FormStep } from '@marketplace/core/forms/util';

/** What “Simulate a landed cost” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Goods',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'value',
          label: 'Value',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Route',
    schema: {
      fields: [
        {
          name: 'fromCountry',
          label: 'From country',
          type: 'text',
          required: true,
        },
        { name: 'country', label: 'To country', type: 'text', required: true },
        {
          name: 'shippingCost',
          label: 'Shipping cost',
          type: 'number',
          min: 0,
          max: 10000,
        },
      ],
    },
  },
];
