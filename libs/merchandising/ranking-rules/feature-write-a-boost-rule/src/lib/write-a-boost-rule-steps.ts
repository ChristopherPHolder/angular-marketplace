import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a boost rule” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Boost',
    schema: {
      fields: [
        {
          name: 'nameRule',
          label: 'Name of the rule',
          type: 'text',
          required: true,
        },
        {
          name: 'shouldMoveUp',
          label: 'What should move up?',
          type: 'choice',
          required: true,
          options: toOptions([
            'New arrivals',
            'Fast delivery',
            'High rating',
            'Chosen category',
          ]),
        },
      ],
    },
  },
  {
    name: 'Strength',
    schema: {
      fields: [
        {
          name: 'liftPercent',
          label: 'Lift in percent',
          type: 'number',
          required: true,
          min: 1,
          max: 300,
        },
        { name: 'starts', label: 'Starts', type: 'date' },
        { name: 'ends', label: 'Ends', type: 'date' },
      ],
    },
  },
];
