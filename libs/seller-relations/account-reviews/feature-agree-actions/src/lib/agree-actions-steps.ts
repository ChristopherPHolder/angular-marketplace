import { FormStep } from '@marketplace/core/forms/util';

/** What “Agree actions” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Actions',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'seller',
          label: 'What the seller does',
          type: 'long-text',
          required: true,
        },
        { name: 'we', label: 'What we do', type: 'long-text' },
      ],
    },
  },
  {
    name: 'Check',
    schema: {
      fields: [
        {
          name: 'checkAgain',
          label: 'Check again on',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
