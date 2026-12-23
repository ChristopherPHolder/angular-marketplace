import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set a settlement currency” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a settlement currency',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'settle',
          label: 'Settle in',
          type: 'choice',
          required: true,
          options: toOptions(['Euro', 'US dollar', 'Pound', 'Local currency']),
        },
        {
          name: 'convert',
          label: 'Convert',
          type: 'choice',
          required: true,
          options: toOptions(['At once', 'Daily', 'Weekly']),
        },
      ],
    },
  },
];
