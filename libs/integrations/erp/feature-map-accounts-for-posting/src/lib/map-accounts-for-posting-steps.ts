import { FormStep } from '@marketplace/core/forms/util';

/** What “Map accounts for posting” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Map accounts for posting',
    schema: {
      fields: [
        {
          name: 'revenueAccount',
          label: 'Revenue account',
          type: 'text',
          required: true,
        },
        {
          name: 'taxAccount',
          label: 'Tax account',
          type: 'text',
          required: true,
        },
        {
          name: 'feeAccount',
          label: 'Fee account',
          type: 'text',
          required: true,
        },
        { name: 'clearingAccount', label: 'Clearing account', type: 'text' },
      ],
    },
  },
];
