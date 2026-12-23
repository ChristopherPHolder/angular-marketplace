import { FormStep } from '@marketplace/core/forms/util';

/** What “Set session rules” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set session rules',
    schema: {
      fields: [
        {
          name: 'signOutAfter',
          label: 'Sign out after minutes idle',
          type: 'number',
          min: 5,
          max: 1440,
        },
        {
          name: 'longestSessionHours',
          label: 'Longest session in hours',
          type: 'number',
          min: 1,
          max: 720,
        },
        {
          name: 'devicesOnce',
          label: 'Devices at once',
          type: 'number',
          min: 1,
          max: 20,
        },
        {
          name: 'askAgainPayments',
          label: 'Ask again for payments',
          type: 'yes-no',
        },
      ],
    },
  },
];
