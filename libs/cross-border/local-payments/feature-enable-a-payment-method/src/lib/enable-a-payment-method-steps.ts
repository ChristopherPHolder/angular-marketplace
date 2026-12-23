import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Enable a payment method” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Method',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'method',
          label: 'Method',
          type: 'choice',
          required: true,
          options: toOptions([
            'Bank transfer',
            'Wallet',
            'Card scheme',
            'Pay later',
            'Cash on delivery',
          ]),
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'feePercent',
          label: 'Fee in percent',
          type: 'number',
          min: 0,
          max: 20,
        },
        { name: 'testFirst', label: 'Test first', type: 'yes-no' },
      ],
    },
  },
];
