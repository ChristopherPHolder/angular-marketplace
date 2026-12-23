import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “File an appeal” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Decision',
    schema: {
      fields: [
        {
          name: 'referenceDecision',
          label: 'Reference of the decision',
          type: 'text',
          required: true,
        },
        {
          name: 'ask',
          label: 'What you ask for',
          type: 'choice',
          required: true,
          options: toOptions(['Reverse it', 'Shorten it', 'Explain it']),
        },
      ],
    },
  },
  {
    name: 'Your view',
    schema: {
      fields: [
        {
          name: 'whyWrong',
          label: 'Why it is wrong',
          type: 'long-text',
          required: true,
        },
        { name: 'linkEvidence', label: 'Link to evidence', type: 'link' },
      ],
    },
  },
];
