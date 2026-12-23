import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a coaching call” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a coaching call',
    schema: {
      fields: [
        { name: 'topic', label: 'Topic', type: 'text', required: true },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'time', label: 'Time', type: 'time', required: true },
        {
          name: 'wantSolve',
          label: 'What do you want to solve?',
          type: 'long-text',
        },
      ],
    },
  },
];
