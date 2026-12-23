import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Creator brief” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'The job',
    schema: {
      fields: [
        {
          name: 'shouldBeShown',
          label: 'What should be shown?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'format',
          label: 'Format',
          type: 'choice',
          options: toOptions(['Short video', 'Pictures', 'Article']),
        },
        { name: 'neededBy', label: 'Needed by', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        { name: 'fee', label: 'Fee', type: 'number', min: 0, max: 100000 },
        {
          name: 'mayWeUse',
          label: 'May we use it in advertising?',
          type: 'yes-no',
        },
      ],
    },
  },
];
