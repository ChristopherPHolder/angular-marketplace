import { FormStep } from '@marketplace/core/forms/util';

/** What “Grant a level exception” asks, in the order it asks it. */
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
          name: 'levelKeep',
          label: 'Level to keep',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
];
