import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Target new sellers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer',
    schema: {
      fields: [
        {
          name: 'nameOffer',
          label: 'Name of the offer',
          type: 'text',
          required: true,
        },
        {
          name: 'daysWithoutCommission',
          label: 'Days without commission',
          type: 'number',
          required: true,
          min: 7,
          max: 180,
        },
      ],
    },
  },
  {
    name: 'Who qualifies',
    schema: {
      fields: [
        {
          name: 'sellerKind',
          label: 'Seller kind',
          type: 'choice',
          options: toOptions(['Private', 'Professional', 'Both']),
        },
        { name: 'categories', label: 'Categories', type: 'long-text' },
      ],
    },
  },
];
