import { FormStep } from '@marketplace/core/forms/util';

/** What “Place consigned stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Goods',
    schema: {
      fields: [
        {
          name: 'dealerNumber',
          label: 'Dealer number',
          type: 'text',
          required: true,
        },
        {
          name: 'articlesQuantities',
          label: 'Articles and quantities',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'commissionPercent',
          label: 'Commission in percent',
          type: 'number',
          required: true,
          min: 0,
          max: 80,
        },
        {
          name: 'countAgainAfter',
          label: 'Count again after how many days',
          type: 'number',
          min: 7,
          max: 365,
        },
      ],
    },
  },
];
