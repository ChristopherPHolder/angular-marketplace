import { FormStep } from '@marketplace/core/forms/util';

/** What “Set redemption limits” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set redemption limits',
    schema: {
      fields: [
        {
          name: 'mostExchangesPer',
          label: 'Most exchanges per member each month',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        {
          name: 'smallestBalanceExchange',
          label: 'Smallest balance to exchange',
          type: 'number',
          min: 0,
          max: 100000,
        },
        {
          name: 'reviewLargeExchanges',
          label: 'Review large exchanges by hand',
          type: 'yes-no',
        },
      ],
    },
  },
];
