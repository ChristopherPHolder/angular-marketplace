import { FormStep } from '@marketplace/core/forms/util';

/** What “Submit credit documents” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Submit credit documents',
    schema: {
      fields: [
        {
          name: 'annualAccountsLink',
          label: 'Annual accounts link',
          type: 'link',
          required: true,
        },
        {
          name: 'bankReferenceLink',
          label: 'Bank reference link',
          type: 'link',
        },
        {
          name: 'contactQuestions',
          label: 'Contact for questions',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
