import { FormStep } from '@marketplace/core/forms/util';

/** What “Flag an outdated article” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Flag an outdated article',
    schema: {
      fields: [
        {
          name: 'titleArticle',
          label: 'Title of the article',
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
