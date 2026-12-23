import { FormStep } from '@marketplace/core/forms/util';

/** What “Set safety stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Buffer',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        { name: 'location', label: 'Location', type: 'text', required: true },
        {
          name: 'piecesHoldBack',
          label: 'Pieces to hold back',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Review',
    schema: {
      fields: [{ name: 'lookAgain', label: 'Look again on', type: 'date' }],
    },
  },
];
