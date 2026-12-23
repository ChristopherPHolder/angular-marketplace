import { FormStep } from '@marketplace/core/forms/util';

/** What “Hand over my tasks” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Hand over my tasks',
    schema: {
      fields: [
        {
          name: 'whoTakesOver',
          label: 'Who takes over?',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
        {
          name: 'anythingTheyShould',
          label: 'Anything they should know',
          type: 'long-text',
        },
      ],
    },
  },
];
