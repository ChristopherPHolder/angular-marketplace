import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Open a bank account” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Open a bank account',
    schema: {
      fields: [
        {
          name: 'purposeAccount',
          label: 'Purpose of the account',
          type: 'text',
          required: true,
        },
        {
          name: 'currency',
          label: 'Currency',
          type: 'choice',
          required: true,
          options: toOptions(['Euro', 'Dollar', 'Pound', 'Franc']),
        },
        {
          name: 'whoMaySign',
          label: 'Who may sign',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
