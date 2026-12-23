import { FormStep } from '@marketplace/core/forms/util';

/** What “Flag a wrong decision” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Flag a wrong decision',
    schema: {
      fields: [
        {
          name: 'decisionNumber',
          label: 'Decision number',
          type: 'text',
          required: true,
        },
        {
          name: 'shouldHaveHappened',
          label: 'What should have happened',
          type: 'long-text',
          required: true,
        },
        {
          name: 'customerAffected',
          label: 'A customer is affected',
          type: 'yes-no',
        },
      ],
    },
  },
];
