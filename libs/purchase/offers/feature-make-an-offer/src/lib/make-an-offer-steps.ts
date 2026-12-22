import { FormStep } from '@marketplace/core/forms/util';

/** What “Make an offer” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Make an offer',
    schema: {
      fields: [
        {
          name: 'amount',
          label: 'Offer',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'message', label: 'Message', type: 'long-text' },
      ],
    },
  },
];
