import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a price floor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a price floor',
    schema: {
      fields: [
        {
          name: 'productCategory',
          label: 'Product or category',
          type: 'text',
          required: true,
        },
        {
          name: 'lowestPrice',
          label: 'Lowest price',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        {
          name: 'lowestMarginPercent',
          label: 'Lowest margin in percent',
          type: 'number',
          min: 0,
          max: 90,
        },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
