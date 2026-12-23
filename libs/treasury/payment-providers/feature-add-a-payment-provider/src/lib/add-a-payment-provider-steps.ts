import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a payment provider” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a payment provider',
    schema: {
      fields: [
        {
          name: 'providerName',
          label: 'Provider name',
          type: 'text',
          required: true,
        },
        {
          name: 'methodOffered',
          label: 'Method offered',
          type: 'choice',
          required: true,
          options: toOptions([
            'Card',
            'Bank transfer',
            'Wallet',
            'Instalments',
          ]),
        },
        {
          name: 'feePercent',
          label: 'Fee in percent',
          type: 'number',
          min: 0,
          max: 20,
        },
        { name: 'contactAddress', label: 'Contact address', type: 'email' },
      ],
    },
  },
];
