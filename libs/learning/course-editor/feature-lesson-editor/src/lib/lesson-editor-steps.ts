import { FormStep } from '@marketplace/core/forms/util';

/** What “Lesson editor” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lesson',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'minutesFinish',
          label: 'Minutes to finish',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
      ],
    },
  },
  {
    name: 'Content',
    schema: {
      fields: [
        {
          name: 'says',
          label: 'What it says',
          type: 'long-text',
          required: true,
        },
        { name: 'addressVideo', label: 'Address of a video', type: 'link' },
        {
          name: 'endsExercise',
          label: 'Ends with an exercise',
          type: 'yes-no',
        },
      ],
    },
  },
];
