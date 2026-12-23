import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Outlet rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Outlet rules',
    schema: {
      fields: [
        {
          name: 'smallestCompletenessPercent',
          label: 'Smallest completeness in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
        { name: 'onlyPicture', label: 'Only with a picture', type: 'yes-no' },
        {
          name: 'often',
          label: 'How often?',
          type: 'choice',
          required: true,
          options: toOptions(['Every hour', 'Every night', 'By hand']),
        },
      ],
    },
  },
];
