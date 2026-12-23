import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide what to do with stock” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Decide what to do with stock',
    schema: {
      fields: [
        {
          name: 'nonconformityTitle',
          label: 'Nonconformity title',
          type: 'text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions([
            'Rework',
            'Return to supplier',
            'Sell as second',
            'Scrap',
          ]),
        },
        {
          name: 'piecesConcerned',
          label: 'Pieces concerned',
          type: 'number',
          min: 1,
          max: 100000,
        },
      ],
    },
  },
];
