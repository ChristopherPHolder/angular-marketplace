import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Suggest a guide” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Suggest a guide',
    schema: {
      fields: [
        { name: 'topic', label: 'Topic', type: 'text', required: true },
        {
          name: 'whoWouldRead',
          label: 'Who would read it?',
          type: 'choice',
          options: toOptions(['Everyone', 'One department', 'Buyers only']),
        },
        { name: 'shouldSay', label: 'What should it say?', type: 'long-text' },
      ],
    },
  },
];
