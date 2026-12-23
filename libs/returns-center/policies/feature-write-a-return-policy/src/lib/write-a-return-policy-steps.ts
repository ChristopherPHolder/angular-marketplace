import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a return policy” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Policy',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'category', label: 'Category', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'daysSendBack',
          label: 'Days to send back',
          type: 'number',
          required: true,
          min: 14,
          max: 365,
        },
        {
          name: 'whoPaysPostage',
          label: 'Who pays the postage',
          type: 'choice',
          required: true,
          options: toOptions(['Buyer', 'Seller', 'Market']),
        },
        {
          name: 'openedGoodsAccepted',
          label: 'Opened goods accepted',
          type: 'yes-no',
        },
      ],
    },
  },
];
