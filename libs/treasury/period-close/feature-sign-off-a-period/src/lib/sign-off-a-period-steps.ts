import { FormStep } from '@marketplace/core/forms/util';

/** What “Sign off a period” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sign off a period',
    schema: {
      fields: [
        {
          name: 'periodEnding',
          label: 'Period ending on',
          type: 'date',
          required: true,
        },
        {
          name: 'allAccountsAre',
          label: 'All accounts are reconciled',
          type: 'yes-no',
          required: true,
        },
        { name: 'remarks', label: 'Remarks', type: 'long-text' },
      ],
    },
  },
];
