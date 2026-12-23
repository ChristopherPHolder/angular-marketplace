import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Target sellers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Audience',
    schema: {
      fields: [
        {
          name: 'bulletinName',
          label: 'Bulletin name',
          type: 'text',
          required: true,
        },
        {
          name: 'sellers',
          label: 'Sellers in',
          type: 'choices',
          required: true,
          options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
        },
      ],
    },
  },
  {
    name: 'Narrow down',
    schema: {
      fields: [
        { name: 'categories', label: 'Categories', type: 'long-text' },
        {
          name: 'onlySellersSales',
          label: 'Only sellers with sales this month',
          type: 'yes-no',
        },
      ],
    },
  },
];
