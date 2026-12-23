import { FormStep } from '@marketplace/core/forms/util';

/** What “Answer a rating” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Answer a rating',
    schema: {
      fields: [
        {
          name: 'ratingTitle',
          label: 'Rating title',
          type: 'text',
          required: true,
        },
        {
          name: 'reply',
          label: 'Your reply',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
