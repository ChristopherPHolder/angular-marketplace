import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Adjust a commission” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sale',
    schema: {
      fields: [
        {
          name: 'orderNumber',
          label: 'Order number',
          type: 'text',
          required: true,
        },
        {
          name: 'newCommissionEuro',
          label: 'New commission in euro',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Agreed discount',
            'Wrong category',
            'Return',
            'Goodwill',
          ]),
        },
        { name: 'noteSeller', label: 'Note for the seller', type: 'long-text' },
      ],
    },
  },
];
