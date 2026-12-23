import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exercise” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Exercise',
    schema: {
      fields: [
        {
          name: 'comesFirstWhen',
          label: 'What comes first when you sell something?',
          type: 'choice',
          required: true,
          options: toOptions(['Pictures', 'A price', 'A description']),
        },
        {
          name: 'explainOwnWords',
          label: 'Explain in your own words why',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
