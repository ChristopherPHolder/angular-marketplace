import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Suspend a trader” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Trader',
    schema: {
      fields: [
        {
          name: 'sellerNumber',
          label: 'Seller number',
          type: 'text',
          required: true,
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: toOptions([
            'Details missing',
            'Proof expired',
            'False information',
          ]),
        },
      ],
    },
  },
  {
    name: 'Effect',
    schema: {
      fields: [
        {
          name: 'explanationTrader',
          label: 'Explanation for the trader',
          type: 'long-text',
          required: true,
        },
        { name: 'holdOpenPayouts', label: 'Hold open payouts', type: 'yes-no' },
      ],
    },
  },
];
