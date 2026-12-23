import { FormStep } from '@marketplace/core/forms/util';

/** What “Define volume tiers” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Define volume tiers',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Product number',
          type: 'text',
          required: true,
        },
        {
          name: 'firstStepQuantity',
          label: 'First step quantity',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        {
          name: 'firstStepPrice',
          label: 'First step price',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'secondStepQuantity',
          label: 'Second step quantity',
          type: 'number',
          min: 1,
          max: 1000000,
        },
        {
          name: 'secondStepPrice',
          label: 'Second step price',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
