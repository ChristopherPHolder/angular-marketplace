import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Update costs” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Update costs',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'newCost',
          label: 'New cost',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        {
          name: 'source',
          label: 'Source',
          type: 'choice',
          options: toOptions(['Quote', 'Invoice', 'Estimate']),
        },
      ],
    },
  },
];
