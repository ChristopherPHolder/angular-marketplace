import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Edit a retention rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit a retention rule',
    schema: {
      fields: [
        {
          name: 'about',
          label: 'What it is about',
          type: 'text',
          required: true,
        },
        {
          name: 'keepYears',
          label: 'Keep for years',
          type: 'number',
          required: true,
          min: 1,
          max: 30,
        },
        {
          name: 'afterThat',
          label: 'After that',
          type: 'choice',
          options: toOptions(['Delete', 'Archive', 'Ask somebody']),
        },
        { name: 'tellMeBefore', label: 'Tell me before', type: 'yes-no' },
      ],
    },
  },
];
