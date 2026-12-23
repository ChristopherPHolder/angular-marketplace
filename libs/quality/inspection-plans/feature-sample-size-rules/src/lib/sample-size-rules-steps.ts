import { FormStep } from '@marketplace/core/forms/util';

/** What “Sample size rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sample size rules',
    schema: {
      fields: [
        {
          name: 'smallLotsPieces',
          label: 'Small lots, pieces',
          type: 'number',
          min: 1,
          max: 500,
        },
        {
          name: 'largeLotsPercent',
          label: 'Large lots, percent',
          type: 'number',
          min: 1,
          max: 100,
        },
        {
          name: 'doubleAfterRejection',
          label: 'Double after a rejection',
          type: 'yes-no',
        },
      ],
    },
  },
];
