import { FormStep } from '@marketplace/core/forms/util';

/** What “Compose a bundle” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Compose a bundle',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'productNumbersOne',
          label: 'Product numbers, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'bundlePrice',
          label: 'Bundle price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
