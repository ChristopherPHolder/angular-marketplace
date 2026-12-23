import { FormStep } from '@marketplace/core/forms/util';

/** What “Send a renewal offer” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer',
    schema: {
      fields: [
        {
          name: 'coverNumber',
          label: 'Cover number',
          type: 'text',
          required: true,
        },
        {
          name: 'newPremium',
          label: 'New premium',
          type: 'number',
          required: true,
          min: 0,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Timing',
    schema: {
      fields: [
        {
          name: 'validUntil',
          label: 'Valid until',
          type: 'date',
          required: true,
        },
        { name: 'noteHolder', label: 'Note to the holder', type: 'long-text' },
      ],
    },
  },
];
