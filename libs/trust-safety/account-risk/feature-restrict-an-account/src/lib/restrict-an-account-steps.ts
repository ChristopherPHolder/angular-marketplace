import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Restrict an account” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Account',
    schema: {
      fields: [
        {
          name: 'accountEMail',
          label: 'Account e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'restriction',
          label: 'Restriction',
          type: 'choice',
          required: true,
          options: toOptions([
            'No new listings',
            'No purchases',
            'No messages',
            'Full block',
          ]),
        },
      ],
    },
  },
  {
    name: 'Why and how long',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
        {
          name: 'liftAutomatically',
          label: 'Lift automatically on',
          type: 'date',
        },
      ],
    },
  },
];
