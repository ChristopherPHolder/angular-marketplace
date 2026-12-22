import { FormStep } from '@marketplace/core/forms/util';

/** What “Write a review” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write a review',
    schema: {
      fields: [
        {
          name: 'rating',
          label: 'Rating',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Review', type: 'long-text', required: true },
      ],
    },
  },
];
