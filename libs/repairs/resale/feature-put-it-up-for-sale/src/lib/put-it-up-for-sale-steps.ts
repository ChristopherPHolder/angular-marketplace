import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Put it up for sale” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Offer',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 1,
          max: 1000000,
        },
        {
          name: 'grade',
          label: 'Grade',
          type: 'choice',
          required: true,
          options: toOptions(['Like new', 'Very good', 'Good', 'Fair']),
        },
      ],
    },
  },
  {
    name: 'Text',
    schema: {
      fields: [
        {
          name: 'buyerShouldKnow',
          label: 'What a buyer should know',
          type: 'long-text',
        },
        { name: 'sellWarranty', label: 'Sell with warranty', type: 'yes-no' },
      ],
    },
  },
];
