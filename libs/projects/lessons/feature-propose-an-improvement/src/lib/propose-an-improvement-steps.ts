import { FormStep } from '@marketplace/core/forms/util';

/** What “Propose an improvement” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Propose an improvement',
    schema: {
      fields: [
        {
          name: 'ideaOneLine',
          label: 'Idea in one line',
          type: 'text',
          required: true,
        },
        {
          name: 'wouldFix',
          label: 'What it would fix',
          type: 'long-text',
          required: true,
        },
        { name: 'whoShouldOwn', label: 'Who should own it', type: 'text' },
      ],
    },
  },
];
