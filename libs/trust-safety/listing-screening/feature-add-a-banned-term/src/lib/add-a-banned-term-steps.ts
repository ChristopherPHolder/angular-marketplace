import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a banned term” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Term',
    schema: {
      fields: [
        {
          name: 'wordPhrase',
          label: 'The word or phrase',
          type: 'text',
          required: true,
        },
        {
          name: 'whyBanned',
          label: 'Why it is banned',
          type: 'choice',
          required: true,
          options: toOptions([
            'Illegal goods',
            'Dangerous product',
            'Hate speech',
            'Trademark misuse',
          ]),
        },
      ],
    },
  },
  {
    name: 'Reach',
    schema: {
      fields: [
        {
          name: 'languages',
          label: 'Languages',
          type: 'choices',
          required: true,
          options: toOptions(['German', 'English', 'French', 'Italian']),
        },
        {
          name: 'noteReviewers',
          label: 'Note for reviewers',
          type: 'long-text',
        },
      ],
    },
  },
];
