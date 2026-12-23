import { FormStep } from '@marketplace/core/forms/util';

/** What “Confirm a policy” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Confirm a policy',
    schema: {
      fields: [
        {
          name: 'whichPolicy',
          label: 'Which policy?',
          type: 'text',
          required: true,
        },
        {
          name: 'iHaveRead',
          label: 'I have read and understood it',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'questionsStillHave',
          label: 'Questions you still have',
          type: 'long-text',
        },
      ],
    },
  },
];
