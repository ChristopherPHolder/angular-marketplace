import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Launch a challenge” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Challenge',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'goal',
          label: 'Goal',
          type: 'choice',
          required: true,
          options: toOptions([
            'Buy three times',
            'Write two reviews',
            'Try a new category',
            'Visit five days',
          ]),
        },
      ],
    },
  },
  {
    name: 'Prize',
    schema: {
      fields: [
        {
          name: 'pointsFinishing',
          label: 'Points for finishing',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        { name: 'ends', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
