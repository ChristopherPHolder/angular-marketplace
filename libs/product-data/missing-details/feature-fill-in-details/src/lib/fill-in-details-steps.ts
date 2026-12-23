import { FormStep } from '@marketplace/core/forms/util';

/** What “Fill in details” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Details',
    schema: {
      fields: [
        { name: 'brand', label: 'Brand', type: 'text' },
        {
          name: 'weightKilograms',
          label: 'Weight in kilograms',
          type: 'number',
          min: 0,
          max: 10000,
        },
        { name: 'barcode', label: 'Barcode', type: 'text' },
        { name: 'description', label: 'Description', type: 'long-text' },
      ],
    },
  },
];
