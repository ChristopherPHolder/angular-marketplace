import { FormStep } from '@marketplace/core/forms/util';

/** What “Offer after the sale” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer after the sale',
    schema: {
      fields: [
        {
          name: 'lotNumber',
          label: 'Lot number',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        {
          name: 'price',
          label: 'Your price',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
