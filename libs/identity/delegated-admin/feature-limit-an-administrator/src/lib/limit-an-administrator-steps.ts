import { FormStep } from '@marketplace/core/forms/util';

/** What “Limit an administrator” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Limit',
    schema: {
      fields: [
        {
          name: 'administratorEMail',
          label: 'Administrator e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'highestNumberAccounts',
          label: 'Highest number of accounts',
          type: 'number',
          min: 1,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        { name: 'why', label: 'Why', type: 'long-text', required: true },
        { name: 'until', label: 'Until', type: 'date' },
      ],
    },
  },
];
