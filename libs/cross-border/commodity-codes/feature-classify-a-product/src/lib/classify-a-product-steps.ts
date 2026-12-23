import { FormStep } from '@marketplace/core/forms/util';

/** What “Classify a product” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Product',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'commodityCode',
          label: 'Commodity code',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Reasoning',
    schema: {
      fields: [
        { name: 'material', label: 'Material', type: 'text' },
        { name: 'intendedUse', label: 'Intended use', type: 'long-text' },
      ],
    },
  },
];
