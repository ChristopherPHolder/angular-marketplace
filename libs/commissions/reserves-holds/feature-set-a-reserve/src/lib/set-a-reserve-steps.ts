import { FormStep } from '@marketplace/core/forms/util';

/** What “Set a reserve” asks, in the order it asks it. */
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
          name: 'shareHeldPercent',
          label: 'Share held in percent',
          type: 'number',
          required: true,
          min: 1,
          max: 50,
        },
      ],
    },
  },
  {
    name: 'Release',
    schema: {
      fields: [
        {
          name: 'heldManyDays',
          label: 'Held for how many days',
          type: 'number',
          required: true,
          min: 7,
          max: 180,
        },
        {
          name: 'reasonShownSeller',
          label: 'Reason shown to the seller',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
