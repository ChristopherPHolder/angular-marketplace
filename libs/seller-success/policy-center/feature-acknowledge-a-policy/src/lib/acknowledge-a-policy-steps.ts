import { FormStep } from '@marketplace/core/forms/util';

/** What “Acknowledge a policy” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Acknowledge a policy',
    schema: {
      fields: [
        {
          name: 'policyName',
          label: 'Policy name',
          type: 'text',
          required: true,
        },
        {
          name: 'fullName',
          label: 'Your full name',
          type: 'text',
          required: true,
        },
        {
          name: 'iHaveRead',
          label: 'I have read and understood it',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
