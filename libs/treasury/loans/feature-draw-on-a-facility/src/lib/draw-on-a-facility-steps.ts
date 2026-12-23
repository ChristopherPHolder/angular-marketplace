import { FormStep } from '@marketplace/core/forms/util';

/** What “Draw on a facility” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Draw on a facility',
    schema: {
      fields: [
        {
          name: 'facilityName',
          label: 'Facility name',
          type: 'text',
          required: true,
        },
        {
          name: 'amountDraw',
          label: 'Amount to draw',
          type: 'number',
          required: true,
          min: 1,
          max: 100000000,
        },
        { name: 'needed', label: 'Needed on', type: 'date', required: true },
      ],
    },
  },
];
