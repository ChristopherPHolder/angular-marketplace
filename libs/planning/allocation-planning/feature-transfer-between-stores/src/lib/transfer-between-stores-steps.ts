import { FormStep } from '@marketplace/core/forms/util';

/** What “Transfer between stores” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Transfer between stores',
    schema: {
      fields: [
        {
          name: 'itemMoving',
          label: 'Item moving',
          type: 'text',
          required: true,
        },
        {
          name: 'sendingShop',
          label: 'Sending shop',
          type: 'text',
          required: true,
        },
        {
          name: 'receivingShop',
          label: 'Receiving shop',
          type: 'text',
          required: true,
        },
        {
          name: 'manyUnits',
          label: 'How many units',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
];
