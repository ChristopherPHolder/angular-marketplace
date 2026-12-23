import { FormStep } from '@marketplace/core/forms/util';

/** What “Rate a lesson” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Rate a lesson',
    schema: {
      fields: [
        { name: 'lesson', label: 'Lesson', type: 'text', required: true },
        {
          name: 'stars',
          label: 'Stars',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
        },
        { name: 'wasMissing', label: 'What was missing?', type: 'long-text' },
      ],
    },
  },
];
