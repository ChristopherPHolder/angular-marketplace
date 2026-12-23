import { FormStep } from '@marketplace/core/forms/util';

/** What “Invite a seller to a market” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invitation',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        { name: 'market', label: 'Market', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Offer',
    schema: {
      fields: [
        {
          name: 'monthsWithoutCommission',
          label: 'Months without commission',
          type: 'number',
          min: 0,
          max: 12,
        },
        {
          name: 'personalNote',
          label: 'Personal note',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
