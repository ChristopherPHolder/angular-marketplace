import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assign badges by rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rule',
    schema: {
      fields: [
        { name: 'badge', label: 'Badge', type: 'text', required: true },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: toOptions([
            'Sold often',
            'Newly listed',
            'Ships in a day',
            'Highly rated',
          ]),
        },
        {
          name: 'least',
          label: 'At least',
          type: 'number',
          min: 0,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Time',
    schema: {
      fields: [
        {
          name: 'checkAgain',
          label: 'Check again',
          type: 'choice',
          options: toOptions(['Every hour', 'Every day', 'Every week']),
        },
      ],
    },
  },
];
