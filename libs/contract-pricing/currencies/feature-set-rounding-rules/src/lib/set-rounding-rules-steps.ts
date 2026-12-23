import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set rounding rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set rounding rules',
    schema: {
      fields: [
        {
          name: 'round',
          label: 'Round to',
          type: 'choice',
          options: toOptions([
            'Whole amounts',
            'Fifty cents',
            'Ninety-nine cents',
          ]),
        },
        { name: 'alwaysRoundUp', label: 'Always round up', type: 'yes-no' },
      ],
    },
  },
];
