import { FormStep } from '@marketplace/core/forms/util';

/** What “Simulate a tier change” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Simulate a tier change',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'newStepQuantity',
          label: 'New step quantity',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'newStepPrice',
          label: 'New step price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
