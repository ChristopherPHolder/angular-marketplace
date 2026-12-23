import { FormStep } from '@marketplace/core/forms/util';

/** What “Register a batch” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Register a batch',
    schema: {
      fields: [
        {
          name: 'batchNumber',
          label: 'Batch number',
          type: 'text',
          required: true,
        },
        {
          name: 'itemHolds',
          label: 'Item it holds',
          type: 'text',
          required: true,
        },
        {
          name: 'quantityReceived',
          label: 'Quantity received',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        { name: 'bestBefore', label: 'Best before', type: 'date' },
      ],
    },
  },
];
