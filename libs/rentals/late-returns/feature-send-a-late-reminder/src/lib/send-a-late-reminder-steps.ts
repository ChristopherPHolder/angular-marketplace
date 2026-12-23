import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Send a late reminder” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Send a late reminder',
    schema: {
      fields: [
        {
          name: 'rentalLateReturn',
          label: 'Rental with the late return',
          type: 'text',
          required: true,
        },
        {
          name: 'reachRenter',
          label: 'How to reach the renter',
          type: 'choice',
          required: true,
          options: toOptions(['E-mail', 'Text message', 'Phone']),
        },
        { name: 'message', label: 'Your message', type: 'long-text' },
      ],
    },
  },
];
