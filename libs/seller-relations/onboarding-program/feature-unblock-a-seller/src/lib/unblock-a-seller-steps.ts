import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Unblock a seller” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Seller',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'stuck',
          label: 'Stuck on',
          type: 'choice',
          required: true,
          options: toOptions([
            'Verification',
            'Bank details',
            'Listing upload',
            'Delivery setup',
            'Tax data',
          ]),
        },
      ],
    },
  },
  {
    name: 'Help',
    schema: {
      fields: [
        {
          name: 'knowSoFar',
          label: 'What you know so far',
          type: 'long-text',
          required: true,
        },
        { name: 'callThem', label: 'Call them', type: 'yes-no' },
      ],
    },
  },
];
