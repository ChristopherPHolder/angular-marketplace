import { FormStep } from '@marketplace/core/forms/util';

/** What “Report a space problem” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report a space problem',
    schema: {
      fields: [
        {
          name: 'whichRoom',
          label: 'Which room?',
          type: 'text',
          required: true,
        },
        {
          name: 'wrong',
          label: 'What is wrong?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
