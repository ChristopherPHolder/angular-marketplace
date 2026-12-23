import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Try the assistant” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Try the assistant',
    schema: {
      fields: [
        {
          name: 'wouldAsk',
          label: 'What would you ask?',
          type: 'long-text',
          required: true,
        },
        {
          name: 'speakLike',
          label: 'Speak like a',
          type: 'choice',
          options: toOptions(['First time buyer', 'Regular', 'Unhappy buyer']),
        },
      ],
    },
  },
];
