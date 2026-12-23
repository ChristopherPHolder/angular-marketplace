import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a defect” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Vehicle',
    schema: {
      fields: [
        { name: 'plate', label: 'Plate', type: 'text', required: true },
        {
          name: 'kilometresNow',
          label: 'Kilometres now',
          type: 'number',
          min: 0,
          max: 2000000,
        },
      ],
    },
  },
  {
    name: 'What is wrong',
    schema: {
      fields: [
        {
          name: 'describeDefect',
          label: 'Describe the defect',
          type: 'long-text',
          required: true,
        },
        {
          name: 'safeDrive',
          label: 'Safe to drive?',
          type: 'choice',
          required: true,
          options: toOptions(['Yes', 'Only back to base', 'No']),
        },
      ],
    },
  },
];
