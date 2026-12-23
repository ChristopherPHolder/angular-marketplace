import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Answer seller ideas” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Idea',
    schema: {
      fields: [
        {
          name: 'ideaSentence',
          label: 'The idea in a sentence',
          type: 'text',
          required: true,
        },
        {
          name: 'verdict',
          label: 'Verdict',
          type: 'choice',
          required: true,
          options: toOptions(['Planned', 'Maybe later', 'Not planned']),
        },
      ],
    },
  },
  {
    name: 'Answer',
    schema: {
      fields: [
        {
          name: 'explainVerdict',
          label: 'Explain the verdict',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
