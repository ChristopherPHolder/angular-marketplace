import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Track a competitor price” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Track a competitor price',
    schema: {
      fields: [
        {
          name: 'productNumber',
          label: 'Your product number',
          type: 'text',
          required: true,
        },
        {
          name: 'linkTheirOffer',
          label: 'Link to their offer',
          type: 'link',
          required: true,
        },
        { name: 'shopName', label: 'Shop name', type: 'text', required: true },
        {
          name: 'check',
          label: 'Check',
          type: 'choice',
          options: toOptions(['Daily', 'Weekly']),
        },
      ],
    },
  },
];
