import { FormStep } from '@marketplace/core/forms/util';

/** What “Release a deposit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release a deposit',
    schema: {
      fields: [
        {
          name: 'depositReference',
          label: 'Deposit reference',
          type: 'text',
          required: true,
        },
        {
          name: 'amountKeep',
          label: 'Amount you keep',
          type: 'number',
          min: 0,
          max: 50000,
        },
        {
          name: 'reasonKeeping',
          label: 'Reason for keeping it',
          type: 'long-text',
        },
      ],
    },
  },
];
