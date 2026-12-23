import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Reverse a redemption” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        {
          name: 'redemptionNumber',
          label: 'Redemption number',
          type: 'text',
          required: true,
        },
        {
          name: 'why',
          label: 'Why',
          type: 'choice',
          required: true,
          options: toOptions([
            'Not delivered',
            'Member’s mistake',
            'Fraud',
            'Out of stock',
          ]),
        },
      ],
    },
  },
  {
    name: 'Refund',
    schema: {
      fields: [
        { name: 'returnPoints', label: 'Return the points', type: 'yes-no' },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
];
