import { FormStep } from '@marketplace/core/forms/util';
import { AUCTION_SALE_KIND_OPTIONS } from '@marketplace/entities/auction-sale/model';

/** What “Plan a sale” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'about', label: 'About', type: 'long-text', required: true },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          autocomplete: 'address-level2',
        },
        {
          name: 'kind',
          label: 'Where',
          type: 'choice',
          required: true,
          options: [...AUCTION_SALE_KIND_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date', required: true },
        {
          name: 'premium',
          label: 'Buyer’s premium',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
      ],
    },
  },
];
