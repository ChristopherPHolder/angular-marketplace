import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Inspect a delivery” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Inspect a delivery',
    schema: {
      fields: [
        {
          name: 'deliveryNumber',
          label: 'Delivery number',
          type: 'text',
          required: true,
        },
        {
          name: 'piecesChecked',
          label: 'Pieces checked',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        {
          name: 'piecesFaulty',
          label: 'Pieces faulty',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Accept with notes', 'Reject']),
        },
      ],
    },
  },
];
