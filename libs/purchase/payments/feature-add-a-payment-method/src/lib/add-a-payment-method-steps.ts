import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a payment method” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a payment method',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Bank account', 'Wallet']),
        },
        { name: 'name', label: 'Name on it', type: 'text', required: true },
        { name: 'call', label: 'What do you call it?', type: 'text' },
        { name: 'useFirst', label: 'Use it first', type: 'yes-no' },
        { name: 'alsoDeposits', label: 'Also for deposits', type: 'yes-no' },
      ],
    },
  },
];
