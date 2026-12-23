import { FormStep } from '@marketplace/core/forms/util';

/** What “Score a disclosure” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Score a disclosure',
    schema: {
      fields: [
        {
          name: 'supplierScored',
          label: 'Supplier scored',
          type: 'text',
          required: true,
        },
        {
          name: 'pointsOutTen',
          label: 'Points out of ten',
          type: 'number',
          required: true,
          min: 0,
          max: 10,
        },
        { name: 'gapsNoticed', label: 'Gaps noticed', type: 'long-text' },
      ],
    },
  },
];
