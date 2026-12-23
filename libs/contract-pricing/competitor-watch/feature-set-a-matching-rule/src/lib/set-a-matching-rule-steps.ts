import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set a matching rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set a matching rule',
    schema: {
      fields: [
        {
          name: 'stayWithinPercent',
          label: 'Stay within percent of the lowest',
          type: 'number',
          min: 0,
          max: 20,
        },
        {
          name: 'neverGoBelow',
          label: 'Never go below the floor',
          type: 'yes-no',
        },
        {
          name: 'act',
          label: 'Act',
          type: 'choice',
          options: toOptions(['Suggest only', 'Change automatically']),
        },
      ],
    },
  },
];
