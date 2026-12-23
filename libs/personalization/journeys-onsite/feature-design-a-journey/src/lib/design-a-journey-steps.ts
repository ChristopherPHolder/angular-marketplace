import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design a journey” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Journey',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'goal',
          label: 'Goal',
          type: 'choice',
          required: true,
          options: toOptions([
            'First purchase',
            'Come back',
            'Finish checkout',
          ]),
        },
      ],
    },
  },
  {
    name: 'Steps',
    schema: {
      fields: [
        {
          name: 'stepsOrder',
          label: 'Steps in order',
          type: 'long-text',
          required: true,
        },
        {
          name: 'audience',
          label: 'Audience',
          type: 'choice',
          options: toOptions(['New visitors', 'Returning', 'Lapsed']),
        },
      ],
    },
  },
];
