import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Payout account” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Payout account',
    schema: {
      fields: [
        {
          name: 'nameOwner',
          label: 'Name of the owner',
          type: 'text',
          required: true,
        },
        {
          name: 'accountNumber',
          label: 'Account number',
          type: 'text',
          required: true,
        },
        { name: 'bank', label: 'Bank', type: 'text' },
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          options: toOptions(['Every day', 'Every week', 'Every month']),
        },
        {
          name: 'notBelow',
          label: 'Not below',
          type: 'number',
          min: 1,
          max: 1000,
        },
      ],
    },
  },
];
