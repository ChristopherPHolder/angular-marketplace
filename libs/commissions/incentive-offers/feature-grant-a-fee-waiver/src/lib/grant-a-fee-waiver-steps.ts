import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Grant a fee waiver” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'whichFees',
          label: 'Which fees',
          type: 'choices',
          required: true,
          options: toOptions(['Commission', 'Listing fee', 'Monthly plan']),
        },
      ],
    },
  },
  {
    name: 'Limit',
    schema: {
      fields: [
        { name: 'starts', label: 'Starts', type: 'date', required: true },
        { name: 'ends', label: 'Ends', type: 'date', required: true },
        {
          name: 'highestAmountEuro',
          label: 'Highest amount in euro',
          type: 'number',
          min: 0,
          max: 100000,
        },
      ],
    },
  },
];
