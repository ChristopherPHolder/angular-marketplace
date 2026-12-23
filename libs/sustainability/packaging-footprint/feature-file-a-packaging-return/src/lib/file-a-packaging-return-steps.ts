import { FormStep } from '@marketplace/core/forms/util';

/** What “File a packaging return” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'File a packaging return',
    schema: {
      fields: [
        {
          name: 'countrySale',
          label: 'Country of sale',
          type: 'text',
          required: true,
        },
        {
          name: 'yearReported',
          label: 'Year reported',
          type: 'number',
          required: true,
          min: 2000,
          max: 2100,
        },
        {
          name: 'totalTonnes',
          label: 'Total tonnes',
          type: 'number',
          required: true,
          min: 0,
          max: 1000000,
        },
        {
          name: 'figuresAreChecked',
          label: 'Figures are checked',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
