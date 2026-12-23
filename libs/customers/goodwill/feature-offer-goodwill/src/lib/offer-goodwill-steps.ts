import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Offer goodwill” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        { name: 'customer', label: 'Customer', type: 'text', required: true },
        {
          name: 'wentWrong',
          label: 'What went wrong?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Gift',
    schema: {
      fields: [
        {
          name: 'give',
          label: 'What do you give?',
          type: 'choice',
          required: true,
          options: toOptions(['Voucher', 'Free delivery', 'Money back']),
        },
        {
          name: 'value',
          label: 'Value',
          type: 'number',
          required: true,
          min: 1,
          max: 500,
        },
      ],
    },
  },
];
