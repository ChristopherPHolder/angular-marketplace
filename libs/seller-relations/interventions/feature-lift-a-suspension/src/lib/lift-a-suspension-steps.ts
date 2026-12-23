import { FormStep } from '@marketplace/core/forms/util';

/** What “Lift a suspension” asks, in the order it asks it. */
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
          name: 'hasBeenFixed',
          label: 'What has been fixed',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Watch',
    schema: {
      fields: [
        {
          name: 'reviewAgainAfter',
          label: 'Review again after how many days',
          type: 'number',
          min: 7,
          max: 180,
        },
      ],
    },
  },
];
