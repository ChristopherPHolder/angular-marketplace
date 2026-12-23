import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set method order” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set method order',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'firstMethod',
          label: 'First method',
          type: 'choice',
          required: true,
          options: toOptions(['Card', 'Wallet', 'Bank transfer', 'Pay later']),
        },
        {
          name: 'secondMethod',
          label: 'Second method',
          type: 'choice',
          options: toOptions(['Card', 'Wallet', 'Bank transfer', 'Pay later']),
        },
        {
          name: 'hideMethodsThat',
          label: 'Hide methods that fail often',
          type: 'yes-no',
        },
      ],
    },
  },
];
