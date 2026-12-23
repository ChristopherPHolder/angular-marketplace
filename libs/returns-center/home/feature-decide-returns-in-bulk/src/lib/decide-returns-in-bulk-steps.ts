import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Decide returns in bulk” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Cases',
    schema: {
      fields: [
        {
          name: 'returnNumbers',
          label: 'Return numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'decision',
          label: 'Decision',
          type: 'choice',
          required: true,
          options: toOptions(['Accept', 'Reject', 'Ask for pictures']),
        },
      ],
    },
  },
  {
    name: 'Reason',
    schema: {
      fields: [
        {
          name: 'messageBuyers',
          label: 'Message to the buyers',
          type: 'long-text',
        },
      ],
    },
  },
];
