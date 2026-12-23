import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assess a gap” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assess a gap',
    schema: {
      fields: [
        {
          name: 'standardName',
          label: 'Standard name',
          type: 'text',
          required: true,
        },
        {
          name: 'missing',
          label: 'What is missing?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'effort',
          label: 'Effort',
          type: 'choice',
          options: toOptions(['Small', 'Medium', 'Large']),
        },
      ],
    },
  },
];
