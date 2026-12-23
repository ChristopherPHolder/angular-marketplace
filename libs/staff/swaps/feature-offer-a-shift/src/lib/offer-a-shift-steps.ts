import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Offer a shift” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Shift',
    schema: {
      fields: [
        { name: 'day', label: 'Day', type: 'date', required: true },
        {
          name: 'starting',
          label: 'Starting at',
          type: 'time',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Wish',
    schema: {
      fields: [
        {
          name: 'answerReturn',
          label: 'In return',
          type: 'choice',
          options: toOptions(['Another shift', 'A day off', 'Nothing']),
        },
        { name: 'wordTeam', label: 'A word to your team', type: 'long-text' },
      ],
    },
  },
];
