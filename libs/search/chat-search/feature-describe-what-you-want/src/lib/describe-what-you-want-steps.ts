import { FormStep } from '@marketplace/core/forms/util';

/** What “Describe what you want” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Describe what you want',
    schema: {
      fields: [
        {
          name: 'areLooking',
          label: 'What are you looking for?',
          type: 'long-text',
          required: true,
        },
        { name: 'whatIsIt', label: 'What is it for?', type: 'text' },
        {
          name: 'shouldCostMost',
          label: 'What should it cost at most?',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];
